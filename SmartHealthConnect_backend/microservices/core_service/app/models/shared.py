from typing import List, Literal, Optional
from datetime import datetime
from zoneinfo import ZoneInfo

import sqlalchemy as sa
from alchemical.aio import Model
from sqlalchemy.orm import Mapped, mapped_column, relationship


class Hospital(Model):
    __tablename__ = "hospitals"

    hospital_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(sa.String, nullable=False)
    type: Mapped[Literal[
        "PHC", "CHC", "Sub-Centre", "District Hospital",
        "Private Clinic", "Multispecialty Hospital", "Diagnostic Center", "Trust Hospital"
    ]] = mapped_column(sa.Enum(
        "PHC", "CHC", "Sub-Centre", "District Hospital",
        "Private Clinic", "Multispecialty Hospital", "Diagnostic Center", "Trust Hospital",
        name="hospital_type_enum"
    ), nullable=False)
    ownership: Mapped[Literal["Public", "Private", "Govt Aided"]] = mapped_column(sa.String, nullable=False)
    district_id: Mapped[int] = mapped_column(sa.ForeignKey("districts.district_id"), nullable=False)
    address: Mapped[Optional[str]] = mapped_column(sa.Text)
    contact_number: Mapped[Optional[str]] = mapped_column(sa.String)
    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )

class District(Model):
    __tablename__ = "districts"

    district_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(sa.String, unique=True, nullable=False)
    state: Mapped[str] = mapped_column(sa.String, nullable=False)
    
    district_code: Mapped[sa.String] = mapped_column(sa.String, unique=True, nullable=True)
    zone: Mapped[sa.String] = mapped_column(sa.String, nullable=True)  # optional (e.g., East, West, Central)

    created_at: Mapped[datetime] = mapped_column(
        sa.DateTime(timezone=False),
        default=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None),
        onupdate=lambda: datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    )


class Specialization(Model):
    __tablename__ = "specializations"

    specialization_id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(sa.Text, nullable=False)
