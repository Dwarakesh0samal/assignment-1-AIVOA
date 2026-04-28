from langchain_core.tools import tool
from typing import Dict, Any, List
import json

@tool
def log_interaction_tool(text: str) -> str:
    """
    Extracts structured information from raw text about a doctor meeting.
    Input: "Met Dr. Smith, discussed Product X, he liked it"
    Returns: JSON string with fields: hcpName, topicsDiscussed, sentiment, etc.
    """
    # This tool will actually be a wrapper that the agent uses to 'decide' to structure data.
    # In a real scenario, this might call another LLM chain or just return a structure.
    # For LangGraph, we define the schema it should output.
    return "STUB: Logic handled by Agent prompt extraction"

@tool
def edit_interaction_tool(interaction_id: int, updates: Dict[str, Any]) -> str:
    """
    Modifies an existing interaction log.
    Example: change sentiment to 'negative' for interaction 101.
    """
    return f"Success: Interaction {interaction_id} updated with {updates}"

@tool
def get_hcp_info_tool(hcp_name: str) -> str:
    """
    Fetches details about a specific Healthcare Professional (Doctor).
    """
    # Mock data for demonstration
    mock_data = {
        "Dr. Smith": {"specialty": "Cardiology", "location": "City Hospital", "last_visit": "2024-03-15"},
        "Dr. Jones": {"specialty": "Oncology", "location": "Grace Clinic", "last_visit": "2024-04-10"}
    }
    info = mock_data.get(hcp_name, {"error": "HCP not found"})
    return json.dumps(info)

@tool
def suggest_followup_tool(topics: str, sentiment: str) -> str:
    """
    AI suggests next steps based on meeting topics and doctor's sentiment.
    """
    if "positive" in sentiment.lower():
        return "Suggest scheduling a follow-up in 2 weeks and sending a clinical study PDF."
    elif "negative" in sentiment.lower():
        return "Suggest a peer-to-peer discussion with a Medical Science Liaison (MSL)."
    else:
        return "Send a standard product brochure and follow up in 1 month."

@tool
def analyze_sentiment_tool(text: str) -> str:
    """
    Detects if the doctor is interested (positive), neutral, or not interested (negative).
    """
    # This is a helper tool for the agent to refine its understanding.
    return "STUB: Sentiment analysis logic"

tools = [log_interaction_tool, edit_interaction_tool, get_hcp_info_tool, suggest_followup_tool, analyze_sentiment_tool]
