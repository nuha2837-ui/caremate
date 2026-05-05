# CareMate AI – Safety-Critical Medical Triage

CareMate AI is a mobile-first, safety-critical medical application built with a React Native frontend and a FastAPI (Python) backend. It utilizes Google's Gemini 1.5 for multimodal reasoning (Vision OCR and text triage) and ChromaDB for Retrieval-Augmented Generation (RAG) to ensure clinical accuracy.

## Features
- **Elderly Mode (Accessibility)**: Global UI scaling that dynamically increases typography and touch-target sizes for users aged 65+.
- **Multimodal Prescription Scanner**: Uses Gemini 1.5 Pro Vision to scan physical medication bottles and extract structured dosage data into safe, high-contrast UI cards.
- **RAG-Backed Voice Triage**: Answers medical queries by grounding the LLM in verified local medical datasets via ChromaDB vector search.
- **Automatic Emergency Alerts**: A continuous safety gate monitors triage intent. If a Tier-0 emergency (e.g., Anaphylaxis, Stroke) is detected, the AI suspends standard triage, drops a critical alert UI, and automatically fires an SMS to the user's emergency contact via Twilio.
- **GPS Facility Locator**: Upon detecting Tier-0 or Tier-1 situations, the backend queries Google Places to route the user to the nearest hospital or urgent care center.

## System Architecture

```text
User Query (Mobile UI)
       │
       ▼
 FastAPI Backend (POST /api/triage/chat)
       │
       ▼
 [ChromaDB Vector Store] ─(Searches verified medical knowledge)
       │
       ▼
 [Safety Gate Evaluator]
       ├─► (If Emergency keywords found) ──► Trigger Twilio SMS & Google Places ──► Lock UI (Red Alert)
       │
       ▼ (If safe context)
 [Gemini 1.5 Flash] ─(Streams grounded response back to Mobile UI)
```

## Setup Instructions

### Backend (Python/FastAPI)
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and activate it:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy `.env.example` to `.env` and fill in your API keys:
   ```bash
   cp .env.example .env
   ```
5. Seed the Vector Store with mock medical data:
   ```bash
   python scripts/seed_medical_data.py
   ```
6. Run the Pre-Demo System Check:
   ```bash
   python check_system.py
   ```
7. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```

### Frontend (React Native/Expo)
1. Navigate to the mobile directory:
   ```bash
   cd mobile
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npm start
   ```

## Production Notes
> **Note:** The backend is currently configured with graceful degradation fallbacks. If API keys for Twilio or Google Places are missing in the `.env` file, the system will print mock data to the console instead of crashing. **Ensure you comment out or remove these fallbacks in `twilio_client.py` and `places_client.py` for a live production deployment.**
