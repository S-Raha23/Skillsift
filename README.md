# SkillSift — Skills-Based Hiring Intelligence Engine

> Built for Eightfold AI Hackathon @ Techkriti'26

## What it does

SkillSift builds a living skill graph for every candidate by analysing real signals from GitHub, LeetCode, and Kaggle — then matches them against job roles using skill similarity scoring and learning velocity.

## Project Structure

```
skillsift/
├── backend/
│   ├── app.py          # Flask API
│   ├── data.py         # Mock candidate + job data
│   ├── matcher.py      # Skill graph matching logic
│   └── requirements.txt
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js
    │   ├── index.js
    │   ├── index.css
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── SkillBar.js
    │   │   └── CandidateCard.js
    │   └── pages/
    │       ├── Home.js
    │       ├── Matcher.js
    │       ├── Analyze.js
    │       └── CandidateDetail.js
    └── package.json
```

## Setup & Run

### Step 1 — Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

Backend runs on http://localhost:5000

### Step 2 — Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on http://localhost:3000

The frontend proxies API calls to localhost:5000 automatically (configured in package.json).

## Pages

| Page | Route | What it does |
|------|-------|-------------|
| Dashboard | / | Shows all candidates with stats |
| Job Matcher | /matcher | Pick a job, see ranked candidates |
| Analyze Profile | /analyze | Enter GitHub/LeetCode to generate skill graph |
| Candidate Detail | /candidate | Full profile with radar chart |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/candidates | All candidates |
| GET | /api/candidates/:id | Single candidate |
| GET | /api/jobs | All job roles |
| POST | /api/match | Match candidates to a job |
| POST | /api/analyze | Analyze a new profile |

## Tech Stack

- **Backend**: Python, Flask, Flask-CORS
- **Frontend**: React 18, Recharts
- **Styling**: Pure CSS with CSS variables
- **Data**: In-memory mock data (no database needed)
