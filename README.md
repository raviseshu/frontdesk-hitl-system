Frontdesk HITL System
A Human-In-The-Loop (HITL) answering system for modern salon frontdesks. This system uses an AI agent to handle customer inquiries autonomously, escalating complex questions to human supervisors when needed, and continuously learning from supervisor responses.

Overview
The Frontdesk HITL System enables:

Autonomous answering of common customer questions

Graceful escalation of unknown queries to human supervisors

Continuous learning from supervisor responses

Real-time synchronization between agent and supervisor dashboard

Features
✅ AI agent processes customer questions

✅ Knowledge base lookup with confidence scoring

✅ Help request escalation to supervisors

✅ Real-time supervisor dashboard

✅ Automatic knowledge base updates

✅ Request lifecycle management (pending → resolved/unresolved)

✅ Simple internal admin interface

✅ Firebase Realtime Database for instant sync

Tech Stack
Agent: Python 3.10+, Firebase Admin SDK

Supervisor UI: Node.js 14+, Express.js, Bootstrap

Database: Firebase Realtime Database

Deployment: Docker-ready (development: local)

Project Structure
text
frontdesk-hitl-system/
├── agent/                    # Python AI agent
│   ├── main.py              # Entry point
│   ├── salon_agent.py       # Question answering logic
│   ├── help_request_manager.py
│   ├── knowledge_base.py
│   ├── requirements.txt
│   └── .env
├── supervisor-ui/           # Node.js dashboard
│   ├── server.js            # Express server
│   ├── routes/              # API endpoints
│   ├── public/              # Frontend HTML/CSS/JS
│   ├── package.json
│   └── .env
├── database/                # Setup scripts
│   └── firebase_setup.py    # Seed demo data
├── docs/                    # Documentation
│   ├── README.md
│   ├── api-documentation.md
│   ├── architecture.md
│   └── design-decisions.md
├── firebase-config.json     # Firebase service account (not in git)
└── README.md                # This file
Prerequisites
Python 3.10+ with pip

Node.js 14+ with npm

Firebase account with Realtime Database enabled

Chrome/Edge browser for dashboard

Setup Instructions
1. Clone Repository
bash
git clone https://github.com/YOUR-USERNAME/frontdesk-hitl-system.git
cd frontdesk-hitl-system
2. Firebase Setup
Go to Firebase Console

Create a new project or use existing one

Enable Realtime Database

Go to Project Settings → Service Accounts

Click Generate New Private Key

Download the JSON file and save it as firebase-config.json in project root

3. Get Firebase Database URL
In Firebase Console, go to Realtime Database

