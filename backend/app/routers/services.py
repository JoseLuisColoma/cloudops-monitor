from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db import get_db
from app.models import Service
from app.schemas import ServiceCreate, ServiceOut

router = APIRouter()

@router.get("/", response_model=list[ServiceOut])
def list_services(db: Session = Depends(get_db)):
    return db.query(Service).all()

@router.post("/", response_model=ServiceOut)
def create_service(payload: ServiceCreate, db: Session = Depends(get_db)):
    service = Service(**payload.model_dump())
    db.add(service)
    db.commit()
    db.refresh(service)
    return service

@router.delete("/{service_id}")
def delete_service(service_id: int, db: Session = Depends(get_db)):
    service = db.query(Service).filter(Service.id == service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    db.delete(service)
    db.commit()
    return {"ok": True}
from fastapi import APIRouter

router = APIRouter()

fake_services = [
    {"id": 1, "name": "API Gateway", "status": "healthy", "region": "eu-west-1", "latency": 94},
    {"id": 2, "name": "Auth Service", "status": "warning", "region": "eu-central-1", "latency": 188},
    {"id": 3, "name": "Orders Worker", "status": "critical", "region": "eu-west-1", "latency": 340},
]


@router.get("/")
def list_services():
    return fake_services
