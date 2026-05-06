from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Simple skill list (you can expand)
skills_db = [
    "python", "java", "c++", "html", "css", "javascript",
    "react", "node", "sql", "machine learning", "ai"
]

def extract_skills(text):
    text = text.lower()
    found = []
    for skill in skills_db:
        if skill in text:
            found.append(skill)
    return found

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.json
    resume = data["resume"]
    job = data["job"]

    resume_skills = extract_skills(resume)
    job_skills = extract_skills(job)

    matched = set(resume_skills).intersection(set(job_skills))
    missing = set(job_skills) - set(resume_skills)

    score = int((len(matched) / len(job_skills)) * 100) if job_skills else 0

    return jsonify({
        "score": score,
        "missing": list(missing)
    })

if __name__ == "__main__":
    app.run(port=5000, debug=False, use_reloader=False)