Design Decisions
This document outlines the key design decisions made for the Frontdesk HITL System and the rationale behind them.

1. Help Request Lifecycle
Decision
Help requests follow a strict lifecycle: Pending → Resolved/Unresolved

Pending: Newly escalated question awaiting supervisor response

Resolved: Supervisor provided an answer

Unresolved: Timeout occurred without supervisor response

Rationale
Clear state management simplifies tracking and debugging

Enables automated timeout handling

Provides audit trail for supervisor performance

Prevents requests from being lost or forgotten

Implementation
Status transitions tracked with timestamps (created_at, resolved_at, updated_at)

Automated cron job or scheduled function marks aged requests as unresolved

Supervisor notified of unresolved requests via dashboard alerts

2. Knowledge Base Structure
Decision
Each knowledge base entry contains:

Question and answer text

Keywords array for semantic matching

Usage count and confidence score for prioritization

Creation timestamp for versioning

Rationale
Keywords enable fuzzy matching for similar questions

Usage count helps identify frequently asked questions

Confidence scores allow gradual learning and quality control

Simple flat structure is easy to query and update

Implementation
json
{
  "id": "kb-001",
  "question": "What are your business hours?",
  "answer": "9 AM to 8 PM, Monday-Saturday",
  "keywords": ["hours", "business", "open", "time"],
  "usage_count": 42,
  "confidence_score": 0.95,
  "created_at": "2025-10-01T10:00:00Z"
}
3. Supervisor Response Integration
Decision
When a supervisor resolves a help request, the system:

Updates the request status to resolved

Stores the supervisor's answer

Automatically adds the Q&A pair to the knowledge base

Links the answer back to the originating request and caller

Rationale
Ensures supervisor responses are never lost

Enables continuous learning without manual knowledge base updates

Maintains traceability between requests and learned answers

Reduces duplicate supervisor work for similar questions

Implementation
Single atomic transaction updates both help request and knowledge base

Request ID stored in knowledge base entry for audit trail

Caller ID retained for follow-up notifications

4. Timeout Handling
Decision
Requests unresolved after 30 minutes (configurable) are marked as unresolved and supervisors receive notifications.

Rationale
Prevents callers from waiting indefinitely

Surfaces bottlenecks in supervisor availability

Allows system to provide fallback responses

Creates accountability for response times

Implementation
Background job runs every 5 minutes checking for aged pending requests

Sends webhook/email notification to supervisor dashboard

Logs unresolved requests for later review and manual follow-up

Can be extended to trigger escalation to senior staff

5. Scaling from 10/day to 1,000/day
Decision
Architecture uses loosely coupled, stateless components communicating via Firebase.

Rationale
Horizontal Scaling: Add more agent and UI server instances as needed

Firebase Auto-Scaling: Managed service handles database load

No Session State: Each request is independent, enabling load balancing

Real-time Sync: Firebase ensures consistency across multiple instances

Scaling Strategy
Load Level	Infrastructure
10/day	Single VM, Firebase free tier
100/day	2-3 VMs, Firebase standard tier, caching layer
1,000/day	Auto-scaling group (5-10 instances), Firebase unlimited, CDN, Redis cache
10,000/day	Kubernetes cluster, read replicas, message queue for async processing
Key Optimization Points
Add Redis cache for knowledge base lookups

Implement connection pooling for Firebase

Use CDN for static UI assets

Archive old help requests to separate storage

6. Modularization
Decision
System divided into three independent modules:

Agent: Python backend for question processing

Supervisor UI: Node.js web server and dashboard

Database: Firebase Realtime Database

Rationale
Separation of Concerns: Each module has a single responsibility

Independent Deployment: Update agent without touching UI

Technology Flexibility: Swap Python for Go or UI for React Native easily

Team Scalability: Different teams can own different modules

Testing: Unit test each module in isolation

Module Boundaries
text
agent/
├── salon_agent.py         # Question answering logic
├── help_request_manager.py # Escalation logic
└── knowledge_base.py      # KB queries

supervisor-ui/
├── server.js              # API server
├── routes/                # Endpoint handlers
└── public/                # Frontend UI

database/
└── firebase_setup.py      # Initialization scripts
7. Database Choice: Firebase Realtime Database
Decision
Use Firebase Realtime Database instead of PostgreSQL or MongoDB.

Rationale
Real-time Sync: Supervisor UI updates instantly without polling

Managed Service: No database administration overhead

Built-in Security: Database rules prevent unauthorized access

