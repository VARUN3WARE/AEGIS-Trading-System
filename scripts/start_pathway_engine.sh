#!/bin/bash
# Start Pathway Streaming Engine for AEGIS Trading System

echo "🚀 Starting Pathway Streaming Engine..."
echo "================================================"

# Activate virtual environment if it exists
if [ -d "backend/.venv" ]; then
    echo "📦 Activating virtual environment..."
    source backend/.venv/bin/activate
fi

# Check if Pathway is installed
if ! python -c "import pathway" 2>/dev/null; then
    echo "❌ Pathway not installed!"
    echo "📥 Installing Pathway..."
    pip install pathway
fi

# Check if Redis is running
if ! redis-cli ping > /dev/null 2>&1; then
    echo "❌ Redis is not running!"
    echo "Please start Redis first:"
    echo "  macOS: brew services start redis"
    echo "  Linux: sudo systemctl start redis"
    exit 1
fi

echo "✅ Redis is running"
echo "✅ Starting Pathway engine..."
echo "================================================"

# Run Pathway engine
python backend/src/pathway_engine/streaming_engine_pathway.py

# If script exits
echo "👋 Pathway engine stopped"
