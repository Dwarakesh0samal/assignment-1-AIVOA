import os
from typing import TypedDict, Annotated, List, Union
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage, ToolMessage
from langgraph.graph import StateGraph, END
import json
from tools import tools

load_dotenv()

# Define the state for the graph
class AgentState(TypedDict):
    messages: Annotated[List[BaseMessage], lambda x, y: x + y]

# Initialize LLM and Tools
print("Initializing ChatGroq...")
llm = ChatGroq(
    model="llama-3.3-70b-versatile", 
    groq_api_key=os.getenv("GROQ_API_KEY"),
    temperature=0.1
)

# Create a dictionary for easy tool access
tools_dict = {tool.name: tool for tool in tools}
model_with_tools = llm.bind_tools(tools)

# Define logic nodes
def call_model(state):
    messages = state['messages']
    response = model_with_tools.invoke(messages)
    return {"messages": [response]}

def call_tool(state):
    messages = state['messages']
    last_message = messages[-1]
    
    tool_messages = []
    for tool_call in last_message.tool_calls:
        tool_name = tool_call['name']
        tool_args = tool_call['args']
        
        # Invoke the tool
        tool = tools_dict[tool_name]
        result = tool.invoke(tool_args)
        
        tool_messages.append(ToolMessage(
            tool_call_id=tool_call['id'],
            content=str(result)
        ))
        
    return {"messages": tool_messages}

def should_continue(state):
    last_message = state['messages'][-1]
    if not last_message.tool_calls:
        return END
    return "tools"

# Build the graph
workflow = StateGraph(AgentState)

workflow.add_node("agent", call_model)
workflow.add_node("tools", call_tool)

workflow.set_entry_point("agent")
workflow.add_conditional_edges("agent", should_continue)
workflow.add_edge("tools", "agent")

agent_app = workflow.compile()

# Helper function to run the agent
async def process_chat(message: str):
    system_msg = HumanMessage(content="""
    You are a medical CRM assistant. Help sales reps log interactions with Doctors (HCPs).
    
    When a user describes a meeting, extract:
    - hcpName
    - topicsDiscussed
    - sentiment (positive/neutral/negative)
    - outcomes
    - followUpActions
    - materialsShared
    - samplesDistributed
    
    ALWAYS provide a friendly chat reply AND the extracted data in a JSON block at the end.
    Example:
    "I've logged your meeting with Dr. Smith.
    {
      "hcpName": "Dr. Smith",
      "topicsDiscussed": "Product X",
      "sentiment": "positive"
    }"
    
    Use get_hcp_info_tool if they ask about a doctor.
    Use suggest_followup_tool if they want suggestions.
    """)
    
    inputs = {"messages": [system_msg, HumanMessage(content=message)]}
    final_state = await agent_app.ainvoke(inputs)
    
    return final_state['messages'][-1].content
