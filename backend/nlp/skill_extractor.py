def extract_skills(text: str, skill_list: list)->set:
    text=text.lower()
    found_skills=set()  

    for skill in skill_list:
        if skill.lower() in text:
            found_skills.add(skill.lower())
    
    return found_skills