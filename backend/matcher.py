from data import CANDIDATES, JOBS

def match_candidates(job_id):
    job = next((j for j in JOBS if j["id"] == job_id), None)
    if not job:
        return []

    required = job["required_skills"]
    nice = job.get("nice_to_have", [])
    results = []

    for candidate in CANDIDATES:
        candidate_skills = {s["skill"]: s["confidence"] for s in candidate["skills"]}

        required_score = 0
        matched_required = []
        for skill in required:
            if skill in candidate_skills:
                required_score += candidate_skills[skill]
                matched_required.append(skill)

        nice_score = 0
        matched_nice = []
        for skill in nice:
            if skill in candidate_skills:
                nice_score += candidate_skills[skill] * 0.5
                matched_nice.append(skill)

        base_score = (required_score / len(required)) if required else 0
        bonus = (nice_score / len(nice)) if nice else 0
        velocity_bonus = candidate["learning_velocity"] / 1000

        final_score = round((base_score * 0.7 + bonus * 0.2 + velocity_bonus * 0.1) * 100)

        results.append({
            "candidate": candidate,
            "match_score": min(final_score, 99),
            "matched_required": matched_required,
            "matched_nice": matched_nice,
            "missing_skills": [s for s in required if s not in matched_required],
            "skill_gap": len(required) - len(matched_required),
        })

    results.sort(key=lambda x: (x["match_score"], x["candidate"]["learning_velocity"]), reverse=True)
    return results

def get_candidate_profile(candidate_id):
    return next((c for c in CANDIDATES if c["id"] == candidate_id), None)
