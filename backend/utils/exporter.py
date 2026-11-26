import csv

def export_results_to_csv(ranked_resumes, filename="resume_ranking.csv"):
    with open(filename, mode="w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)

        writer.writerow([
            "Rank",
            "Resume ID",
            "Final Score (%)",
            "Decision",
            "Skill Match (%)",
            "Semantic Similarity",
            "Matched Skills",
            "Missing Skills"
        ])

        for rank, res in enumerate(ranked_resumes, start=1):
            writer.writerow([
                rank,
                res["id"],
                f"{res['final_score']:.2f}",
                res["decision"],
                f"{res['skill_score']:.2f}",
                f"{res['semantic_score']:.2f}",
                ", ".join(res["matched_skills"]),
                ", ".join(res["missing_skills"])
            ])
