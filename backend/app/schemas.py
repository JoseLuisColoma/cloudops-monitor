from pydantic import BaseModel


class ServiceBase(BaseModel):
    name: str
    status: str
    region: str
    latency: int


class ServiceCreate(ServiceBase):
    pass


class ServiceUpdate(ServiceBase):
    pass


class ServiceOut(ServiceBase):
    id: int

    class Config:
        from_attributes = True


class IncidentBase(BaseModel):
    incident_type: str
    service_name: str
    severity: str
    status: str
    region: str
    owner: str
    description: str | None = None


class IncidentCreate(IncidentBase):
    pass


class IncidentUpdate(IncidentBase):
    pass


class IncidentOut(IncidentBase):
    id: int

    class Config:
        from_attributes = True


class DeploymentBase(BaseModel):
    service_name: str
    deployment_type: str
    version: str
    environment: str
    status: str
    owner: str
    window: str


class DeploymentCreate(DeploymentBase):
    pass


class DeploymentUpdate(DeploymentBase):
    pass


class DeploymentOut(DeploymentBase):
    id: int

    class Config:
        from_attributes = True
