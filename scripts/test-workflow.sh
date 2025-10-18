# scripts/test-workflow.sh
```bash
#!/usr/bin/env bash

# Automated test of end-to-end workflow
echo "🔄 Starting end-to-end workflow test"

# 1. Start agent in background
cd ../agent
source venv/bin/activate
python main.py &
AGENT_PID=$!

# 2. Start supervisor UI in background
cd ../supervisor-ui
npm start &
UI_PID=$!

# Allow services to initialize
echo "⏱ Waiting for services to start..."
sleep 10

# 3. Seed initial data and simulate a question via fire request
python ../database/firebase_setup.py

# 4. Check pending requests via API
echo "📋 Pending requests:"
curl -s http://localhost:3000/api/requests/pending | jq

# 5. Simulate supervisor resolution
echo "✅ Resolving first pending request..."
REQUEST_ID=$(curl -s http://localhost:3000/api/requests/pending | jq -r '.[0].id')

curl -X POST http://localhost:3000/api/requests/${REQUEST_ID}/resolve \
  -H "Content-Type: application/json" \
  -d '{"answer":"Sample auto-answer","supervisor_id":"test-supervisor"}' | jq

# 6. Check knowledge base updated
echo "🧠 Knowledge Base:"
curl -s http://localhost:3000/api/knowledge | jq

# 7. Cleanup
echo "🧹 Cleaning up"
kill $AGENT_PID
kill $UI_PID

echo "🎉 Work
