import uuid
from datetime import date, datetime
from typing import Literal, Optional
from zoneinfo import ZoneInfo

import sqlalchemy as sa
from alchemical.aio import Model
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

class Profile(Model):
    __tablename__ = "profiles"
    
    profile_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(sa.ForeignKey("users.user_id"), nullable=False)
    full_name: Mapped[str] = mapped_column(sa.Text, nullable=False)
    dob: Mapped[Optional[date]] = mapped_column(sa.Date, nullable=True)
    gender: Mapped[Optional[str]] = mapped_column(sa.String, nullable=True)
    phone: Mapped[Optional[str]] = mapped_column(sa.String, unique=True, nullable=True)
    email: Mapped[Optional[str]] = mapped_column(sa.String, unique=True, nullable=True)
    photo_ref: Mapped[Optional[str]] = mapped_column(sa.String, nullable=True)
    created_at: Mapped[datetime] = mapped_column(sa.DateTime(timezone=False), default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None))
    modified_at: Mapped[datetime] = mapped_column(sa.DateTime(timezone=False), default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None))
    
class User(Model):
    __tablename__ = "users"

    user_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    username: Mapped[str] = mapped_column(sa.String, unique=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(sa.Text)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )

class UserRole(Model):
    __tablename__ = "user_roles"

    user_role_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(sa.ForeignKey("users.user_id"), nullable=False)
    role: Mapped[Literal["patient", "doctor", "health_worker", "admin"]] = mapped_column(sa.String, nullable=False)
    status: Mapped[Literal["pending", "approved", "rejected"]] = mapped_column(
        sa.String,
        default="pending",
        nullable=False
    )
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )
    modified_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )

class DoctorApplication(Model):
    __tablename__ = "doctor_applications"

    doctor_application_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(sa.ForeignKey("users.user_id"))
    full_name: Mapped[str] = mapped_column(sa.Text, nullable=False)
    dob: Mapped[Optional[date]] = mapped_column(sa.Date, nullable=True)
    gender: Mapped[Optional[str]] = mapped_column(sa.String, nullable=True)
    phone: Mapped[Optional[str]] = mapped_column(sa.String, unique=True, nullable=True)
    email: Mapped[Optional[str]] = mapped_column(sa.String, unique=True, nullable=True)
    photo_ref: Mapped[Optional[str]] = mapped_column(sa.String, nullable=True)
    license_number: Mapped[str] = mapped_column(sa.String, nullable=False)
    specialization_id: Mapped[Optional[int]] = mapped_column(sa.ForeignKey("specializations.specialization_id"), nullable=True)
    hospital_id: Mapped[Optional[int]] = mapped_column(sa.ForeignKey("hospitals.hospital_id"))
    experience_years: Mapped[int] = mapped_column(sa.Integer)
    qualification: Mapped[str] = mapped_column(sa.String)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )
    updated_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )

class HealthWorkerApplication(Model):
    __tablename__ = "health_worker_applications"

    worker_application_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(sa.ForeignKey("users.user_id"))
    full_name: Mapped[str] = mapped_column(sa.Text, nullable=False)
    dob: Mapped[Optional[date]] = mapped_column(sa.Date, nullable=True)
    gender: Mapped[Optional[str]] = mapped_column(sa.String, nullable=True)
    phone: Mapped[Optional[str]] = mapped_column(sa.String, unique=True, nullable=True)
    email: Mapped[Optional[str]] = mapped_column(sa.String, unique=True, nullable=True)
    photo_ref: Mapped[Optional[str]] = mapped_column(sa.String, nullable=True)
    district_id: Mapped[int] = mapped_column(sa.ForeignKey("districts.district_id"))
    government_id_number: Mapped[str] = mapped_column(sa.String)
    field_experience_years: Mapped[int] = mapped_column(sa.Integer)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )
    updated_at: Mapped[datetime] = mapped_column(sa.TIMESTAMP, server_default=sa.func.now(), onupdate=sa.func.now())

class RefreshToken(Model):
    __tablename__ = "refresh_tokens"

    jti: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id: Mapped[int] = mapped_column(sa.ForeignKey("users.user_id"), nullable=False)
    issued_at: Mapped[datetime] = mapped_column(sa.DateTime, default=datetime.utcnow)
    expires_at: Mapped[datetime] = mapped_column(sa.DateTime, nullable=False)
    used: Mapped[bool] = mapped_column(sa.Boolean, default=False)