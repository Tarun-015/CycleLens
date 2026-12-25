
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.models.symptom import SymptomRecord
from app.schemas.symptom import SymptomCreate, SymptomResponse

router = APIRouter(prefix="/symptoms", tags=["Symptom Tracking"])


@router.post(
    "/",
    response_model=SymptomResponse,
    status_code=status.HTTP_201_CREATED
)
def create_symptom(
    symptom_data: SymptomCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    record = SymptomRecord(
        user_id=current_user.id,
        symptom_name=symptom_data.symptom_name.strip(),
        severity=symptom_data.severity,
        recorded_date=symptom_data.recorded_date,
        notes=symptom_data.notes
    )

    db.add(record)
    db.commit()
    db.refresh(record)

    return record


@router.get("/", response_model=list[SymptomResponse])
def get_symptoms(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return (
        db.query(SymptomRecord)
        .filter(SymptomRecord.user_id == current_user.id)
        .order_by(SymptomRecord.recorded_date.desc())
        .all()
    )
