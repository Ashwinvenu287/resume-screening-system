from utils.file_parser import load_document
from core.Scoring import score_resume, get_decision_label
import re

def rank_resumes_from_files(resume_files, jd_file):
    jd_text = load_document(jd_file)
    results = []
    
    for resume in resume_files:
        resume_text = load_document(resume["path"])

        result = score_resume(resume_text, jd_text)
        result["id"] = resume["id"]
        
        # Extract candidate name from the resume filename
        raw_name = resume.get("filename", resume["id"])
        clean_name = re.sub(r'\.[^.]+$', '', raw_name) # Remove extension
        clean_name = re.sub(r'[_-]', ' ', clean_name).title() # Replace dashes/underscores with spaces
        result["name"] = clean_name
        
        result["decision"] = get_decision_label(result["final_score"])

        results.append(result)

    ranked_resumes = sorted(
        results,
        key=lambda x: x["final_score"],
        reverse=True
    )

    return ranked_resumes
