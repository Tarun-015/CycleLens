
from datetime import date
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field, model_validator


class CycleCreate(BaseModel):
    start_date: date
    end_date: Optional[date] = None
    cycle_length_days: Optional[int] = Field(default=None, ge=15, le=90)
    notes: Optional[str] = None

    @model_validator(mode="after")
    def validate_dates(self):
        if self.end_date and self.end_date < self.start_date:
            raise ValueError("Period end date cannot be before start date")
        return self


class CycleResponse(BaseModel):
    id: int
    start_date: date
    end_date: Optional[date]
    cycle_length_days: Optional[int]
    notes: Optional[str]

    model_config = ConfigDict(from_attributes=True)
