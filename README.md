# Student Digital Twin Intelligence Platform

The Student Digital Twin is a virtual representation of a student. Think of it as a smart digital clone that tracks your grades, coding skills, study habits, and projects. It analyzes this data to act as a personal career mentor, helping you understand what skills you lack, what jobs suit you best, what salary you can expect, and how to improve your employment chances.

---

## How it Works (Explained Simply)

Imagine a virtual version of yourself that lives on a computer dashboard. This digital twin is made up of six interconnected parts:

1. **Academic Twin**: Tracks your school marks, GPA, and completed courses.
2. **Skill Twin**: Measures your coding proficiencies (like Python or SQL) and flags if a skill is starting to decay due to lack of practice.
3. **Behavioral Twin**: Monitors your learning habits, such as your daily study streaks, consistency, and how fast you complete modules.
4. **Career Twin**: Analyzes your readiness for the job market and calculates your placement probability and salary brackets.
5. **Project Twin**: Connects to your GitHub account to inspect the quality and complexity of your software projects.
6. **Social Twin**: Evaluates your team collaboration, networking activity, and peer reviews.

### Advanced AI Features

* **Reasoning Engine**: Explains why your metrics are at their current levels and offers actionable advice on how to improve them.
* **Future Self Simulator**: Lets you run what-if scenarios. For example, you can simulate how learning Generative AI or Cloud Architecture will affect your career path, starting salary, and placement timeline over the next 5 years.
* **Skill Graph**: A map showing how technical skills are related. If you want to learn Deep Learning, the graph automatically warns you if you are missing prerequisites like Python or SQL.
* **AI Mentor Chat**: A chat interface that connects you with specialized AI agents (Career Advisor, Resume Reviewer, and Interview Coach) that access your digital twin memory to give tailored feedback.

---

## Directory Structure

```
.
├── backend/            # FastAPI Python Application (APIs, Database logic, AI Agents)
│   ├── app/            # Core backend logic (routes, models, schemas, services)
│   └── tests/          # Pytest unit testing suite
│
├── frontend/           # Next.js React TypeScript Application (Web Dashboard UI)
│   └── src/            # Layout and page views
│
├── ml/                 # Machine Learning training pipelines
│   ├── train_placement.py # XGBoost classification training
│   └── train_salary.py    # LightGBM regression model
│
└── infrastructure/     # Deployment configurations
    ├── Dockerfile.backend
    ├── Dockerfile.frontend
    ├── docker-compose.yml
    └── k8s-deployment.yaml
```

---

## Local Development Setup

Follow these steps to run the application on your computer.

### Prerequisites
* Docker and Docker Compose installed
* Python 3.10+ (to run backend locally)
* Node.js 18+ (to run frontend locally)

### Step 1: Start Database Services
Navigate to the infrastructure directory and start Postgres, Neo4j, and Redis:
```bash
cd infrastructure
docker compose up -d db neo4j redis
```

### Step 2: Set up the Python Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   ```
3. Install the required Python packages:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI uvicorn server:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```
   * Open http://localhost:8000/docs in your browser to inspect the API.

### Step 3: Set up the Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the node packages:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   * Open http://localhost:3000 in your browser to view the dashboard.

### Step 4: Run Machine Learning Training Pipelines
To train the predictive placement and salary models:
1. Navigate to the root directory and ensure the virtual environment is active.
2. Run the training scripts:
   ```bash
   python ml/train_placement.py
   python ml/train_salary.py
   ```

---

## Running Unit Tests
Validate backend routing, ML logic, and agent state flows by running the pytest suite:
```bash
cd backend
pytest tests/
```

---

## Production Deployment (Kubernetes)
To deploy the platform services on AWS EKS:
1. Build and push ECR docker images using the configurations inside the infrastructure Dockerfiles.
2. Update image parameters inside infrastructure/k8s-deployment.yaml.
3. Apply the manifests:
   ```bash
   kubectl apply -f infrastructure/k8s-deployment.yaml
   ```
