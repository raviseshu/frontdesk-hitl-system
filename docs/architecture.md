System Architecture
This document describes the architecture of the Frontdesk Human-In-The-Loop (HITL) answering system.

Overview
The HITL system is designed to handle customer inquiries through an AI agent that can answer common questions autonomously, while escalating complex or unknown queries to human supervisors for resolution. The system learns from supervisor responses to continuously improve its autonomous answering capabilities.

Architecture Diagram
text
┌──────────────────┐
│   Caller/User    │
└────────┬─────────┘
         │ (Phone/Chat/Voice)
         ▼
┌─────────────────────────────┐
│   AI Agent (Python)         │
│  - Question Processing      │
│  - Knowledge Base Lookup    │
│  - Escalation Logic         │
└─────────┬───────────────────┘
          │
          │ (Firebase SDK)
          ▼
┌──────────────────────────────┐
│  Firebase Realtime Database  │
│  - help_requests/            │
│  - knowledge_base/           │
└─────────┬────────────────────┘
          │
          │ (Real-time Sync)
          ▼
┌─────────────────────────────┐
│  Supervisor UI (Node.js)    │
│  - Dashboard                │
│  - Request Management       │
│  - Knowledge Base Updates   │
└─────────────────────────────┘
          │
          ▼
┌─────────────────────────────┐
│   Human Supervisor          │
│  (Chrome Browser)           │
└─────────────────────────────┘
Components
1. AI Agent (Python Backend)
Location: agent/

Responsibilities:

Receives incoming questions from callers

Searches local knowledge base for matching answers

Returns confident answers immediately

Escalates uncertain queries to Firebase as help requests

Monitors Firebase for resolved requests and follows up with callers

Key Modules:

main.py: Entry point and Firebase initialization

salon_agent.py: Core question-answering logic

help_request_manager.py: Manages help request lifecycle

knowledge_base.py: Handles knowledge base quer