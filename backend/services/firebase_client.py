import firebase_admin
from firebase_admin import credentials, messaging
from core.config import settings
import logging

class FirebaseClient:
    def __init__(self):
        self.app = None
        try:
            if settings.FIREBASE_CREDENTIALS_PATH and not firebase_admin._apps:
                cred = credentials.Certificate(settings.FIREBASE_CREDENTIALS_PATH)
                self.app = firebase_admin.initialize_app(cred)
        except Exception as e:
            logging.error(f"Failed to initialize Firebase: {e}")

    def send_push_notification(self, token: str, title: str, body: str, data: dict = None):
        """Send FCM notification to a specific device."""
        if not self.app:
            return False
        
        message = messaging.Message(
            notification=messaging.Notification(title=title, body=body),
            data=data or {},
            token=token,
        )
        try:
            response = messaging.send(message)
            return response
        except Exception as e:
            logging.error(f"FCM Error: {e}")
            return None

# Singleton instance
firebase_client = FirebaseClient()
