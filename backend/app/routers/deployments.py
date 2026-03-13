from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Deployment
from app.schemas import DeploymentCreate, DeploymentOut, DeploymentUpdate

router = APIRouter()


@router.get("/", response_model=list[DeploymentOut])
def list_deployments(db: Session = Depends(get_db)):
    return db.query(Deployment).order_by(Deployment.id.asc()).all()


@router.get("/{deployment_id}", response_model=DeploymentOut)
def get_deployment(deployment_id: int, db: Session = Depends(get_db)):
    deployment = db.query(Deployment).filter(Deployment.id == deployment_id).first()
    if not deployment:
        raise HTTPException(status_code=404, detail="Deployment not found")
    return deployment


@router.post("/", response_model=DeploymentOut, status_code=201)
def create_deployment(payload: DeploymentCreate, db: Session = Depends(get_db)):
    deployment = Deployment(**payload.model_dump())
    db.add(deployment)
    db.commit()
    db.refresh(deployment)
    return deployment


@router.put("/{deployment_id}", response_model=DeploymentOut)
def update_deployment(
    deployment_id: int,
    payload: DeploymentUpdate,
    db: Session = Depends(get_db),
):
    deployment = db.query(Deployment).filter(Deployment.id == deployment_id).first()
    if not deployment:
        raise HTTPException(status_code=404, detail="Deployment not found")

    for field, value in payload.model_dump().items():
        setattr(deployment, field, value)

    db.commit()
    db.refresh(deployment)
    return deployment


@router.delete("/{deployment_id}")
def delete_deployment(deployment_id: int, db: Session = Depends(get_db)):
    deployment = db.query(Deployment).filter(Deployment.id == deployment_id).first()
    if not deployment:
        raise HTTPException(status_code=404, detail="Deployment not found")

    db.delete(deployment)
    db.commit()
    return {"ok": True}
