import os
import pickle
import numpy as np
import pandas as pd
import lightgbm as lgb
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import mean_absolute_error, r2_score

def generate_synthetic_data(num_samples=1000):
    """Generates synthetic student data vectors for training salary models."""
    np.random.seed(42)
    
    gpa = np.random.uniform(6.0, 10.0, num_samples)
    python_proficiency = np.random.uniform(0.1, 1.0, num_samples)
    sql_proficiency = np.random.uniform(0.1, 1.0, num_samples)
    react_proficiency = np.random.uniform(0.1, 1.0, num_samples)
    ml_proficiency = np.random.uniform(0.1, 1.0, num_samples)
    learning_velocity = np.random.uniform(1.0, 5.0, num_samples)
    project_complexity = np.random.uniform(0.1, 1.0, num_samples)
    
    df = pd.DataFrame({
        "gpa": gpa,
        "python": python_proficiency,
        "sql": sql_proficiency,
        "react": react_proficiency,
        "ml": ml_proficiency,
        "velocity": learning_velocity,
        "complexity": project_complexity
    })
    
    # Target value: Starting salary
    base_salary = 48000
    salary = (
        base_salary +
        (df["gpa"] * 3000) +
        (df["python"] * 12000) +
        (df["sql"] * 8000) +
        (df["ml"] * 15000) +
        (df["complexity"] * 14000) +
        np.random.normal(0, 3000, num_samples) # Add target noise
    )
    df["salary"] = salary.astype(int)
    
    return df

def train_model():
    print("Initializing salary regression pipeline...")
    df = generate_synthetic_data(1000)
    
    X = df.drop("salary", axis=1)
    y = df["salary"]
    
    # Train / Test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Train LightGBM Regressor
    model = lgb.LGBMRegressor(
        n_estimators=100,
        max_depth=4,
        learning_rate=0.05,
        random_state=42
    )
    model.fit(X_train_scaled, y_train)
    
    # Evaluate performance
    y_pred = model.predict(X_test_scaled)
    mae = mean_absolute_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    print(f"LightGBM Salary Model trained. Mean Absolute Error: ${mae:.2f}, R2-Score: {r2:.4f}")
    
    # Ensure export directory exists
    model_dir = "models"
    os.makedirs(model_dir, exist_ok=True)
    
    # Save model binary and scaler
    with open(os.path.join(model_dir, "lgb_salary.pkl"), "wb") as f:
        pickle.dump(model, f)
    with open(os.path.join(model_dir, "scaler_salary.pkl"), "wb") as f:
        pickle.dump(scaler, f)
        
    print("Salary regression binaries exported to models/ directory.")

if __name__ == "__main__":
    train_model()
