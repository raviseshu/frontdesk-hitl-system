import firebase_admin
from firebase_admin import credentials, db
import logging
from config import config

logger = logging.getLogger(__name__)

class FirebaseManager:
    """Firebase Realtime Database manager"""
    
    def __init__(self):
        self._initialize_firebase()
        self.db = db.reference()
    
    def _initialize_firebase(self):
        """Initialize Firebase Admin SDK"""
        try:
            if not firebase_admin._apps:
                cred = credentials.Certificate(config.FIREBASE_SERVICE_ACCOUNT)
                firebase_admin.initialize_app(cred, {
                    'databaseURL': config.FIREBASE_DATABASE_URL
                })
                logger.info("✅ Firebase initialized successfully")
        except Exception as e:
            logger.error(f"❌ Firebase initialization failed: {e}")
            raise
    
    def get_reference(self, path=''):
        """Get database reference for a path"""
        return self.db.child(path) if path else self.db
    
    def set_data(self, path, data):
        """Set data at path"""
        try:
            self.db.child(path).set(data)
            return True
        except Exception as e:
            logger.error(f"Error setting data at {path}: {e}")
            return False
    
    def get_data(self, path):
        """Get data from path"""
        try:
            return self.db.child(path).get()
        except Exception as e:
            logger.error(f"Error getting data from {path}: {e}")
            return None
    
    def update_data(self, path, data):
        """Update data at path"""
        try:
            self.db.child(path).update(data)
            return True
        except Exception as e:
            logger.error(f"Error updating data at {path}: {e}")
            return False

# Global instance
firebase_manager = FirebaseManager()
