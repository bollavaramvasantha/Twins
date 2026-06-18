from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from uuid import UUID
from app.database import get_db, get_neo4j_session
from app.routes.auth import get_current_user
from app import models, schemas
from app.services.neo4j_service import Neo4jService

router = APIRouter(prefix="/twins", tags=["twins"])

@router.get("/me", response_model=schemas.StudentResponse)
def get_my_twin(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Retrieve active student digital twin profile state."""
    student = db.query(models.Student).filter(models.Student.user_id == current_user.id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")
    return student

@router.get("/{student_id}", response_model=schemas.StudentResponse)
def get_student_twin(student_id: UUID, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Retrieve specific student digital twin profile (accessible by admins/recruiters)."""
    if current_user.role not in ["university_admin", "recruiter", "system_admin"]:
        raise HTTPException(status_code=403, detail="Not authorized to access profile")
    
    student = db.query(models.Student).filter(models.Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")
    return student

@router.post("/me/skills", status_code=status.HTTP_200_OK)
def update_my_skill(
    skill_name: str, 
    proficiency: float,
    current_user: models.User = Depends(get_current_user), 
    db: Session = Depends(get_db),
    neo4j_session = Depends(get_neo4j_session)
):
    """Upsert skill proficiency in SQL DB and sync with Neo4j Graph."""
    student = db.query(models.Student).filter(models.Student.user_id == current_user.id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")
    
    # Check if Skill definition exists in relational DB, else create it
    db_skill = db.query(models.Skill).filter(models.Skill.name == skill_name).first()
    if not db_skill:
        db_skill = models.Skill(name=skill_name, category="Programming", description="Dynamic added skill")
        db.add(db_skill)
        db.commit()
        db.refresh(db_skill)

    # Upsert StudentSkill record
    student_skill = db.query(models.StudentSkill).filter(
        models.StudentSkill.student_id == student.id,
        models.StudentSkill.skill_id == db_skill.id
    ).first()

    if student_skill:
        student_skill.proficiency_level = proficiency
        student_skill.last_practiced_at = models.func.now()
    else:
        student_skill = models.StudentSkill(
            student_id=student.id,
            skill_id=db_skill.id,
            proficiency_level=proficiency
        )
        db.add(student_skill)
    
    db.commit()

    # Sync with Neo4j Graph
    try:
        Neo4jService.upsert_student_node(neo4j_session, str(student.id), student.first_name, student.last_name)
        Neo4jService.upsert_student_skill(neo4j_session, str(student.id), skill_name, proficiency)
    except Exception as e:
        # Log error but don't fail transaction
        print(f"Neo4j sync failed: {str(e)}")

    return {"status": "success", "skill": skill_name, "proficiency": proficiency}

@router.post("/me/projects", response_model=schemas.ProjectResponse)
def add_project(
    project_in: schemas.ProjectCreate,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Add a new GitHub project mapping complexity metrics."""
    student = db.query(models.Student).filter(models.Student.user_id == current_user.id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")
    
    project = models.Project(
        student_id=student.id,
        title=project_in.title,
        description=project_in.description,
        github_url=project_in.github_url,
        complexity_score=project_in.complexity_score,
        innovation_score=project_in.innovation_score
    )
    db.add(project)
    db.commit()
    db.refresh(project)
    return project
