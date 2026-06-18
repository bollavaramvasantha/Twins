from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Dict, Any
from uuid import UUID
from datetime import datetime, date

# --- AUTH SCHEMAS ---
class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8)
    role: str = Field("student", pattern="^(student|university_admin|recruiter|system_admin)$")

class UserResponse(BaseModel):
    id: UUID
    email: EmailStr
    role: str
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
    role: Optional[str] = None

# --- SKILL SCHEMAS ---
class SkillBase(BaseModel):
    name: str
    category: str
    description: Optional[str] = None

class SkillCreate(SkillBase):
    pass

class SkillResponse(SkillBase):
    id: UUID
    created_at: datetime

    class Config:
        from_attributes = True

class StudentSkillResponse(BaseModel):
    skill: SkillResponse
    proficiency_level: float
    decay_factor: float
    last_practiced_at: datetime

    class Config:
        from_attributes = True

# --- PROJECT SCHEMAS ---
class ProjectCreate(BaseModel):
    title: str
    description: str
    github_url: Optional[str] = None
    complexity_score: float = 0.0
    innovation_score: float = 0.0

class ProjectResponse(ProjectCreate):
    id: UUID
    created_at: datetime

    class Config:
        from_attributes = True

# --- DIGITAL TWIN SCHEMAS ---
class StudentCreate(BaseModel):
    first_name: str
    last_name: str
    gpa: float = Field(0.00, ge=0.0, le=10.0)
    academic_year: int = Field(1, ge=1, le=5)

class StudentResponse(BaseModel):
    id: UUID
    first_name: str
    last_name: str
    gpa: float
    academic_year: int
    cognitive_index: float
    employability_score: float
    created_at: datetime
    skills: List[StudentSkillResponse] = []
    projects: List[ProjectResponse] = []

    class Config:
        from_attributes = True

# --- CAREER SCHEMAS ---
class ExplainabilityPayload(BaseModel):
    confidence_score: float
    feature_importance: Dict[str, float]
    reasoning_summary: str

class CareerPredictionResponse(BaseModel):
    student_id: UUID
    target_role: str
    placement_probability: float
    projected_salary_min: int
    projected_salary_max: int
    explainability: ExplainabilityPayload
    created_at: datetime

    class Config:
        from_attributes = True

# --- MENTOR CHAT SCHEMAS ---
class ChatMessageRequest(BaseModel):
    message: str
    agent_type: str = Field("orchestrator", pattern="^(orchestrator|career|resume|interview|skill)$")

class ChatMessageResponse(BaseModel):
    response: str
    agent_type: str
    timestamp: datetime
