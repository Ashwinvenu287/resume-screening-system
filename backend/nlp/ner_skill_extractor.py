import spacy
nlp=spacy.load("en_core_web_sm")

TECH_ENTITY_LABELS= {
    "ORG",
    "PRODUCT",
    "WORK_OF_ART"
}

ALLOWED_SHORT_SKILLS = {"ai", "ml", "nlp"}

def extract_skills_ner(text:str)->set:
    doc=nlp(text)
    found_skills=set()

    for ent in doc.ents:
        if ent.label_ in TECH_ENTITY_LABELS:
            skill = ent.text.lower().strip()
            
            if len(skill) > 2 or skill in ALLOWED_SHORT_SKILLS:
                found_skills.add(skill)

    return found_skills