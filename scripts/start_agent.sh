# scripts/start_agent.sh
```bash
#!/usr/bin/env bash

# Start the AI Agent (Unix/Linux/macOS)
# Usage: ./scripts/start_agent.sh

cd ../agent

echo "🚀 Activating Python virtual environment..."
source venv/bin/activate

echo "📞 Starting AI Agent..."
python main.py
```