Offline Support: Mobile supervisors can work offline

Scalability: Google-managed infrastructure handles load

Simple Integration: Official SDKs for Python and Node.js

Trade-offs
Less flexible querying than SQL

No complex joins or transactions

Cost increases with usage

Vendor lock-in to Google Cloud

Alternative Considered
PostgreSQL: More powerful queries but requires real-time polling or websockets

MongoDB: Good for flexible schema but no built-in real-time sync

8. Error Handling Strategy
Decision
All API endpoints return consistent error formats

Frontend displays user-friendly error messages

Backend logs detailed errors with stack traces

Graceful degradation when services are unavailable

Rationale
Improves debugging and troubleshooting

Better user experience during failures

Enables monitoring and alerting

Prevents system crashes from cascading

Implementation
javascript
// API Error Response Format
{
  "error": "Human-readable error message",
  "code": "ERROR_CODE",
  "timestamp": "2025-10-17T17:00:00Z",
  "details": {} // Optional debug info
}
9. UI Simplicity
Decision
Build minimal internal admin panel instead of polished consumer product.

Rationale
Speed: Focus on functionality over aesthetics

Cost: Avoid expensive design resources

Audience: Internal users tolerate simpler UI

Iteration: Easier to modify simple UI based on feedback

UI Features
Three main sections: Pending, Resolved, Learned

Card-based layout for easy scanning

Minimal styling with Bootstrap

No authentication (intended for trusted internal network)

Desktop-first design (supervisors work at desks)

Future Enhancements
Add authentication and user roles

Mobile-responsive design

Dark mode

Keyboard shortcuts for power users

10. Notification Simulation
Decision
Use console logs and webhook calls to simulate notifications instead of integrating Twilio/SMS immediately.

Rationale
Faster Development: Avoid external service integration complexity

Lower Cost: No SMS charges during development

Flexibility: Easy to swap notification provider later

Testing: Console logs are easier to debug than real SMS

Production Migration Path
python
# Development: Console log
print(f"Notify caller {caller_id}: {answer}")

# Production: Twilio SMS
twilio_client.messages.create(
    to=caller_phone,
    from_=twilio_number,
    body=answer
)
11. No Authentication (Initially)
Decision
Supervisor UI has no login/authentication in initial version.

Rationale
Internal Use Only: Assumes deployment on trusted internal network

Faster Development: Skip complex auth implementation

Single User: One supervisor doesn't need multi-user access control

Production Requirements
Add Firebase Authentication or OAuth

Role-based access control (admin vs. supervisor)

Audit logs of who resolved which requests

Session management and timeouts

12. Question Matching Strategy
Decision
Simple keyword-based matching for knowledge base lookups initially, with plan to integrate LLM later.

Rationale
Simplicity: Keyword matching is fast and deterministic

Transparency: Easy to debug why a question matched or didn't

Low Cost: No API calls to external LLMs

Foundation: Establishes data structure for future ML integration

Future Enhancement: Semantic Search
Integrate OpenAI embeddings for semantic similarity

Use vector database (Pinecone, Weaviate) for fast retrieval

Calculate confidence scores based on semantic distance

Fall back to keyword matching if LLM unavailable

13. Data Privacy & Compliance
Decision
Store minimal caller information and no PII unless required.

Rationale
Privacy: Reduce compliance burden (GDPR, CCPA)

Security: Less data to protect from breaches

Simplicity: Easier data management

Data Retention Policy
Help requests: Archive after 90 days

Knowledge base: Retain indefinitely (scrubbed of PII)

Logs: Rotate weekly, delete after 30 days

Trade-offs Summary
Decision	Benefit	Trade-off
Firebase Realtime DB	Real-time sync, managed service	Less query flexibility, vendor lock-in
Simple keyword matching	Fast, transparent	Less accurate than ML
No authentication	Faster development	Less secure for production
Loosely coupled modules	Scalability, flexibility	More network calls
Console log notifications	Easy debugging	Not production-ready
Future Improvements
AI Integration: Add OpenAI/Anthropic for semantic understanding

Multi-language: Support Spanish, Hindi, etc.

Analytics: Dashboard showing common questions, resolution times

Automated Testing: CI/CD pipeline with unit and integration tests

Voice Integration: LiveKit or Twilio for phone calls

Mobile App: React Native supervisor app for on-the-go management

Smart Routing: Assign requests to specific supervisors based on expertise

Customer Feedback: Allow callers to rate answers for quality control