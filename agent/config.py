import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class Config:
    """Application configuration"""
    
    # LiveKit
    LIVEKIT_URL = os.getenv('LIVEKIT_URL')
    LIVEKIT_API_KEY = os.getenv('LIVEKIT_API_KEY')
    LIVEKIT_API_SECRET = os.getenv('LIVEKIT_API_SECRET')
    
    # OpenAI
    OPENAI_API_KEY = os.getenv('OPENAI_API_KEY')
    
    # Firebase
    FIREBASE_DATABASE_URL = os.getenv('FIREBASE_DATABASE_URL')
    FIREBASE_SERVICE_ACCOUNT = os.getenv('FIREBASE_SERVICE_ACCOUNT', '../firebase-config.json')
    
    # Application
    SUPERVISOR_TIMEOUT_MINUTES = int(os.getenv('SUPERVISOR_TIMEOUT_MINUTES', 30))
    LOG_LEVEL = os.getenv('LOG_LEVEL', 'INFO')
    
    # Salon Business Information
    SALON_INFO = {
        'name': "Bella's Beauty Salon",
        'hours': "Monday through Saturday, 9 AM to 7 PM. Closed on Sundays.",
        'location': "123 Main Street, downtown",
        'phone': "(555) 123-4567",
        'services': {
            'haircuts': 'Starting at $30',
            'coloring': 'Starting at $60',
            'treatments': 'Starting at $40'
        }
    }
    
    @classmethod
    def validate(cls):
        """Validate required configuration"""
        required = [
            'LIVEKIT_URL',
            'LIVEKIT_API_KEY', 
            'LIVEKIT_API_SECRET',
            'OPENAI_API_KEY',
            'FIREBASE_DATABASE_URL'
        ]
        
        missing = [key for key in required if not getattr(cls, key)]
        
        if missing:
            raise ValueError(f"Missing required config: {', '.join(missing)}")

config = Config()
