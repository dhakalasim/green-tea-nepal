import os

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

from . import crud, models, schemas
from .database import Base, engine, get_db

Base.metadata.create_all(bind=engine)

app = FastAPI(title="green-tea-nepal analytics")

cors_origins = os.getenv(
    "CORS_ORIGINS", "http://localhost:5173,http://localhost:4173,http://localhost:4321"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/events", status_code=201)
def post_event(event: schemas.EventIn, db: Session = Depends(get_db)):
    row = crud.create_event(db, event)
    return {"id": row.id}


@app.get("/api/stats/summary", response_model=schemas.StatsSummary)
def stats_summary(db: Session = Depends(get_db)):
    return crud.get_summary(db)


app.mount("/dashboard", StaticFiles(directory="app/static", html=True), name="dashboard")
