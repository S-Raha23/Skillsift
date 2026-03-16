#!/bin/bash

echo "Starting SkillSift..."
echo ""

# Start backend
cd backend
pip install -r requirements.txt -q
python app.py &
BACKEND_PID=$!
echo "Backend running on http://localhost:5000 (PID: $BACKEND_PID)"

# Start frontend
cd ../frontend
npm install --silent
npm start &
FRONTEND_PID=$!
echo "Frontend running on http://localhost:3000 (PID: $FRONTEND_PID)"

echo ""
echo "SkillSift is live at http://localhost:3000"
echo "Press Ctrl+C to stop both servers"

wait
