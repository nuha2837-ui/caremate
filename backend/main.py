from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from core.config import settings
import json

# Initialize services to ensure connections at startup
from services.vector_store import vector_store
from services.llm_client import llm_client
from services.firebase_client import firebase_client
from services.twilio_client import twilio_client
from services.places_client import places_client

app = FastAPI(
    title="CareMate AI Backend",
    description="Backend services for CareMate AI Medical App",
    version="1.0.0"
)

# Setup CORS for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    """Basic health check endpoint."""
    return {"status": "ok", "version": "1.0.0"}

@app.post("/api/scan-prescription")
async def scan_prescription(file: UploadFile = File(...)):
    """Receives a prescription image, runs OCR via Gemini Vision, and returns structured data."""
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image.")
    
    try:
        contents = await file.read()
        extracted_data = llm_client.parse_prescription(contents, mime_type=file.content_type)
        
        if not extracted_data:
            raise HTTPException(status_code=422, detail="Could not read prescription details.")
            
        return {
            "status": "success",
            "data": extracted_data
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class TriageRequest(BaseModel):
    query: str
    user_name: str = "Solo Traveler"
    emergency_contact: str = "+1234567890"
    lat: float = 0.0
    lng: float = 0.0

@app.post("/api/triage/chat")
async def triage_chat(request: TriageRequest):
    """Handles chat input, runs RAG + Safety Gate, and streams the response via SSE."""
    rag_result = vector_store.search_symptoms(request.query)
    is_emergency = rag_result["safety_gate"]["triggered"]
    
    # Check if the RAG context implies Tier 1 (Urgent Care)
    is_urgent = any([m.get("severity_tier") == 1 for m in rag_result.get("top_matches", [])])
    
    # Combine the top matches into a single context string
    context = "\n\n".join([match["text"] for match in rag_result["top_matches"]])
    
    # Fetch nearest facility if Tier-0 or Tier-1
    facilities = []
    if is_emergency or is_urgent:
        # Defaults to mock if lat/lng are 0.0 and no API key is provided
        facilities = places_client.find_nearest_facility(request.lat, request.lng)
    
    async def event_generator():
        # 1. Always send the safety metadata first
        meta_payload = {
            "type": "metadata",
            "is_emergency": is_emergency,
            "is_urgent": is_urgent,
            "triggers": rag_result["safety_gate"]["triggers_found"],
            "facilities": facilities
        }
        yield f"data: {json.dumps(meta_payload)}\n\n"
        
        # 2. If it's an emergency, bypass LLM entirely
        if is_emergency:
            # TRIGGER TWILIO SMS TO EMERGENCY CONTACT
            triggers_str = ", ".join(rag_result["safety_gate"]["triggers_found"]) or "Tier-0 Emergency"
            twilio_client.send_emergency_sms(
                to_number=request.emergency_contact,
                user_name=request.user_name,
                severity_level=triggers_str
            )
            
            msg = "🚨 EMERGENCY DETECTED. I have suspended standard triage. Please follow the instructions on the red screen. I am alerting your emergency contact."
            yield f"data: {json.dumps({'type': 'chunk', 'text': msg})}\n\n"
            return
            
        # 3. Otherwise, stream the LLM response
        for chunk in llm_client.stream_triage_response(request.query, context):
            yield f"data: {json.dumps({'type': 'chunk', 'text': chunk})}\n\n"
            
    return StreamingResponse(event_generator(), media_type="text/event-stream")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
