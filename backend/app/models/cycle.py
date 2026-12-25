
from datetime import datetime, timezone

from sqlalchemy import Column, Date, DateTime, ForeignKey, Integer, Text
from app.database.database import Base


class CycleRecord(Base):
    __tablename__ = "cycle_records"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
        index=True
    )

    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=True)

    cycle_length_days = Column(Integer, nullable=True)

    notes = Column(Text, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False
    )
