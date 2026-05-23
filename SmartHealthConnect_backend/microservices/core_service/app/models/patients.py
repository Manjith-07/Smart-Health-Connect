from datetime import date, datetime
from typing import List, Optional
from zoneinfo import ZoneInfo

from models.enums import AlcoholConsumption, BloodType, PatientStatus
import sqlalchemy as sa
from alchemical.aio import Model
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

class Patient(Model):
    __tablename__ = "patients"

    patient_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(sa.ForeignKey("users.user_id"), unique=True, nullable=False)
    address: Mapped[Optional[str]] = mapped_column(sa.Text)
    abha_id: Mapped[Optional[str]] = mapped_column(sa.Text, unique=True)
    blood_type: Mapped[Optional[BloodType]] = mapped_column(sa.Enum(BloodType), nullable=True)
    allergies: Mapped[Optional[str]] = mapped_column(sa.Text, comment="Comma-separated list of known allergies")
    chronic_conditions: Mapped[Optional[str]] = mapped_column(sa.Text, comment="e.g., Diabetes Type 2, Hypertension")
    height_cm: Mapped[Optional[float]] = mapped_column(sa.Float, comment="Patient's height in centimeters")
    weight_kg: Mapped[Optional[float]] = mapped_column(sa.Float, comment="Patient's weight in kilograms")
    is_smoker: Mapped[Optional[bool]] = mapped_column(sa.Boolean, default=False)
    alcohol_consumption: Mapped[Optional[str]] = mapped_column(sa.Enum(AlcoholConsumption), nullable=True)
    emergency_contact_name: Mapped[Optional[str]] = mapped_column(sa.String)
    emergency_contact_phone: Mapped[Optional[str]] = mapped_column(sa.String)
    emergency_contact_relation: Mapped[Optional[str]] = mapped_column(sa.String, comment="e.g., 'Spouse', 'Parent'")
    patient_status: Mapped[PatientStatus] = mapped_column(sa.Enum(PatientStatus), default=PatientStatus.ACTIVE, nullable=False)
    primary_care_physician_id: Mapped[Optional[int]] = mapped_column(sa.ForeignKey("doctors.doctor_id"), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )
    medical_info_last_updated: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )

class Appointment(Model):
    __tablename__ = "appointments"

    appointment_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    patient_id: Mapped[int] = mapped_column(sa.ForeignKey("patients.patient_id"), nullable=False)
    doctor_id: Mapped[int] = mapped_column(sa.ForeignKey("doctors.doctor_id"), nullable=False)
    start_time: Mapped[datetime] = mapped_column(sa.TIMESTAMP, nullable=False)
    end_time: Mapped[datetime] = mapped_column(sa.TIMESTAMP, nullable=False)
    status: Mapped[str] = mapped_column(sa.Text, nullable=False)  # e.g., 'scheduled', 'completed', 'cancelled'
    notes: Mapped[Optional[str]] = mapped_column(sa.Text)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )



class Prescription(Model):
    __tablename__ = "prescriptions"

    prescription_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    appointment_id: Mapped[int] = mapped_column(sa.ForeignKey("appointments.appointment_id"), unique=True, nullable=False)
    prescribed_by: Mapped[int] = mapped_column(sa.ForeignKey("doctors.doctor_id"), nullable=False)
    diagnosis: Mapped[Optional[str]] = mapped_column(sa.Text)
    medication: Mapped[Optional[str]] = mapped_column(sa.Text)
    instructions: Mapped[Optional[str]] = mapped_column(sa.Text)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )

class Document(Model):
    __tablename__ = "documents"

    document_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    patient_id: Mapped[int] = mapped_column(sa.ForeignKey("patients.patient_id"), nullable=False)
    file_ref: Mapped[str] = mapped_column(sa.Text, nullable=False)
    file_type: Mapped[Optional[str]] = mapped_column(sa.Text)
    uploaded_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )
