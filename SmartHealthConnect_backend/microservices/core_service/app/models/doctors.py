from datetime import date, datetime
from typing import List, Optional
from zoneinfo import ZoneInfo

import sqlalchemy as sa
from alchemical.aio import Model
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship


class Doctor(Model):
    __tablename__ = "doctors"

    doctor_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(sa.ForeignKey("users.user_id"), unique=True, nullable=False)
    specialization_id: Mapped[Optional[int]] = mapped_column(sa.ForeignKey("specializations.specialization_id"), nullable=True)
    hospital_id: Mapped[Optional[int]] = mapped_column(sa.ForeignKey("hospitals.hospital_id"))
    license_number: Mapped[str] = mapped_column(sa.Text)
    experience_years: Mapped[int] = mapped_column(sa.Integer)
    qualification: Mapped[str] = mapped_column(sa.String)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )

class DoctorAnalyticsDaily(Model):
    __tablename__ = "doctor_analytics_daily"

    doc_anlt_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    doctor_id: Mapped[int] = mapped_column(sa.ForeignKey("doctors.doctor_id"), nullable=False)
    date: Mapped[date] = mapped_column(sa.Date, nullable=False)
    appointments_seen: Mapped[Optional[int]] = mapped_column(sa.Integer)
    teleconsults_done: Mapped[Optional[int]] = mapped_column(sa.Integer)
    prescriptions_issued: Mapped[Optional[int]] = mapped_column(sa.Integer)
    avg_consult_duration_min: Mapped[Optional[float]] = mapped_column(sa.Float)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )
