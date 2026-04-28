from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session
import models, database, agent
from database import engine, get_db
import json
import re

# Create DB tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="MedCRM AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

class InteractionCreate(BaseModel):
    hcpName: str
    dateTime: str
    interactionType: str
    attendees: str = ""
    topicsDiscussed: str
    materialsShared: str = ""
    samplesDistributed: str = ""
    sentiment: str = "neutral"
    outcomes: str = ""
    followUpActions: str = ""

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    try:
        # Run the LangGraph agent
        response_text = await agent.process_chat(request.message)
        
        # Try to extract JSON from the response
        structured_data = None
        
        # Look for markdown JSON block first
        markdown_match = re.search(r'```json\s*(\{.*?\})\s*```', response_text, re.DOTALL)
        if markdown_match:
            json_str = markdown_match.group(1)
            full_match = markdown_match.group(0)
        else:
            # Fallback to plain JSON search
            json_match = re.search(r'\{.*\}', response_text, re.DOTALL)
            if json_match:
                json_str = json_match.group(0)
                full_match = json_str
            else:
                json_str = None
                full_match = None

        if json_str:
            try:
                structured_data = json.loads(json_str)
                reply = response_text.replace(full_match, "").strip()
                # Clean up any leftover code block markers or whitespace
                reply = re.sub(r'```(?:json)?\s*```', '', reply).strip()
            except:
                reply = response_text
        else:
            reply = response_text

        return {
            "reply": reply or "I've updated the form based on our conversation.",
            "structuredData": structured_data
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/log-interaction")
async def log_interaction(data: InteractionCreate, db: Session = Depends(get_db)):
    db_interaction = models.Interaction(
        hcp_name=data.hcpName,
        interaction_type=data.interactionType,
        attendees=data.attendees,
        topics_discussed=data.topicsDiscussed,
        materials_shared=data.materialsShared,
        samples_distributed=data.samplesDistributed,
        sentiment=data.sentiment,
        outcomes=data.outcomes,
        follow_up_actions=data.followUpActions
    )
    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)
    return {"status": "success", "id": db_interaction.id}

@app.get("/api/interactions")
async def get_interactions(db: Session = Depends(get_db)):
    return db.query(models.Interaction).all()

@app.get("/api/hcp-list")
async def get_hcps(db: Session = Depends(get_db)):
    # Mock some HCPs if table is empty
    hcps = db.query(models.HCP).all()
    if not hcps:
        return [
            {"id": 1, "name": "Dr. Smith", "specialty": "Cardiology"},
            {"id": 2, "name": "Dr. Jones", "specialty": "Oncology"},
            {"id": 3, "name": "Dr. Williams", "specialty": "Pediatrics"}
        ]
    return hcps

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
