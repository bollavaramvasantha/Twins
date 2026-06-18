import logging
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from neo4j import GraphDatabase
import redis
from app.config import settings

logger = logging.getLogger("app.database")

# 1. PostgreSQL Configuration
engine = create_engine(
    settings.sqlalchemy_database_uri,
    pool_pre_ping=True,
    pool_size=20,
    max_overflow=10
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    """PostgreSQL database session generator dependency."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# 2. Neo4j Configuration
_neo4j_driver = None

def get_neo4j_driver():
    """Singleton-style Neo4j driver initialization."""
    global _neo4j_driver
    if _neo4j_driver is None:
        try:
            _neo4j_driver = GraphDatabase.driver(
                settings.NEO4J_URI,
                auth=(settings.NEO4J_USER, settings.NEO4J_PASSWORD)
            )
            logger.info("Connected successfully to Neo4j database")
        except Exception as e:
            logger.error(f"Failed to connect to Neo4j: {str(e)}")
            raise e
    return _neo4j_driver

def get_neo4j_session():
    """Neo4j session lifecycle wrapper."""
    driver = get_neo4j_driver()
    session = driver.session()
    try:
        yield session
    finally:
        session.close()

# 3. Redis Configuration
_redis_pool = None

def get_redis_client():
    """Singleton Redis connection client."""
    global _redis_pool
    if _redis_pool is None:
        try:
            _redis_pool = redis.ConnectionPool(
                host=settings.REDIS_HOST,
                port=settings.REDIS_PORT,
                db=0,
                decode_responses=True
            )
            logger.info("Connected successfully to Redis server")
        except Exception as e:
            logger.error(f"Failed to connect to Redis: {str(e)}")
            raise e
    return redis.Redis(connection_pool=_redis_pool)
