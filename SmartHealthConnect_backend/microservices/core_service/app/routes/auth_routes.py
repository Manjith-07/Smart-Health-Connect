from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm

from schemas.auth_schemas import RefreshRequest, RegistrationSchema
from services.auth_service import get_district_data_service, get_hospital_data_service, get_specialization_data_service, login_service, refresh_token_service, registration_service, verify_token
from config.db_init import db

router = APIRouter()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/token")

def get_current_user(token: str = Depends(oauth2_scheme)):
    username = verify_token(token)
    if not username:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    return username

def require_role(required_roles: list[str]):
    def dependency(user: dict = Depends(get_current_user)):
        if user.get("role") not in required_roles:
            raise HTTPException(status_code=403, detail="Forbidden, you are not authorized to access this resource")
        return user
    return dependency

@router.post("/token")
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    try:
        response = await login_service(form_data)
        return response
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")
    
@router.post("/refresh")
async def refresh_token(data: RefreshRequest):
    try:
        response = await refresh_token_service(data)
        return response
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")
    
@router.post("/register")
async def register(data: RegistrationSchema):
    try:
        response = await registration_service(data)
        if response['success'] == False:
            raise HTTPException(status_code=400, detail=response['message'])
            
        return response
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")
    
@router.get("/get_specialization_data")
async def get_specialization_data():
    try:
        response = await get_specialization_data_service()
        if response['success'] == False:
            raise HTTPException(status_code=400, detail=response['message'])
            
        return response['data']
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")
    
@router.get("/get_hospital_data")
async def get_hospital_data():
    try:
        response = await get_hospital_data_service()
        if response['success'] == False:
            raise HTTPException(status_code=400, detail=response['message'])
            
        return response['data']
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")
    
@router.get("/get_district_data")
async def get_district_data():
    try:
        response = await get_district_data_service()
        if response['success'] == False:
            raise HTTPException(status_code=400, detail=response['message'])
            
        return response['data']
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")