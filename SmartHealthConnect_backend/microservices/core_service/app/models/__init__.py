from .auth import User, RefreshToken
from .doctors import Doctor, DoctorAnalyticsDaily
from .patients import Patient, Appointment, Prescription, Document
from .shared import Hospital, Specialization
from .teleconsults import VideoSession
from .workers import HealthWorker, FieldVisit, WorkerUploadedReport, WorkerAnalyticsDaily
from .enums import AlcoholConsumption, BloodType, PatientStatus

# This defines what `from your_project.models import *` will import.
__all__ = [
    "User",
    "RefreshToken",
    "Hospital",
    "Specialization",
    "Doctor",
    "DoctorAnalyticsDaily",
    "Patient",
    "Appointment",
    "Prescription",
    "Document",
    "HealthWorker",
    "FieldVisit",
    "WorkerUploadedReport",
    "WorkerAnalyticsDaily",
    "VideoSession",
]