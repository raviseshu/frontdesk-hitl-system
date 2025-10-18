# scripts/setup.sh
```bash
#!/usr/bin/env bash

# Setup script for Frontdesk HITL System (Unix/Linux/macOS)
# Run this from project root: ./scripts/setup.sh

# Exit on error
set -e

echo "🚀 Setting up Frontdesk HITL System..."

# Create Python virtual environment for agent
cd ../agent
if [ ! -d "venv" ]; then
  python3 -m venv venv
  echo "✅ Python virtual environment created"
else
  echo "🐍 Python virtual environment already exists"
fi

# Activate and install Python dependencies
echo "Installing Python dependencies..."
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

# Setup Supervisor UI
echo "Installing Node.js dependencies..."
cd ../supervisor-ui
npm install

# Return to project root
echo "Setup complete!"
cd ..