Copy your database URL (e.g., https://your-project-id-default-rtdb.firebaseio.com)

4. Configure Environment Variables
Create .env files in both agent/ and supervisor-ui/ folders:

agent/.env:

bash
FIREBASE_SERVICE_ACCOUNT=../firebase-config.json
FIREBASE_DATABASE_URL=https://your-project-id-default-rtdb.firebaseio.com
supervisor-ui/.env:

bash
FIREBASE_SERVICE_ACCOUNT=../firebase-config.json
FIREBASE_DATABASE_URL=https://your-project-id-default-rtdb.firebaseio.com
PORT=3000
Replace your-project-id with your actual Firebase project ID.

5. Install Dependencies
Python Agent:

bash
cd agent
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
Node.js Supervisor UI:

bash
cd supervisor-ui
npm install
6. Seed Database
bash
cd database
python firebase_setup.py
You should see:

text
✅ Firebase Admin initialized successfully
✅ Help requests seeded successfully
✅ Knowledge base seeded successfully
Running the System
Option 1: Manual (Two Terminals)
Terminal 1 - Start AI Agent:

bash
cd agent
venv\Scripts\activate    # Windows
source venv/bin/activate # Mac/Linux
python main.py
Terminal 2 - Start Supervisor UI:

bash
cd supervisor-ui
npm start
Option 2: Using Windows Terminal (Tabs)
Open Windows Terminal and create two tabs, then run the commands above in separate tabs.

Access the Dashboard
Open your browser and navigate to:

text
http://localhost:3000
You should see three sections:

Pending Help Requests

Recently Resolved

Learned Answers (Knowledge Base)

Testing the System
1. Verify Seed Data
Open http://localhost:3000

Check if demo requests and knowledge base entries appear

Verify data also appears in Firebase Console

2. Test Known Question
Create agent/test_query.py:

python
import asyncio
from salon_agent import salon_agent

async def main():
    response = await salon_agent.handle_question(
        "What are your business hours?", 
        "test-caller-001"
    )
    print(f"Response: {response['answer']}")

if __name__ == "__main__":
    asyncio.run(main())
Run:

bash
python test_query.py
Expected output: Direct answer from knowledge base.

3. Test Unknown Question (Escalation)
python
response = await salon_agent.handle_question(
    "Do you offer mobile services?", 
    "test-caller-002"
)
Expected:

Agent returns escalation message

New pending request appears in Supervisor UI

Request visible in Firebase Console

4. Resolve Request via Dashboard
Go to http://localhost:3000

Find the pending request

Type your answer in the text box

Click Send Response & Update Knowledge Base

Verify request moves to Recently Resolved

Check Learned Answers section for new entry

5. Test Learned Answer
Run the same unknown question again:

python
response = await salon_agent.handle_question(
    "Do you offer mobile services?", 
    "test-caller-003"
)
Expected: Agent now answers directly (no escalation).

API Endpoints
Health Check
bash
curl http://localhost:3000/api/health
Get Help Requests
bash
curl http://localhost:3000/api/help-requests
Get Knowledge Base
bash
curl http://localhost:3000/api/knowledge-base
See docs/api-documentation.md for full API reference.

Troubleshooting
Issue: "Cannot GET /api/help-requests"
Solution: API routes not configured. Check supervisor-ui/server.js has route handlers.

Issue: "Internal server error"
Solution:

Check Firebase credentials and database URL in .env

Verify firebase-config.json exists and is valid

Check Firebase Console → Database Rules allow read/write

Issue: Dashboard shows no data
Solution:

Run python firebase_setup.py to seed data

Verify data appears in Firebase Console

Check browser console (F12) for errors

Restart supervisor UI after config changes

Issue: Firebase initialization failed
Solution:

Ensure firebase-config.json path in .env is correct

Use relative path from script location (e.g., ../firebase-config.json)

Check file permissions on Windows

Development Workflow
Adding New Knowledge
Supervisor resolves a help request via dashboard

Q&A automatically added to knowledge base

Future similar questions answered autonomously

Manual Knowledge Base Entry
Add directly to Firebase or use API:

bash
curl -X POST http://localhost:3000/api/knowledge-base \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Do you accept walk-ins?",
    "answer": "Yes, based on availability. Appointments recommended.",
    "keywords": ["walk-in", "appointment", "booking"]
  }'
Deployment
Development
Run locally as described above

Use Firebase free tier

Production
Recommended Stack:

Agent: AWS EC2 / GCP Compute Engine / Docker container

Supervisor UI: Same cloud platform with load balancer

Database: Firebase Realtime Database (auto-scales)

Monitoring: CloudWatch / Stackdriver

Environment Variables:

Store .env in secure secrets manager (AWS Secrets Manager, GCP Secret Manager)

Never commit firebase-config.json to version control

Security:

Add authentication to Supervisor UI (Firebase Auth, OAuth)

Implement rate limiting

Configure Firebase Database Rules for production

Architecture
See docs/architecture.md for detailed system architecture.

Key components:

AI Agent processes questions and escalates unknowns

Firebase provides real-time data sync

Supervisor UI enables human responses

Design Decisions
See docs/design-decisions.md for rationale behind:

Request lifecycle management

Knowledge base structure

Timeout handling

Scaling strategy (10/day → 1,000/day)

Module boundaries

Future Enhancements
 Integrate OpenAI/Anthropic for semantic understanding

 Multi-language support (Spanish, Hindi)

 Analytics dashboard (common questions, response times)

 Voice integration (LiveKit, Twilio)

 Mobile supervisor app (React Native)

 Automated testing (pytest, jest)

 CI/CD pipeline (GitHub Actions)

Contributing
Fork the repository

Create a feature branch (git checkout -b feature/amazing-feature)

Commit changes (git commit -m 'Add amazing feature')

Push to branch (git push origin feature/amazing-feature)

Open a Pull Request

License
MIT License - see LICENSE file for details

Support
For questions or issues:

Open a GitHub issue

Email: support@example.com

Documentation: See docs/ folder

Acknowledgments
Firebase for real-time database

Bootstrap for UI components

Python and Node.js communities

Demo Video
Watch the system in action: [Link to video demo]

Screenshot the dashboard and walkthrough key features:

Pending requests appearing in real-time

Supervisor providing answers

Knowledge base auto-updating

Agent answering learned questions autonomously
