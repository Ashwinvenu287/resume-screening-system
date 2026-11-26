import spacy
from spacy.matcher  import PhraseMatcher

nlp= spacy.load("en_core_web_sm")

def extract_phrase_skill(text:str ,skill_synonyms: dict)->set:
    doc=nlp(text.lower() )
    matcher = PhraseMatcher(nlp.vocab, attr="LOWER")

    for skill, phrases in skill_synonyms.items():
        patterns = [nlp.make_doc(p) for p in phrases]
        matcher.add(skill, patterns)
        
    matches = matcher(doc)

    found_skills = set()
    for match_id, start, end in matches:
        skill_name = nlp.vocab.strings[match_id]
        found_skills.add(skill_name)

    return found_skills