import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import engine, Base, get_neo4j_session
from app.routes import auth, twin, career, mentor
from app.services.neo4j_service import Neo4jService

# Setup logger configuration
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("app.main")

# Initialize relational database schemas
try:
    logger.info("Initializing relational databases...")
    Base.metadata.create_all(bind=engine)
    logger.info("Relational database schemas established.")
except Exception as e:
    logger.error(f"Relational database creation failed: {str(e)}")

# Create FastAPI application instance
app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# CORS configurations
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Application startup hook events
@app.on_event("startup")
def startup_event():
    logger.info("API services launching. Initializing Neo4j dependencies...")
    try:
        # Seed graph database structures
        db_generator = get_neo4j_session()
        session = next(db_generator)
        Neo4jService.initialize_db(session)
        logger.info("Graph databases initialized successfully.")
    except Exception as e:
        logger.error(f"Failed to bootstrap graph database: {str(e)}")

# Mount Routers
app.include_router(auth.router, prefix=settings.API_V1_STR)
app.include_router(twin.router, prefix=settings.API_V1_STR)
app.include_router(career.router, prefix=settings.API_V1_STR)
app.include_router(mentor.router, prefix=settings.API_V1_STR)

@app.get("/healthz", status_code=200, tags=["system"])
def health_check():
    """Verify application liveness."""
    return {"status": "healthy", "service": settings.PROJECT_NAME}
