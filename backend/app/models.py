import uuid
from sqlalchemy import Column, String, Integer, Numeric, ForeignKey, DateTime, Date, CheckConstraint
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String(255), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    role = Column(
        String(50), 
        CheckConstraint("role IN ('student', 'university_admin', 'recruiter', 'system_admin')"), 
        nullable=False
    )
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    student_profile = relationship("Student", back_populates="user", uselist=False, cascade="all, delete-orphan")

class Student(Base):
    __tablename__ = "students"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, unique=True)
    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)
    gpa = Column(Numeric(3, 2), default=0.00)
    academic_year = Column(Integer, nullable=False)
    cognitive_index = Column(Numeric(5, 2), default=0.00)
    employability_score = Column(Numeric(5, 2), default=0.00, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    user = relationship("User", back_populates="student_profile")
    skills = relationship("StudentSkill", back_populates="student", cascade="all, delete-orphan")
    projects = relationship("Project", back_populates="student", cascade="all, delete-orphan")
    certifications = relationship("Certification", back_populates="student", cascade="all, delete-orphan")
    learning_activities = relationship("LearningActivity", back_populates="student", cascade="all, delete-orphan")
    career_outcomes = relationship("CareerOutcome", back_populates="student", cascade="all, delete-orphan")
    ai_memories = relationship("AIMemory", back_populates="student", cascade="all, delete-orphan")

class Skill(Base):
    __tablename__ = "skills"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(150), unique=True, nullable=False)
    category = Column(String(100), nullable=False, index=True)
    description = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    students = relationship("StudentSkill", back_populates="skill")

class StudentSkill(Base):
    __tablename__ = "student_skills"

    student_id = Column(UUID(as_uuid=True), ForeignKey("students.id", ondelete="CASCADE"), primary_key=True)
    skill_id = Column(UUID(as_uuid=True), ForeignKey("skills.id", ondelete="CASCADE"), primary_key=True)
    proficiency_level = Column(Numeric(3, 2), default=0.00)
    decay_factor = Column(Numeric(3, 2), default=1.00)
    last_practiced_at = Column(DateTime(timezone=True), server_default=func.now())

    student = relationship("Student", back_populates="skills")
    skill = relationship("Skill", back_populates="students")

class Project(Base):
    __tablename__ = "projects"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id = Column(UUID(as_uuid=True), ForeignKey("students.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    description = Column(String, nullable=False)
    github_url = Column(String(512))
    complexity_score = Column(Numeric(3, 2), default=0.00)
    innovation_score = Column(Numeric(3, 2), default=0.00)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    student = relationship("Student", back_populates="projects")

class Certification(Base):
    __tablename__ = "certifications"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id = Column(UUID(as_uuid=True), ForeignKey("students.id", ondelete="CASCADE"), nullable=False)
    name = Column(String(255), nullable=False)
    issuing_authority = Column(String(255), nullable=False)
    issued_date = Column(Date, nullable=False)
    expiration_date = Column(Date)
    verification_url = Column(String(512))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    student = relationship("Student", back_populates="certifications")

class LearningActivity(Base):
    __tablename__ = "learning_activities"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id = Column(UUID(as_uuid=True), ForeignKey("students.id", ondelete="CASCADE"), nullable=False, index=True)
    activity_type = Column(String(100), nullable=False)
    duration_minutes = Column(Integer, nullable=False)
    velocity_score = Column(Numeric(3, 2), default=0.00)
    timestamp = Column(DateTime(timezone=True), server_default=func.now(), index=True)

    student = relationship("Student", back_populates="learning_activities")

class CareerOutcome(Base):
    __tablename__ = "career_outcomes"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id = Column(UUID(as_uuid=True), ForeignKey("students.id", ondelete="CASCADE"), nullable=False, index=True)
    target_role = Column(String(150), nullable=False)
    placement_probability = Column(Numeric(3, 2), nullable=False)
    projected_salary_min = Column(Integer, nullable=False)
    projected_salary_max = Column(Integer, nullable=False)
    explainability_payload = Column(JSONB, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), index=True)

    student = relationship("Student", back_populates="career_outcomes")

class AIMemory(Base):
    __tablename__ = "ai_memories"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id = Column(UUID(as_uuid=True), ForeignKey("students.id", ondelete="CASCADE"), nullable=False, index=True)
    memory_type = Column(String(100), nullable=False)
    vector_id = Column(String(255), nullable=False)
    summary = Column(String, nullable=False)
    metadata_json = Column(JSONB)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    student = relationship("Student", back_populates="ai_memories")
