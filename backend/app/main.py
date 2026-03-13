from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
import time

from app.db import Base, engine
from app import models
from app.routers import services, incidents, deployments

app = FastAPI(title="CloudOps Monitor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(services.router, prefix="/api/services", tags=["services"])
app.include_router(incidents.router, prefix="/api/incidents", tags=["incidents"])
app.include_router(deployments.router, prefix="/api/deployments", tags=["deployments"])


@app.on_event("startup")
def startup():
    max_retries = 15
    delay_seconds = 2

    for attempt in range(1, max_retries + 1):
        try:
            with engine.connect() as connection:
                connection.execute(text("SELECT 1"))
            Base.metadata.create_all(bind=engine)
            print("✅ Database connection established and tables created.")
            return
        except Exception as exc:
            print(f"⏳ Database not ready yet (attempt {attempt}/{max_retries}): {exc}")
            time.sleep(delay_seconds)

    raise RuntimeError("❌ Could not connect to the database after several retries.")


@app.get("/api/health")
def health():
    return {"status": "ok"}
