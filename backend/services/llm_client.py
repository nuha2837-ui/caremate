from google import genai
from google.genai import types
import os

class LLMClient:
    def __init__(self):
        api_key = os.getenv('GEMINI_API_KEY')
        self.client = genai.Client(api_key=api_key) if api_key else genai.Client()
        
        # Define the models specified in the spec sheet (without models/ prefix)
        self.triage_model = "gemini-1.5-flash"
        self.vision_model = "gemini-1.5-pro"
        self.embedding_model = "text-embedding-004"

    def generate_embeddings(self, text: str):
        response = self.client.models.embed_content(
            model=self.embedding_model,
            contents=text,
            config=types.EmbedContentConfig(task_type="RETRIEVAL_DOCUMENT")
        )
        return response.embeddings[0].values

    def parse_prescription(self, image_data: bytes, mime_type: str = "image/jpeg"):
        """Extracts Drug Name, Dosage, and Frequency from an image using Gemini Vision."""
        try:
            prompt = """
            Analyze this prescription image. Extract the following information and return ONLY a valid JSON object with these exact keys:
            {
                "drug_name": "Name of the medication (e.g. Amoxicillin)",
                "dosage": "Amount per dose (e.g. 500mg)",
                "frequency": "How often to take it (e.g. Twice daily)"
            }
            If a field is completely illegible, return null for that field. Do not include markdown formatting like ```json in the output.
            """
            
            response = self.client.models.generate_content(
                model=self.vision_model,
                contents=[
                    prompt,
                    types.Part.from_bytes(data=image_data, mime_type=mime_type)
                ]
            )
            
            # Basic cleanup in case Gemini returns markdown blocks
            text = response.text.strip()
            if text.startswith("```json"):
                text = text[7:]
            if text.endswith("```"):
                text = text[:-3]
                
            import json
            return json.loads(text.strip())
        except Exception as e:
            print(f"Error parsing prescription: {e}")
            return None

    def stream_triage_response(self, query: str, context: str):
        """Streams the LLM response strictly grounded in the provided RAG context."""
        try:
            prompt = f"""
            You are CareMate AI, a calm, precise health companion agent.
            You are NOT a doctor. Help the user systematically.
            
            HARD CONSTRAINTS:
            - NEVER provide a terminal diagnosis.
            - Answer ONLY using the provided verified medical context.
            - Keep sentences short and plain language.
            
            MEDICAL CONTEXT:
            {context}
            
            USER INPUT:
            {query}
            """
            response = self.client.models.generate_content_stream(
                model=self.triage_model,
                contents=prompt
            )
            for chunk in response:
                if chunk.text:
                    yield chunk.text
        except Exception as e:
            print(f"Streaming error: {e}")
            yield "An error occurred while generating the response."

# Singleton instance
llm_client = LLMClient()
