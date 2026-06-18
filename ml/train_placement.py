import os
import pickle
import numpy as np
import pandas as pd
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, f1_score
import shap

def generate_synthetic_data(num_samples=1000):
    """Generates synthetic student data vectors for training."""
    np.random.seed(42)
    
    gpa = np.random.uniform(6.0, 10.0, num_samples)
    python_proficiency = np.random.uniform(0.1, 1.0, num_samples)
    sql_proficiency = np.random.uniform(0.1, 1.0, num_samples)
    react_proficiency = np.random.uniform(0.1, 1.0, num_samples)
    ml_proficiency = np.random.uniform(0.1, 1.0, num_samples)
    learning_velocity = np.random.uniform(1.0, 5.0, num_samples)
    project_complexity = np.random.uniform(0.1, 1.0, num_samples)
    collab_density = np.random.uniform(0.1, 1.0, num_samples)
    
    df = pd.DataFrame({
        "gpa": gpa,
        "python": python_proficiency,
        "sql": sql_proficiency,
        "react": react_proficiency,
        "ml": ml_proficiency,
        "velocity": learning_velocity,
        "complexity": project_complexity,
        "collab": collab_density
    })
    
    # Target function (placed: 1 or 0)
    # Weights define logical parameters
    scores = (
        (df["gpa"] / 10.0) * 0.20 + 
        df["python"] * 0.15 + 
        df["sql"] * 0.12 + 
        df["ml"] * 0.15 + 
        df["velocity"] * 0.10 + 
        df["complexity"] * 0.18 + 
        df["collab"] * 0.10
    )
    
    # Threshold binary outcomes
    df["placed"] = (scores > 0.50).astype(int)
    
    return df

def train_model():
    print("Initializing placement training pipeline...")
    df = generate_synthetic_data(1000)
    
    X = df.drop("placed", axis=1)
    y = df["placed"]
    
    # Train / Test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Fit standard scaler
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Train XGBoost Classifier
    model = xgb.XGBClassifier(
        n_estimators=100,
        max_depth=5,
        learning_rate=0.05,
        random_state=42
    )
    model.fit(X_train_scaled, y_train)
    
    # Evaluate performance
    y_pred = model.predict(X_test_scaled)
    acc = accuracy_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    print(f"XGBoost Placement Model trained. Test Accuracy: {acc:.4f}, F1-Score: {f1:.4f}")
    
    # Ensure export directory exists
    model_dir = "models"
    os.makedirs(model_dir, exist_ok=True)
    
    # Save model binary and scaler
    with open(os.path.join(model_dir, "xgb_placement.pkl"), "wb") as f:
        pickle.dump(model, f)
    with open(os.path.join(model_dir, "scaler_placement.pkl"), "wb") as f:
        pickle.dump(scaler, f)
        
    print("Model binaries saved successfully to models/ directory.")

    # Calculate SHAP Explainer vectors
    explainer = shap.TreeExplainer(model)
    shap_values = explainer(X_test_scaled)
    print(f"SHAP Explainer seeded. Base value: {explainer.expected_value}")

if __name__ == "__main__":
    train_model()
