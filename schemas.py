from pydantic import BaseModel
from typing import Optional

class JobBase(BaseModel):
    company: str
    position: str
    status: Optional[str] = "applied"
    notes: Optional[str] = ""

class JobCreate(JobBase):
    pass

class JobUpdate(JobBase):
    pass

class Job(JobBase):
    id: int

    class Config:
        orm_mode = True