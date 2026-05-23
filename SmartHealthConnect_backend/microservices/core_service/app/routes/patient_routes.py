from datetime import datetime
from typing import Optional
from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse

from services.patient_service import PATIENT

router = APIRouter()

patient = PATIENT()

@router.get("/get_filtered_doctors")
async def get_filtered_doctors_service(specialization_id: Optional[int] = None, hospital_id: Optional[int] = None):
    try:
        response = await patient.get_filtered_doctors_service(specialization_id, hospital_id)
        if response['success'] == False:
            return JSONResponse(status_code=404, content={"detail": response['message']})
        else:
            return response['data']
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")

@router.get("/get_available_slots/{doctor_id}/{appointment_date}")
async def get_available_slots(doctor_id: int, appointment_date: datetime):
    try:
        response = await patient.get_available_slots_service(doctor_id, appointment_date)
        if response['success'] == False:
            return JSONResponse(status_code=404, content={"detail": response['message']})
        else:
            return response['data']
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")
