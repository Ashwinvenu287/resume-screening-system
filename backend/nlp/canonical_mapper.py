from data.canonical_skill_map import CANONICAL_SKILL_MAP

def map_to_canonical(skills: set) -> set:
    canonical_skills = set()

    for skill in skills:
        skill = skill.lower().strip()

        if skill in CANONICAL_SKILL_MAP:
            canonical_skills.add(CANONICAL_SKILL_MAP[skill])
        else:
            canonical_skills.add(skill)
    return canonical_skills
