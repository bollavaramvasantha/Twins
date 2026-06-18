from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.routes.auth import get_current_user
from app import models, schemas
from app.services.agent_service import AgentService

router = APIRouter(prefix="/mentor", tags=["mentor"])

@router.post("/chat", response_model=schemas.ChatMessageResponse)
def chat_with_mentor(
    chat_in: schemas.ChatMessageRequest,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Engages with the coordinated multi-agent runtime.
    Retrieves the student's digital twin memory state and updates conversation variables.
    """
    student = db.query(models.Student).filter(models.Student.user_id == current_user.id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student digital twin profile not found")

    # Serialize student attributes to formulate twin state context
    skills_list = []
    for sk in student.skills:
        skills_list.append({
            "skill_name": sk.skill.name,
            "proficiency_level": float(sk.proficiency_level),
            "decay_factor": float(sk.decay_factor)
        })

    projects_list = []
    for proj in student.projects:
        projects_list.append({
            "title": proj.title,
            "complexity_score": float(proj.complexity_score)
        })

    student_profile_payload = {
        "id": str(student.id),
        "first_name": student.first_name,
        "last_name": student.last_name,
        "gpa": float(student.gpa),
        "academic_year": student.academic_year,
        "employability_score": float(student.employability_score),
        "skills": skills_list,
        "projects": projects_list
    }

    # Execute workflow in LangGraph Agent Runtime
    result = AgentService.run_agent_workflow(
        agent_type=chat_in.agent_type,
        student_profile=student_profile_payload,
        user_message=chat_in.message
    )

    return schemas.ChatMessageResponse(
        response=result["response"],
        agent_type=result["agent_type"],
        timestamp=result["timestamp"]
    )
