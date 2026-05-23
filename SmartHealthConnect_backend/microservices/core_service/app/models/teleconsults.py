from datetime import datetime
from typing import Optional

import sqlalchemy as sa
from alchemical.aio import Model
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship


class VideoSession(Model):
    __tablename__ = "video_sessions"

    video_session_id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    appointment_id: Mapped[int] = mapped_column(sa.ForeignKey("appointments.appointment_id"), unique=True, nullable=False)
    started_at: Mapped[Optional[datetime]] = mapped_column(sa.TIMESTAMP)
    ended_at: Mapped[Optional[datetime]] = mapped_column(sa.TIMESTAMP)
    status: Mapped[str] = mapped_column(sa.Text, nullable=False) # e.g., 'pending', 'active', 'ended'