import logging
from typing import List, Dict, Any
from neo4j import Session

logger = logging.getLogger("app.services.neo4j")

class Neo4jService:
    @staticmethod
    def initialize_db(session: Session):
        """Seed initial skill nodes and prerequisite relationships in Neo4j."""
        logger.info("Initializing Neo4j skill graph taxonomy...")
        
        # 1. Create unique constraints if they do not exist
        session.run("CREATE CONSTRAINT skill_name_idx IF NOT EXISTS FOR (s:Skill) REQUIRE s.name IS UNIQUE")
        session.run("CREATE CONSTRAINT student_id_idx IF NOT EXISTS FOR (st:Student) REQUIRE st.id IS UNIQUE")
        session.run("CREATE CONSTRAINT job_title_idx IF NOT EXISTS FOR (j:Job) REQUIRE j.title IS UNIQUE")

        # 2. Seed Skills
        skills = [
            {"name": "Python", "desc": "Logic syntax, foundations"},
            {"name": "Pandas", "desc": "Data analytical frames"},
            {"name": "NumPy", "desc": "Numerical calculations"},
            {"name": "SQL", "desc": "Databases and queries"},
            {"name": "Machine Learning", "desc": "Supervised model classifications"},
            {"name": "Power BI", "desc": "BI reporting boards"},
            {"name": "Deep Learning", "desc": "Artificial Neural Networks"},
            {"name": "MLOps", "desc": "Production deployments and model lifecycles"}
        ]
        
        for sk in skills:
            session.run(
                "MERGE (s:Skill {name: $name}) ON CREATE SET s.description = $desc",
                name=sk["name"], desc=sk["desc"]
            )

        # 3. Seed Jobs
        jobs = [
            {"title": "Generative AI Engineer", "reqs": ["Deep Learning", "MLOps", "Python"]},
            {"title": "Data Scientist", "reqs": ["Machine Learning", "Python", "SQL"]},
            {"title": "Backend Developer", "reqs": ["Python", "SQL"]}
        ]
        for j in jobs:
            session.run("MERGE (job:Job {title: $title})", title=j["title"])
            for req in j["reqs"]:
                session.run(
                    """
                    MATCH (job:Job {title: $title})
                    MATCH (sk:Skill {name: $req})
                    MERGE (job)-[:REQUIRES]->(sk)
                    """,
                    title=j["title"], req=req
                )

        # 4. Seed Prerequisite relationships
        prereqs = [
            ("Python", "Pandas"),
            ("Python", "NumPy"),
            ("Python", "SQL"),
            ("NumPy", "Machine Learning"),
            ("Pandas", "Machine Learning"),
            ("SQL", "Power BI"),
            ("Machine Learning", "Deep Learning"),
            ("SQL", "Deep Learning"),
            ("Deep Learning", "MLOps")
        ]
        
        for p_parent, p_child in prereqs:
            session.run(
                """
                MATCH (p:Skill {name: $parent})
                MATCH (c:Skill {name: $child})
                MERGE (p)-[:PREREQUISITE_OF]->(c)
                """,
                parent=p_parent, child=p_child
            )
        logger.info("Skill graph taxonomy seeded successfully.")

    @staticmethod
    def get_skill_gaps(session: Session, student_id: str, target_job_title: str) -> List[Dict[str, Any]]:
        """
        Calculates missing prerequisites up to 3 levels deep for a target job.
        Implements Cypher Query 1.
        """
        query = """
        MATCH (s:Student {id: $student_id})
        MATCH (j:Job {title: $job_title})-[:REQUIRES]->(reqSkill:Skill)
        WHERE NOT (s)-[:HAS_SKILL]->(reqSkill)
        OPTIONAL MATCH prereqPath = (prereq:Skill)-[:PREREQUISITE_OF*1..3]->(reqSkill)
        WHERE NOT (s)-[:HAS_SKILL]->(prereq)
        RETURN reqSkill.name AS TargetSkill, collect(distinct prereq.name) AS MissingPrerequisites
        """
        result = session.run(query, student_id=student_id, job_title=target_job_title)
        return [{"target_skill": record["TargetSkill"], "missing_prereqs": record["MissingPrerequisites"]} for record in result]

    @staticmethod
    def get_decay_recommendations(session: Session, student_id: str) -> List[Dict[str, Any]]:
        """
        Finds skills that have decayed below 0.50 and pulls suggested next steps.
        Implements Cypher Query 2.
        """
        query = """
        MATCH (s:Student {id: $student_id})-[has:HAS_SKILL]->(sk:Skill)
        WHERE has.proficiency_level < 0.50
        OPTIONAL MATCH (c:Course)-[:TEACHES]->(sk)
        RETURN sk.name AS DecayedSkill, has.proficiency_level AS CurrentLevel, collect(distinct c.title) AS SuggestedCourses
        ORDER BY has.proficiency_level ASC
        """
        result = session.run(query, student_id=student_id)
        return [{
            "decayed_skill": record["DecayedSkill"],
            "current_level": float(record["CurrentLevel"]),
            "suggested_courses": record["SuggestedCourses"] or ["System Advanced Path"]
        } for record in result]

    @staticmethod
    def upsert_student_node(session: Session, student_id: str, first_name: str, last_name: str):
        """Ensure a Student node exists in Neo4j."""
        query = """
        MERGE (s:Student {id: $student_id})
        SET s.name = $name
        """
        session.run(query, student_id=student_id, name=f"{first_name} {last_name}")

    @staticmethod
    def upsert_student_skill(session: Session, student_id: str, skill_name: str, proficiency: float):
        """Sync a student's skill state vector into Neo4j."""
        query = """
        MATCH (s:Student {id: $student_id})
        MATCH (sk:Skill {name: $skill_name})
        MERGE (s)-[r:HAS_SKILL]->(sk)
        SET r.proficiency_level = $proficiency
        """
        session.run(query, student_id=student_id, skill_name=skill_name, proficiency=proficiency)
