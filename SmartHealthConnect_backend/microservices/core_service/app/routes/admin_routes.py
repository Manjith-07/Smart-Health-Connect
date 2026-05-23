from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse

from services.admin_service import ADMIN

router = APIRouter()

admin = ADMIN()

@router.get("/get_application_count")
async def get_application_count():
    try:
        response = await admin.get_application_count_service()
        return response
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")

@router.get("/get_doctor_applications_basic_info")
async def get_doctor_applications_basic_info():
    try:
        response = await admin.get_doctor_applications_basic_info_service()
        if response['success'] == False:
            return JSONResponse(status_code=404, content={"detail": response['message']})
        else:
            return response['data']
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")

@router.get("/get_doctor_application_details/{doctor_application_id}")
async def get_doctor_applications_details(doctor_application_id: int):
    try:
        response = await admin.get_doctor_application_details_service(doctor_application_id)
        if response['success'] == False:
            return JSONResponse(status_code=404, content={"detail": response['message']})
        else:
            return response['data']
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")

@router.post("/approve_doctor_application/{doctor_application_id}")
async def approve_doctor_application(doctor_application_id: int):
    try:
        response = await admin.approve_doctor_application_service(doctor_application_id)
        if response['success'] == False:
            return JSONResponse(status_code=404, content={"detail": response['message']})
        else:
            return {"status": "Doctor verified successfully"}
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")

@router.post("/reject_doctor_application/{doctor_application_id}")
async def reject_doctor_application(doctor_application_id: int):
    try:
        response = await admin.reject_doctor_application_service(doctor_application_id)
        if response['success'] == False:
            return JSONResponse(status_code=404, content={"detail": response['message']})
        else:
            return {"status": "Doctor rejected successfully"}
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")

@router.get("/get_worker_applications_basic_info")
async def get_worker_applications_basic_info():
    try:
        response = await admin.get_worker_applications_basic_info_service()
        if response['success'] == False:
            return JSONResponse(status_code=404, content={"detail": response['message']})
        else:
            return response['data']
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")

@router.get("/get_worker_application_details/{worker_application_id}")
async def get_worker_application_details(worker_application_id: int):
    try:
        response = await admin.get_worker_application_details_service(worker_application_id)
        if response['success'] == False:
            return JSONResponse(status_code=404, content={"detail": response['message']})
        else:
            return response['data']
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")

@router.post("/approve_worker_application/{worker_application_id}")
async def approve_worker_application(worker_application_id: int):
    try:
        response = await admin.approve_worker_application_service(worker_application_id)
        if response['success'] == False:
            return JSONResponse(status_code=404, content={"detail": response['message']})
        else:
            return {"status": "Worker verified successfully"}
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")


@router.post("/reject_worker_application/{worker_application_id}")
async def reject_worker_application(worker_application_id: int):
    try:
        response = await admin.reject_worker_application_service(worker_application_id)
        if response['success'] == False:
            return JSONResponse(status_code=404, content={"detail": response['message']})
        else:
            return {"status": "Worker rejected successfully"}
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")
