from datetime import date, datetime
from typing import List, Optional
from zoneinfo import ZoneInfo

import sqlalchemy as sa
from alchemical.aio import Model
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship


class HealthWorker(Model):
    __tablename__ = "health_workers"

    worker_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(sa.ForeignKey("users.user_id"), unique=True, nullable=False)
    district_id: Mapped[int] = mapped_column(sa.ForeignKey("districts.district_id"))
    government_id_number: Mapped[str] = mapped_column(sa.String)
    field_experience_years: Mapped[int] = mapped_column(sa.Integer)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )
    

class FieldVisit(Model):
    __tablename__ = "field_visits"

    field_visit_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    worker_id: Mapped[int] = mapped_column(sa.ForeignKey("health_workers.worker_id"), nullable=False)
    patient_id: Mapped[int] = mapped_column(sa.ForeignKey("patients.patient_id"), nullable=False)
    location: Mapped[Optional[str]] = mapped_column(sa.Text) # Could be GPS coordinates
    visit_time: Mapped[datetime] = mapped_column(sa.TIMESTAMP, nullable=False)
    notes: Mapped[Optional[str]] = mapped_column(sa.Text)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )
    

class WorkerUploadedReport(Model):
    __tablename__ = "worker_uploaded_reports"

    worker_report_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    visit_id: Mapped[int] = mapped_column(sa.ForeignKey("field_visits.field_visit_id"), nullable=False)
    file_url: Mapped[str] = mapped_column(sa.Text, nullable=False)
    file_type: Mapped[Optional[str]] = mapped_column(sa.Text)
    uploaded_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )


class WorkerAnalyticsDaily(Model):
    __tablename__ = "worker_analytics_daily"

    worker_anlt_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)    
    worker_id: Mapped[int] = mapped_column(sa.ForeignKey("health_workers.worker_id"), nullable=False)
    date: Mapped[date] = mapped_column(sa.Date, nullable=False)
    patients_registered: Mapped[Optional[int]] = mapped_column(sa.Integer)
    outreach_visits: Mapped[Optional[int]] = mapped_column(sa.Integer)
    reports_uploaded: Mapped[Optional[int]] = mapped_column(sa.Integer)
    avg_location_range_km: Mapped[Optional[float]] = mapped_column(sa.Float)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )