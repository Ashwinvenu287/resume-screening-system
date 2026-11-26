from nlp.preprocess import preprocess_text
from nlp.tfidf import get_tfidf_vectors
from nlp.similarity import compute_similarity
from nlp.weighted_score import weighted_skill_score
from data.skill_weights import SKILL_Weights
from nlp.skill_matcher import extract_phrase_skill
from data.skill_synonyms import SKILL_SYNONYMS
from nlp.ner_skill_extractor import extract_skills_ner
from nlp.canonical_mapper import map_to_canonical
from nlp.final_score import calculate_final_score


def score_resume(resume_text, jd_text):
    clean_resume = preprocess_text(resume_text)
    clean_jd = preprocess_text(jd_text)

    tfidf_vectors, _ = get_tfidf_vectors([clean_resume, clean_jd])
    semantic_score = compute_similarity(tfidf_vectors)

    resume_phrase_skills = extract_phrase_skill(clean_resume, SKILL_SYNONYMS)
    jd_phrase_skills = extract_phrase_skill(clean_jd, SKILL_SYNONYMS)

    resume_ner_skills = extract_skills_ner(resume_text)
    jd_ner_skills = extract_skills_ner(jd_text)

    resume_raw_skills = resume_phrase_skills.union(resume_ner_skills)
    jd_raw_skills = jd_phrase_skills.union(jd_ner_skills)

    resume_skills = map_to_canonical(resume_raw_skills)
    jd_skills = map_to_canonical(jd_raw_skills)

    matched_skills = resume_skills.intersection(jd_skills)
    missing_skills = jd_skills - resume_skills

    matched_weight, total_weight = weighted_skill_score(
        matched_skills, jd_skills, SKILL_Weights
    )

    skill_score = (matched_weight / total_weight) * 100 if total_weight else 0
    final_score = calculate_final_score(semantic_score, skill_score)

    return {
        "semantic_score": semantic_score,
        "skill_score": skill_score,
        "final_score": final_score,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills
    }


def get_decision_label(final_score):
    if final_score >= 75:
        return "STRONG MATCH"
    elif final_score >= 50:
        return "PARTIAL MATCH"
    return "WEAK MATCH"
