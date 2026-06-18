import math
import logging
from typing import Dict, Any
from app.schemas import ExplainabilityPayload

logger = logging.getLogger("app.services.ml")

class MLService:
    @staticmethod
    def calculate_skill_decay(s0: float, days_elapsed: float, velocity_index: float, skill_complexity: str = "medium") -> float:
        """
        Calculates skill decay using Ebbinghaus forgetting curve.
        S(t) = S0 * e^(-t / H(v))
        H(v) is half-life dynamically modulated by consistency velocity index.
        """
        complexity_modifiers = {
            "easy": 45.0,     # Basic syntax retention lasts longer without practice
            "medium": 30.0,   # Standard complexity
            "hard": 15.0      # Complex algorithms atrophy faster
        }
        
        base_half_life = complexity_modifiers.get(skill_complexity.lower(), 30.0)
        
        # Velocity index (consistency metric between 0.1 and 1.5) modulates half-life
        modulated_half_life = base_half_life * max(0.2, velocity_index)
        
        decay_factor = math.exp(-days_elapsed / modulated_half_life)
        decayed_score = s0 * decay_factor
        
        return max(0.0, min(1.0, round(decayed_score, 2)))

    @staticmethod
    def predict_placement_and_salary(
        gpa: float,
        skills: Dict[str, float],
        velocity_score: float,
        complexity_score: float,
        collab_score: float
    ) -> Dict[str, Any]:
        """
        Calculates placement probability, projected salary range, and SHAP contributors
        by evaluating the student's sub-twin states.
        """
        # Base parameters
        base_placement = 0.40
        base_salary = 50000

        # Feature Weights for scoring
        gpa_weight = (gpa / 10.0) * 0.15
        
        # Skill weights
        python_lvl = skills.get("Python", 0.0)
        sql_lvl = skills.get("SQL", 0.0)
        react_lvl = skills.get("React & JS", 0.0)
        ml_lvl = skills.get("Machine Learning", 0.0)
        dl_lvl = skills.get("Deep Learning", 0.0)

        skills_score = (python_lvl * 0.12) + (sql_lvl * 0.10) + (react_lvl * 0.08) + (ml_lvl * 0.12) + (dl_lvl * 0.14)
        
        # Behavioral and Project weights
        velocity_contrib = (velocity_score / 5.0) * 0.08
        complexity_contrib = complexity_score * 0.10
        collab_contrib = collab_score * 0.07

        # Calculation
        placement_prob = base_placement + gpa_weight + skills_score + velocity_contrib + complexity_contrib + collab_contrib
        placement_prob = max(0.10, min(0.99, round(placement_prob, 2)))

        # Salary Regression calculations
        salary_mod = 1.0 + (gpa_weight * 0.5) + (skills_score * 1.5) + (complexity_contrib * 1.0)
        projected_median = int(base_salary * salary_mod)
        salary_min = int(projected_median * 0.90)
        salary_max = int(projected_median * 1.10)

        # Dynamic SHAP Explainability feature calculations
        shap_pos = {}
        shap_neg = {}

        # Evaluate positive contributions
        if python_lvl > 0.6: shap_pos["Python Mastered"] = round(python_lvl * 0.12, 2)
        if sql_lvl > 0.6: shap_pos["Database Proficiency"] = round(sql_lvl * 0.10, 2)
        if ml_lvl > 0.5: shap_pos["ML Frameworks Upgraded"] = round(ml_lvl * 0.12, 2)
        if gpa > 8.0: shap_pos[f"Academic GPA ({gpa})"] = round((gpa/10.0)*0.15, 2)
        if complexity_score > 0.7: shap_pos["GitHub Project Complexity"] = round(complexity_score * 0.10, 2)

        # Evaluate negative contributions
        if sql_lvl <= 0.4: shap_neg["SQL Prerequisite Gap"] = -0.22
        if ml_lvl <= 0.3: shap_neg["No Modern ML Frameworks"] = -0.12
        if complexity_score <= 0.4: shap_neg["Low GitHub Project Depth"] = -0.08

        # Fallbacks to ensure payload is structured
        if not shap_pos:
            shap_pos["Foundational Skills"] = 0.05
        if not shap_neg:
            shap_neg["Unstructured Domain Experience"] = -0.05

        # Format explainability envelope
        explainability = ExplainabilityPayload(
            confidence_score=round(0.85 + (collab_score * 0.10), 2),
            feature_importance={**shap_pos, **shap_neg},
            reasoning_summary=(
                f"Student's placement readiness is calculated at {int(placement_prob*100)}% "
                f"primarily driven by {'GPA and Python capabilities' if python_lvl > 0.6 else 'general academic alignment'}. "
                f"The highest negative suppressor is {'SQL database gaps' if sql_lvl <= 0.4 else 'overall skill weight gaps'}."
            )
        )

        return {
            "placement_probability": placement_prob,
            "projected_salary_min": salary_min,
            "projected_salary_max": salary_max,
            "explainability": explainability
        }
