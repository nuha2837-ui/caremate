from twilio.rest import Client
from core.config import settings
import logging

class TwilioClient:
    def __init__(self):
        self.client = None
        if settings.TWILIO_ACCOUNT_SID and settings.TWILIO_AUTH_TOKEN:
            try:
                self.client = Client(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)
            except Exception as e:
                logging.error(f"Twilio initialization error: {e}")

    def send_emergency_sms(self, to_number: str, user_name: str, severity_level: str):
        """Send a Tier-0 Emergency SMS to the user's designated contact."""
        message_body = f"CareMate AI Alert: {user_name} has reported symptoms consistent with {severity_level}. Immediate contact or medical check-in is advised."
        
        if not self.client:
            logging.warning("Twilio client not initialized. Cannot send SMS.")
            
            # --- MOCK FALLBACK - REMOVE FOR LIVE DEMO ---
            print(f"MOCK SMS TRIGGERED to {to_number}: {message_body}")
            # --------------------------------------------
            
            return None
        
        try:
            message = self.client.messages.create(
                body=message_body,
                from_=settings.TWILIO_PHONE_NUMBER,
                to=to_number
            )
            return message.sid
        except Exception as e:
            logging.error(f"Twilio SMS Error: {e}")
            return None

# Singleton instance
twilio_client = TwilioClient()
