from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID
from app.database import get_db, get_neo4j_session
from app.routes.auth import get_current_user
from app import models, schemas
from app.services.ml_service import MLService
from app.services.neo4j_service import Neo4jService

router = APIRouter(prefix="/career", tags=["career"])

@router.get("/predictions/{student_id}", response_model=schemas.CareerPredictionResponse)
def get_career_predictions(
    student_id: UUID, 
    current_user: models.User = Depends(get_current_user), 
    db: Session = Depends(get_db)
):
    """
    Run pipeline inference over a student's sub-twins.
    Generates placement probability, starting salary range, and SHAP explainability.
    """
    student = db.query(models.Student).filter(models.Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student profile not found")

    # Load parameters from DB to formulate input vector
    gpa = float(student.gpa)
    
    # Skills mapping
    skills = {}
    for sk in student.skills:
        skills[sk.skill.name] = float(sk.proficiency_level)
    
    # Behavioral statistics from activities (averaging scores)
    velocity_sum = 0.0
    velocity_count = 0
    for act in student.learning_activities:
        velocity_sum += float(act.velocity_score)
        velocity_count += 1
    avg_velocity = (velocity_sum / velocity_count) if velocity_count > 0 else 3.0

    # Project complexity statistics
    complexity_sum = 0.0
    complexity_count = 0
    for proj in student.projects:
        complexity_sum += float(proj.complexity_score)
        complexity_count += 1
    avg_complexity = (complexity_sum / complexity_count) if complexity_count > 0 else 0.50

    # Social metrics
    collab_score = 0.65 # Default baseline

    # Invoke ML Prediction Service
    prediction = MLService.predict_placement_and_salary(
        gpa=gpa,
        skills=skills,
        velocity_score=avg_velocity,
        complexity_score=avg_complexity,
        collab_score=collab_score
    )

    # Save to history for drift tracking
    db_outcome = models.CareerOutcome(
        student_id=student.id,
        target_role="Software Engineer",
        placement_probability=prediction["placement_probability"],
        projected_salary_min=prediction["projected_salary_min"],
        projected_salary_max=prediction["projected_salary_max"],
        explainability_payload={
            "confidence_score": prediction["explainability"].confidence_score,
            "feature_importance": prediction["explainability"].feature_importance,
            "reasoning_summary": prediction["explainability"].reasoning_summary
        }
    )
    db.add(db_outcome)
    db.commit()

    return schemas.CareerPredictionResponse(
        student_id=student.id,
        target_role="Software Engineer",
        placement_probability=prediction["placement_probability"],
        projected_salary_min=prediction["projected_salary_min"],
        projected_salary_max=prediction["projected_salary_max"],
        explainability=prediction["explainability"],
        created_at=db_outcome.created_at or models.func.now()
    )

@router.get("/gaps/{student_id}", status_code=200)
def check_skill_gaps(
    student_id: UUID, 
    target_job: str = "Data Scientist",
    current_user: models.User = Depends(get_current_user), 
    neo4j_session = Depends(get_neo4j_session)
):
    """Queries Neo4j skill graph to detect missing dependencies for a target job."""
    try:
        gaps = Neo4jService.get_skill_gaps(neo4j_session, str(student_id), target_job)
        return {"student_id": student_id, "target_job": target_job, "gaps": gaps}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Neo4j Query Failure: {str(e)}")

@router.get("/decay/{student_id}", status_code=200)
def check_skill_decay(
    student_id: UUID,
    current_user: models.User = Depends(get_current_user),
    neo4j_session = Depends(get_neo4j_session)
):
    """Pulls decayed skills from Neo4j along with recourse course paths."""
    try:
        decay_metrics = Neo4jService.get_decay_recommendations(neo4j_session, str(student_id))
        return {"student_id": student_id, "decayed_skills": decay_metrics}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Neo4j Query Failure: {str(e)}")
