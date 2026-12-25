
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import Base, engine

# Import all models before creating tables
from app.models.user import User
from app.models.cycle import CycleRecord
from app.models.symptom import SymptomRecord

from app.routes.auth import router as auth_router
from app.routes.cycles import router as cycles_router
from app.routes.symptoms import router as symptoms_router


# Create any missing tables without deleting existing data
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="CycleLens API",
    description="Women's Health and PCOS Pattern Assessment API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(cycles_router)
app.include_router(symptoms_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to CycleLens API",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
