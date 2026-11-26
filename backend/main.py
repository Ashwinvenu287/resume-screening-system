from core.nlp_engine import rank_resumes_from_files
from utils.exporter import export_results_to_csv

resume_files = [
    {"id": "Resume_1", "path": "Resumes/resume1_ml_nlp.pdf"},
    {"id": "Resume_2", "path": "Resumes/resume2_backend_data.pdf"},
    {"id": "Resume_3", "path": "Resumes/resume3_strong_ml.pdf"}
]

jd_file = "JDs/jd_ml_engineer.pdf"

ranked_resumes = rank_resumes_from_files(resume_files, jd_file)

print("\n===== Resume Ranking =====\n")
for rank, res in enumerate(ranked_resumes, 1):
    print(f"Rank {rank}: {res['id']}")
    print(f"  Final Score: {res['final_score']:.2f}%")
    print(f"  Decision: {res['decision']}")
    print(f"  Matched Skills: {', '.join(res['matched_skills'])}")
    if res["missing_skills"]:
        print(f"  Missing Skills: {', '.join(res['missing_skills'])}")
    print("-" * 40)

export_results_to_csv(ranked_resumes)
print("\n Results exported to resume_ranking.csv")