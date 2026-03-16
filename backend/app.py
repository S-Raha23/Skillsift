from flask import Flask, jsonify, request
from flask_cors import CORS
from data import CANDIDATES, JOBS
from matcher import match_candidates, get_candidate_profile

app = Flask(__name__)
CORS(app)

@app.route("/api/candidates", methods=["GET"])
def get_candidates():
    return jsonify(CANDIDATES)

@app.route("/api/candidates/<candidate_id>", methods=["GET"])
def get_candidate(candidate_id):
    profile = get_candidate_profile(candidate_id)
    if not profile:
        return jsonify({"error": "Candidate not found"}), 404
    return jsonify(profile)

@app.route("/api/jobs", methods=["GET"])
def get_jobs():
    return jsonify(JOBS)

@app.route("/api/match", methods=["POST"])
def match():
    body = request.json
    job_id = body.get("job_id")
    results = match_candidates(job_id)
    return jsonify(results)

@app.route("/api/analyze", methods=["POST"])
def analyze():
    body = request.json
    github = body.get("github", "")
    leetcode = body.get("leetcode", "")
    name = body.get("name", "New Candidate")

    skills = []
    score = 0

    if github:
        skills += [
            {"skill": "Python", "confidence": 0.88, "source": "GitHub"},
            {"skill": "Machine Learning", "confidence": 0.74, "source": "GitHub"},
            {"skill": "REST APIs", "confidence": 0.65, "source": "GitHub"},
        ]
        score += 40

    if leetcode:
        skills += [
            {"skill": "Data Structures", "confidence": 0.91, "source": "LeetCode"},
            {"skill": "Algorithms", "confidence": 0.85, "source": "LeetCode"},
        ]
        score += 35

    velocity = round(min(100, score + 20))

    return jsonify({
        "name": name,
        "github": github,
        "leetcode": leetcode,
        "skills": skills,
        "learning_velocity": velocity,
        "overall_score": round(score + 10),
        "summary": f"{name} shows strong demonstrated skills across {len(skills)} areas with a learning velocity of {velocity}/100."
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)
