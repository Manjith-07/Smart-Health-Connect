import enum
from models.enums import AlcoholConsumption, BloodType
from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import date

class Role(enum.Enum):
    patient = "patient"
    worker = "worker"
    doctor = "doctor"
    admin = "admin"
    
class RegistrationSchema(BaseModel):
    role: Role

    # common data
    username: str 
    password: str 
    full_name: str
    dob: date 
    gender: str 
    phone: str 
    email: EmailStr 
    media: Optional[str] = None
    
    # patient data
    address: Optional[str] = None
    abha_id: Optional[str] = Field(None, description="ABHA (Health ID), must be unique")
    blood_type: Optional[BloodType] = None
    allergies: Optional[str] = Field(None, description="Comma-separated list of known allergies")
    chronic_conditions: Optional[str] = Field(None, description="e.g., Diabetes Type 2, Hypertension")
    height_cm: Optional[float] = Field(None, description="Patient's height in centimeters")
    weight_kg: Optional[float] = Field(None, description="Patient's weight in kilograms")
    is_smoker: Optional[bool] = Field(default=False)
    alcohol_consumption: Optional[AlcoholConsumption] = None
    emergency_contact_name: Optional[str] = None
    emergency_contact_phone: Optional[str] = None
    emergency_contact_relation: Optional[str] = Field(None, description="e.g., 'Spouse', 'Parent'")

    # doctor data
    license_number: Optional[str] = None
    specialization_id: Optional[int] = None
    hospital_id: Optional[int] = None
    experience_years: Optional[int] = None
    qualification: Optional[str] = None
    
    # worker data
    district_id: Optional[int] = None
    government_id_number: Optional[str] = None
    field_experience_years: Optional[int] = None

class RefreshRequest(BaseModel):
    refresh_token: str