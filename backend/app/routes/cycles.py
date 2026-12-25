
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.models.cycle import CycleRecord
from app.schemas.cycle import CycleCreate, CycleResponse

router = APIRouter(prefix="/cycles", tags=["Cycle Tracking"])


@router.post(
    "/",
    response_model=CycleResponse,
    status_code=status.HTTP_201_CREATED
)
def create_cycle(
    cycle_data: CycleCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    record = CycleRecord(
        user_id=current_user.id,
        start_date=cycle_data.start_date,
        end_date=cycle_data.end_date,
        cycle_length_days=cycle_data.cycle_length_days,
        notes=cycle_data.notes
    )

    db.add(record)
    db.commit()
    db.refresh(record)

    return record


@router.get("/", response_model=list[CycleResponse])
def get_cycles(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return (
        db.query(CycleRecord)
        .filter(CycleRecord.user_id == current_user.id)
        .order_by(CycleRecord.start_date.desc())
        .all()
    )
