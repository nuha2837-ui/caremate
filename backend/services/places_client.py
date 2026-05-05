import googlemaps
from core.config import settings
import logging

class PlacesClient:
    def __init__(self):
        self.gmaps = None
        if settings.GOOGLE_MAPS_API_KEY:
            try:
                self.gmaps = googlemaps.Client(key=settings.GOOGLE_MAPS_API_KEY)
            except Exception as e:
                logging.error(f"Google Maps initialization error: {e}")

    def find_nearest_facility(self, lat: float, lng: float, radius: int = 5000):
        """Find nearest urgent care or hospital facilities."""
        if not self.gmaps:
            logging.warning("Google Maps client not initialized. Returning mock facility.")
            
            # --- MOCK FALLBACK - REMOVE FOR LIVE DEMO ---
            return [{
                "name": "General City Hospital",
                "address": "123 Medical Way, Metropolis",
                "location": {"lat": lat + 0.01, "lng": lng + 0.01}
            }]
            # --------------------------------------------
            
        try:
            places_result = self.gmaps.places_nearby(
                location=(lat, lng),
                radius=radius,
                type='hospital',
                keyword='urgent care OR hospital'
            )
            
            results = []
            for place in places_result.get('results', [])[:3]: # Top 3
                results.append({
                    "name": place.get("name"),
                    "address": place.get("vicinity"),
                    "location": place.get("geometry", {}).get("location")
                })
            return results
        except Exception as e:
            logging.error(f"Places API Error: {e}")
            return []

# Singleton instance
places_client = PlacesClient()
