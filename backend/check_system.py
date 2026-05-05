import os
import sys

# Ensure backend directory is in path for imports
sys.path.append(os.path.abspath(os.path.dirname(__file__)))

from core.config import settings
from services.llm_client import llm_client
from services.vector_store import vector_store
from services.twilio_client import twilio_client
from services.places_client import places_client

def check_gemini():
    print("Checking Gemini LLM...")
    try:
        model = llm_client.get_triage_model()
        # Just generating a small test token
        response = model.generate_content("Say 'OK'")
        if "OK" in response.text or len(response.text) > 0:
            print("✅ Gemini API is responsive.")
        else:
            print("❌ Gemini API returned unexpected response.")
    except Exception as e:
        print(f"❌ Gemini API Error: {e}")

def check_chroma():
    print("\nChecking ChromaDB Vector Store...")
    try:
        collection = vector_store.collection
        count = collection.count()
        print(f"✅ ChromaDB initialized. Collection '{collection.name}' has {count} documents.")
        if count == 0:
            print("⚠️  Warning: ChromaDB is empty. Run `python scripts/seed_medical_data.py` before demo.")
    except Exception as e:
        print(f"❌ ChromaDB Error: {e}")

def check_twilio():
    print("\nChecking Twilio Client...")
    if twilio_client.client:
        print("✅ Twilio client initialized with credentials.")
    else:
        print("⚠️  Warning: Twilio client NOT initialized. Mock SMS fallback will be used.")

def check_places():
    print("\nChecking Google Places API...")
    if places_client.gmaps:
        print("✅ Google Maps client initialized.")
    else:
        print("⚠️  Warning: Google Maps client NOT initialized. Mock facility fallback will be used.")

if __name__ == "__main__":
    print("====================================")
    print("CareMate AI - Pre-Demo System Check")
    print("====================================\n")
    check_gemini()
    check_chroma()
    check_twilio()
    check_places()
    print("\n====================================")
    print("System Check Complete.")
