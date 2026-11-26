def weighted_skill_score(matched_skills: set, jd_skills: set, skills_weight: dict):
    total_weight=0.0
    matched_weight=0.0

    for skill in jd_skills:
        weight= skills_weight.get(skill,1.0)
        total_weight = total_weight+weight

        if skill in matched_skills:
            matched_weight= matched_weight+weight
        
    return matched_weight, total_weight