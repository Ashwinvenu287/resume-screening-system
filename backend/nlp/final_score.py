from data.score_weights import SCORE_WEIGHTS
def calculate_final_score(semantic_score: float, skill_score_percent: float)->float:
    skill_score= skill_score_percent/100

    final_score=(SCORE_WEIGHTS["skill"] * skill_score + SCORE_WEIGHTS["semantic"] * semantic_score)
    return final_score * 100  