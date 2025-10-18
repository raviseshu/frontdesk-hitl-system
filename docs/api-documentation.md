API Documentation
This document describes the HTTP REST API endpoints for the Frontdesk HITL System.

Base URL
text
http://localhost:3000
Endpoints
1. Health Check
GET /api/health
Check if the API server is running.

Response (200 OK):

json
{
  "status": "ok",
  "timestamp": "2025-10-17T17:00:00Z",
  "service": "Supervisor Dashboard"
}
2. Help Requests
GET /api/help-requests
Retrieve all help requests from the database.

Response (200 OK):

json
{
  "demo-req-001": {
    "id": "demo-req-001",
    "caller_id": "caller-123",
    "question": "Do you offer hair extensions?",
    "status": "pending",
    "created_at": "2025-10-17T12:00:00Z",
    "updated_at": "2025-10-17T12:00:00Z"
  },
  "demo-req-002": {
    "id": "demo-req-002",
    "caller_id": "caller-234",
    "question": "What are the prices for keratin treatment?",
    "status": "resolved",
    "supervisor_answer": "Keratin treatments start at $150.",
    "supervisor_id": "sup-001",
    "created_at": "2025-10-16T15:00:00Z",
    "resolved_at": "2025-10-16T16:30:00Z",
    "updated_at": "2025-10-16T16:30:00Z"
  }
}
Error Responses:

500 Internal Server Error: Database connection failed

GET /api/help-requests/:id
Retrieve a specific help request by ID.

Parameters:

id (string): Unique help request identifier

Response (200 OK):

json
{
  "id": "demo-req-001",
  "caller_id": "caller-123",
  "question": "Do you offer hair extensions?",
  "status": "pending",
  "created_at": "2025-10-17T12:00:00Z",
  "updated_at": "2025-10-17T12:00:00Z"
}
Error Responses:

404 Not Found: Help request does not exist

500 Internal Server Error: Database error

POST /api/help-requests
Create a new help request (typically used by the AI agent).

Request Body:

json
{
  "caller_id": "caller-456",
  "question": "Do you have parking available?"
}
Response (201 Created):

json
{
  "success": true,
  "id": "req-xyz-123",
  "message": "Help request created successfully"
}
Error Responses:

400 Bad Request: Missing required fields

500 Internal Server Error: Database error

PUT /api/help-requests/:id/resolve
Mark a help request as resolved with a supervisor's answer.

Parameters:

id (string): Help request ID

Request Body:

json
{
  "supervisor_answer": "Yes, we offer complimentary parking in the rear lot.",
  "supervisor_id": "sup-001"
}
Response (200 OK):

json
{
  "success": true,
  "message": "Help request resolved and knowledge base updated"
}
Error Responses:

400 Bad Request: Missing answer or invalid format

404 Not Found: Help request does not exist

500 Internal Server Error: Database error

3. Knowledge Base
GET /api/knowledge-base
Retrieve all entries from the knowledge base.

Response (200 OK):

json
{
  "kb-001": {
    "id": "kb-001",
    "question": "What are your business hours?",
    "answer": "We are open from 9 AM to 8 PM, Monday through Saturday.",
    "keywords": ["business", "hours", "open", "time"],
    "created_at": "2025-10-17T10:00:00Z",
    "usage_count": 15,
    "confidence_score": 0.95
  }
}
Error Responses:

500 Internal Server Error: Database error

POST /api/knowledge-base
Add a new entry to the knowledge base.

Request Body:

json
{
  "question": "Do you offer spa packages?",
  "answer": "Yes, we offer full-day and half-day spa packages starting at $200.",
  "keywords": ["spa", "packages", "pricing"]
}
Response (201 Created):

json
{
  "success": true,
  "id": "kb-new-123",
  "message": "Knowledge base entry created"
}
Error Responses:

400 Bad Request: Missing required fields

500 Internal Server Error: Database error

PUT /api/knowledge-base/:id
Update an existing knowledge base entry.

Parameters:

id (string): Knowledge base entry ID

Request Body:

json
{
  "answer": "Updated answer text",
  "keywords": ["updated", "keywords"]
}
Response (200 OK):

json
{
  "success": true,
  "message": "Knowledge base entry updated"
}
Error Responses:

404 Not Found: Entry does not exist

500 Internal Server Error: Database error

Authentication
Currently, the API does not require authentication as it is designed for internal use only. In production, implement:

API key authentication

Role-based access control (RBAC)

Rate limiting

Error Handling
All error responses follow this format:

json
{
  "error": "Error message description",
  "timestamp": "2025-10-17T17:30:00Z"
}
Rate Limits
No rate limits are currently enforced. For production deployment, consider implementing rate limiting to prevent abuse.