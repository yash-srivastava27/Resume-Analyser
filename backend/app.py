from flask import Flask, request, jsonify
from flask_cors import CORS
import PyPDF2
import re

app = Flask(__name__)
CORS(app)

print("RUNNING CORRECT BACKEND FILE")

SKILLS_DB = {
    "data structures": ["data structures", "dsa"],
    "algorithms": ["algorithms", "algo"],
    "c++": ["c++", "cpp", "c plus plus"],
    "python": ["python"],
    "java": ["java"],
    "javascript": ["javascript", "js"],
    "html": ["html"],
    "css": ["css"],
    "react": ["react"],
    "node": ["node", "nodejs"],
    "mongodb": ["mongodb"],
    "sql": ["sql"],
    "machine learning": ["machine learning", "ml"],
    "deep learning": ["deep learning", "dl"],
    "nlp": ["nlp"],
    "operating systems": ["operating systems", "os"],
    "dbms": ["dbms"],
    "computer networks": ["computer networks", "cn"],
    "git": ["git"],
    "github": ["github"],
    "docker": ["docker"],
    "linux": ["linux"],
}


def clean_text(text):
    text = text.lower()
    text = re.sub(r"[^a-z0-9+\n ]", " ", text)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n+", "\n", text)
    return text.strip()


def extract_text_from_pdf(file):
    reader = PyPDF2.PdfReader(file)
    text = ""
    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            text += page_text + "\n"
    return text


def extract_technical_skills_section(text):
    lines = [line.strip() for line in text.splitlines() if line.strip()]

    technical_headings = {
        "technical skills",
        "technical skill",
        "skills",
        "core skills",
        "key skills",
        "tech stack",
    }

    stop_headings = {
        "education",
        "experience",
        "work experience",
        "professional experience",
        "projects",
        "internships",
        "certifications",
        "summary",
        "profile",
        "achievements",
        "positions of responsibility",
        "extracurricular activities",
        "languages",
        "contact",
    }

    start_index = None
    for index, line in enumerate(lines):
        normalized_line = clean_text(line)
        if normalized_line in technical_headings:
            start_index = index + 1
            break

    if start_index is None:
        return text

    section_lines = []
    for line in lines[start_index:]:
        normalized_line = clean_text(line)

        if normalized_line in stop_headings:
            break

        if re.fullmatch(r"[A-Z][A-Za-z /&-]{1,40}", line) and section_lines:
            break

        section_lines.append(line)

    return "\n".join(section_lines) if section_lines else text


def extract_skills(text):
    found = set()
    for main_skill, variants in SKILLS_DB.items():
        for variant in variants:
            if variant in text:
                found.add(main_skill)
                break
    return found


@app.route("/analyze", methods=["POST"])
def analyze():
    file = request.files.get("resume")
    job_desc = request.form.get("job_desc", "")

    if not file:
        return jsonify({"error": "No file uploaded"}), 400

    resume_raw_text = extract_text_from_pdf(file)
    technical_skills_section = extract_technical_skills_section(resume_raw_text)
    resume_text = clean_text(technical_skills_section)
    job_desc = clean_text(job_desc)

    resume_skills = extract_skills(resume_text)
    jd_skills = extract_skills(job_desc)

    print("Technical Skills Section:", technical_skills_section)
    print("Resume Skills:", resume_skills)
    print("JD Skills:", jd_skills)

    if len(jd_skills) == 0:
        return jsonify(
            {
                "score": 0,
                "fit": "Invalid JD (no skills found)",
                "matched": [],
                "missing": [],
            }
        )

    matched = resume_skills.intersection(jd_skills)
    missing = jd_skills - matched
    score = int((len(matched) / len(jd_skills)) * 100)
    fit = "Good Fit" if score >= 60 else "Needs Improvement"

    response = {
        "score": score,
        "fit": fit,
        "matched": sorted(matched),
        "missing": sorted(missing),
    }

    print("FINAL RESPONSE:", response)
    return jsonify(response)


if __name__ == "__main__":
    app.run(debug=True)
