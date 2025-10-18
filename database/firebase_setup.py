import firebase_admin
from firebase_admin import credentials, db
import logging

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load Firebase service account key
SERVICE_ACCOUNT_PATH = './firebase-config.json'  # Update path if different
DATABASE_URL = 'https://frontdesk-hitl-system-default-rtdb.firebaseio.com'  # Replace with your database URL

# Initialize Firebase Admin SDK
if not firebase_admin._apps:
    try:
        cred = credentials.Certificate(SERVICE_ACCOUNT_PATH)
        firebase_admin.initialize_app(cred, {
            'databaseURL': DATABASE_URL
        })
        logger.info("✅ Firebase Admin initialized successfully")
    except Exception as e:
        logger.error(f"❌ Firebase initialization error: {e}")
        raise

# Database reference
db_ref = db.reference()

# Example usage: Creating initial seed data
def seed_data():
    # Seed sample help requests
    help_requests = [
        {
            'id': 'demo-req-001',
            'caller_id': 'demo-caller-001',
            'question': 'Do you offer hair extensions and what is the pricing?',
            'context': '',
            'status': 'pending',
            'created_at': '2025-10-17T10:00:00Z',
            'updated_at': '2025-10-17T10:00:00Z',
            'resolved_at': None,
            'supervisor_answer': None,
            'supervisor_id': None
        }
    ]
    
    for req in help_requests:
        db_ref.child('help_requests').child(req['id']).set(req)
        logger.info(f"Seeded help_request: {req['id']}")

    # Seed sample knowledge base
    knowledge_base = [
  {
    "id": "kb-001",
    "question": "What are your business hours?",
    "answer": "We are open from 9 AM to 8 PM, Monday through Saturday.",
    "keywords": ["business", "hours", "open", "time"],
    "created_at": "2025-10-17T10:00:00Z",
    "usage_count": 15,
    "confidence_score": 0.95
  },
  {
    "id": "kb-002",
    "question": "Do you offer hair coloring?",
    "answer": "Yes, we provide a variety of hair coloring services including highlights, balayage, and full color.",
    "keywords": ["hair", "coloring", "highlights", "balayage"],
    "created_at": "2025-10-17T10:05:00Z",
    "usage_count": 12,
    "confidence_score": 0.9
  },
  {
    "id": "kb-003",
    "question": "What is your cancellation policy?",
    "answer": "Please provide at least 24 hours notice to cancel or reschedule your appointment to avoid charges.",
    "keywords": ["cancellation", "policy", "appointment", "reschedule"],
    "created_at": "2025-10-17T10:10:00Z",
    "usage_count": 10,
    "confidence_score": 0.92
  },
  {
    "id": "kb-004",
    "question": "Do you sell hair care products?",
    "answer": "Yes, we carry professional hair care products from brands like Redken, Olaplex, and Moroccanoil.",
    "keywords": ["hair", "care", "products", "brands"],
    "created_at": "2025-10-17T10:15:00Z",
    "usage_count": 8,
    "confidence_score": 0.9
  },
  {
    "id": "kb-005",
    "question": "Can I book an appointment online?",
    "answer": "Yes, you can book an appointment anytime through our website or by calling us directly.",
    "keywords": ["book", "appointment", "online", "website"],
    "created_at": "2025-10-17T10:20:00Z",
    "usage_count": 20,
    "confidence_score": 0.96
  },
  {
    "id": "kb-006",
    "question": "What services do you offer?",
    "answer": "We offer haircuts, styling, coloring, bridal makeup, threading, waxing, and spa services.",
    "keywords": ["services", "haircut", "coloring", "makeup"],
    "created_at": "2025-10-17T10:25:00Z",
    "usage_count": 18,
    "confidence_score": 0.94
  },
  {
    "id": "kb-007",
    "question": "Do you provide bridal packages?",
    "answer": "Yes, we have specialized bridal packages that include hair, makeup, and mehndi services.",
    "keywords": ["bridal", "packages", "wedding", "makeup"],
    "created_at": "2025-10-17T10:30:00Z",
    "usage_count": 7,
    "confidence_score": 0.88
  },
  {
    "id": "kb-008",
    "question": "Are walk-in appointments available?",
    "answer": "We accept walk-ins based on availability, but we recommend booking to guarantee a slot.",
    "keywords": ["walk-in", "appointments", "availability", "booking"],
    "created_at": "2025-10-17T10:35:00Z",
    "usage_count": 14,
    "confidence_score": 0.9
  },
  {
    "id": "kb-009",
    "question": "What safety measures do you have for COVID-19?",
    "answer": "We follow strict safety protocols including sanitization, mask mandates, and social distancing.",
    "keywords": ["safety", "COVID-19", "protocols", "sanitization"],
    "created_at": "2025-10-17T10:40:00Z",
    "usage_count": 9,
    "confidence_score": 0.93
  },
  {
    "id": "kb-010",
    "question": "Do you offer hair treatments?",
    "answer": "Yes, we offer keratin treatment, scalp treatment, and deep conditioning services.",
    "keywords": ["hair", "treatments", "keratin", "scalp"],
    "created_at": "2025-10-17T10:45:00Z",
    "usage_count": 11,
    "confidence_score": 0.91
  }
]

    for kb in knowledge_base:
        db_ref.child('knowledge_base').child(kb['id']).set(kb)
        logger.info(f"Seeded knowledge_base entry: {kb['id']}")

if __name__ == '__main__':
    seed_data()