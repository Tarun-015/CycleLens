
from datetime import date
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class SymptomCreate(BaseModel):
    symptom_name: str = Field(min_length=2, max_length=100)
    severity: int = Field(ge=1, le=5)
    recorded_date: date
    notes: Optional[str] = None


class SymptomResponse(BaseModel):
    id: int
    symptom_name: str
    severity: int
    recorded_date: date
    notes: Optional[str]

    model_config = ConfigDict(from_attributes=True)
