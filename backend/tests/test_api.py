import sys
import os
from fastapi.testclient import TestClient

# Append application path to python path lookup
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.main import app
from app.services.ml_service import MLService
from app.services.agent_service import AgentService

client = TestClient(app)

def test_health_check():
    """Verify that the health check endpoint resolves successfully."""
    response = client.get("/healthz")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_ml_service_math():
    """Test that ML service returns placement calculations within bounds."""
    skills = {"Python": 0.8, "SQL": 0.2, "React & JS": 0.5}
    pred = MLService.predict_placement_and_salary(
        gpa=8.5,
        skills=skills,
        velocity_score=3.5,
        complexity_score=0.7,
        collab_score=0.8
    )
    
    assert 0.0 <= pred["placement_probability"] <= 1.0
    assert pred["projected_salary_min"] < pred["projected_salary_max"]
    assert "SQL Prerequisite Gap" in pred["explainability"].feature_importance

def test_skill_decay_calculation():
    """Verify decay half-life equation behavior."""
    s0 = 0.90
    days = 30.0
    velocity = 1.0
    
    decayed = MLService.calculate_skill_decay(s0, days, velocity, "medium")
    # Exp(-30/30) = Exp(-1) ~= 0.3678
    # 0.90 * 0.3678 = 0.33
    assert decayed == 0.33

def test_agent_orchestrator_router():
    """Verify that agent service routes queries correctly depending on keywords."""
    profile = {
        "first_name": "Arjun",
        "gpa": 8.9,
        "skills": [{"skill_name": "Python"}]
    }
    
    # Test career route
    result_career = AgentService.run_agent_workflow("orchestrator", profile, "What is my projected career salary?")
    assert result_career["agent_type"] == "career"
    assert "Career Agent" in result_career["response"]

    # Test resume route
    result_resume = AgentService.run_agent_workflow("orchestrator", profile, "Can you review my resume and CV?")
    assert result_resume["agent_type"] == "resume"
    assert "Resume Agent" in result_resume["response"]
