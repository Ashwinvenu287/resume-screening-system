
from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from core.nlp_engine import rank_resumes_from_files
from utils.file_parser import load_document
from core.Scoring import score_resume, get_decision_label


app = Flask(__name__)
CORS(app)
UPLOAD_FOLDER = 'temp_uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

@app.route('/health', methods=['GET'])
def health():
    """
    Test endpoint - just returns a message
    Call this from browser: http://localhost:5000/health
    """
    return jsonify({"status": "API is running"})

@app.route('/api/rank', methods=['POST'])
def rank_resumes():
    """
    Upload resumes + JD → Get ranked results
    
    React sends:
    - jd: Job description file
    - resumes: Multiple resume files
    
    Returns:
    - Ranked list with scores
    """
    
    # STEP 1: Get the JD file
    jd_file = request.files.get('jd')
    if not jd_file:
        return jsonify({"error": "No JD file uploaded"}), 400
    
    # STEP 2: Save JD file
    jd_path = os.path.join(UPLOAD_FOLDER, jd_file.filename)
    jd_file.save(jd_path)
    
    # STEP 3: Get all resume files
    resume_files_uploaded = request.files.getlist('resumes')
    if not resume_files_uploaded:
        return jsonify({"error": "No resume files uploaded"}), 400
    
    # STEP 4: Save all resume files
    resume_files = []
    for idx, resume_file in enumerate(resume_files_uploaded, start=1):
        resume_path = os.path.join(UPLOAD_FOLDER, resume_file.filename)
        resume_file.save(resume_path)
        
        resume_files.append({
            "id": f"Resume_{idx}",
            "filename": resume_file.filename,
            "path": resume_path
        })
    
    ranked_resumes = rank_resumes_from_files(resume_files, jd_path)
    for resume in ranked_resumes:
        resume['matched_skills'] = list(resume['matched_skills'])
        resume['missing_skills'] = list(resume['missing_skills'])

    return jsonify({
        "success": True,
        "ranked_resumes": ranked_resumes
    })

@app.route('/api/score-single', methods=['POST'])
def score_single():
    """
    Upload 1 resume + 1 JD → Get detailed score
    """

    resume_file = request.files.get('resume')
    jd_file = request.files.get('jd')
    
    if not resume_file or not jd_file:
        return jsonify({"error": "Need both resume and JD files"}), 400
    
    resume_path = os.path.join(UPLOAD_FOLDER, resume_file.filename)
    jd_path = os.path.join(UPLOAD_FOLDER, jd_file.filename)
    resume_file.save(resume_path)
    jd_file.save(jd_path)
    
    resume_text = load_document(resume_path)
    jd_text = load_document(jd_path)
    
    result = score_resume(resume_text, jd_text)
    result['decision'] = get_decision_label(result['final_score'])
    
    result['matched_skills'] = list(result['matched_skills'])
    result['missing_skills'] = list(result['missing_skills'])
    
    return jsonify({
        "success": True,
        "score_details": result
    })

if __name__ == '__main__':
    print("="*60)
    print("🚀 Resume Screening API is starting...")
    print("="*60)
    print("API running on: http://localhost:5000")
    print("\nEndpoints:")
    print("  GET  /health           → Test if API works")
    print("  POST /api/rank         → Rank multiple resumes")
    print("  POST /api/score-single → Score one resume")
    print("="*60)
    print("\n✅ Server ready! Keep this running.")
    print("   Your React friend can now make requests.\n")
    
    app.run(debug=True, port=5000)