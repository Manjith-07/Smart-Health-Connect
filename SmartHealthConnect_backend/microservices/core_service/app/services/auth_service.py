import traceback
import uuid
import jwt
from datetime import datetime, timedelta
from http.client import HTTPException
from passlib.context import CryptContext
from fastapi.security import OAuth2PasswordRequestForm
from fastapi import Depends
from models.shared import District, Hospital, Specialization
from sqlalchemy import select
from zoneinfo import ZoneInfo

from config.settings import settings
from config.db_init import db
from models.auth import DoctorApplication, HealthWorkerApplication, Profile, User, UserRole, RefreshToken
from schemas.auth_schemas import RefreshRequest, RegistrationSchema
from utils.photo_utils import uploadPhoto
from models.patients import Patient

ACCESS_SECRET = settings.ACCESS_SECRET
REFRESH_SECRET = settings.REFRESH_SECRET

ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 15

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def create_access_token(data: dict, expires_delta: timedelta = None):
    """
    Create a JWT access token with optional expiration.
    """
    to_encode = data.copy()
    ist_time = datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    expire = ist_time + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, ACCESS_SECRET, algorithm=ALGORITHM)

async def create_refresh_token(data: dict, expires_delta: timedelta = timedelta(hours=10)):
    to_encode = data.copy()
    jti = str(uuid.uuid4())
    issued_at = datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
    exp = issued_at + expires_delta
    to_encode.update({"exp": exp, "jti": jti})

    async with db.Session() as session:
        try:
            refresh_token_data = {
                'jti': jti,
                'user_id': data['user_id'],
                'expires_at': exp,
                'issued_at': issued_at
            }
            
            session.add(RefreshToken(**refresh_token_data))
            
            await session.commit()
        except Exception as e:
            return {"error": e}
    return jwt.encode(to_encode, REFRESH_SECRET, algorithm=ALGORITHM)

def verify_token(token: str):
    """
    Decode a JWT token and return the username if valid.
    """
    try:
        payload = jwt.decode(token, ACCESS_SECRET, algorithms=[ALGORITHM])
        return payload
    except Exception:
        return None

async def verify_refresh_token(token: str):
    payload = jwt.decode(token, REFRESH_SECRET, algorithms=[ALGORITHM])
    async with db.Session() as session:
        try:
            query = select(RefreshToken).where(RefreshToken.jti == payload['jti'])
            result = await session.execute(query)
            refresh_token = result.scalar_one_or_none()

            if not refresh_token or refresh_token.used == True or refresh_token.expires_at < datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None):
                return None
            
            refresh_token.used = True
            await session.commit()
            
            return payload

        except Exception as e:
            return {"error": e}
    
def hash_password(password: str) -> str:
    """
    Hash a plaintext password.
    """
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a plaintext password against a hashed one.
    """
    return pwd_context.verify(plain_password, hashed_password)

async def login_service(form_data: OAuth2PasswordRequestForm = Depends()):
    async with db.Session() as session:
        try:
            query =  select(User.username, User.password_hash, User.user_id).where(User.username == form_data.username)
            result = await session.execute(query)
            user = result.mappings().first()

            print(form_data.username)

            if not user or not verify_password(form_data.password, user.password_hash):
                raise HTTPException(status_code=401, detail="Invalid credentials")
            
            query = select(UserRole.role).where(UserRole.user_id == user.user_id)
            result = await session.execute(query)
            user_role = result.mappings().first()

            user_data = {
                "sub": form_data.username,
                'role': user_role.role,
                'user_id': user.user_id
            }

            token = create_access_token(user_data)
            refresh_token = await create_refresh_token(user_data)
            
            response_data = {
                "access_token": token,
                "token_type": "bearer",
                "refresh_token": refresh_token,
                "role": user_role.role
            }
            
            return response_data
        except Exception as e:
            print(traceback.format_exc())
            print(e)
            raise

async def refresh_token_service(data: RefreshRequest):
    try:
        payload = await verify_refresh_token(data.refresh_token)
        if not payload:
            raise HTTPException(status_code=401, detail="Invalid refresh token")
        user_data = {"sub": payload["sub"], "role": payload["role"], "user_id": payload["user_id"]}
        new_access = create_access_token(user_data)
        new_refresh = await create_refresh_token(user_data)
        return {
            "access_token": new_access,
            "refresh_token": new_refresh,
        }
    except Exception as e:
        print(traceback.format_exc())
        print(e)
        raise
    
async def registration_service(data: RegistrationSchema):
    async with db.Session() as session:
        try:
            if not data.media:
                if data.role.value == 'patient':
                    photo_ref = None
                else:
                    return {'success': False, 'message': 'Photo required'}
            else:    
                photo_ref = await uploadPhoto(data.media)
                if not photo_ref:
                    return {'success': False, 'message': 'Photo upload failed'}
            user_data = {
                'username': data.username,
                "password_hash": hash_password(data.password)
            }

            user = User(**user_data)
            session.add(user)
            await session.commit()
            
            if data.role.value != 'patient':
                status = 'pending'
            else:
                status = 'approved'

            user_role_data = {
                'user_id': user.user_id,
                'role': data.role.value,
                'status': status,
            }

            user_role = UserRole(**user_role_data)
            session.add(user_role)
            await session.commit()        
            
            common_data = {
                "full_name": data.full_name,
                "dob": data.dob,
                "gender": data.gender, 
                "phone": data.phone, 
                "email": data.email, 
                "photo_ref": photo_ref,
                "user_id": user.user_id
            }

            if data.role.value == 'patient':
                patient_data = {
                    "address": data.address,
                    "abha_id": data.abha_id,
                    "blood_type": data.blood_type,
                    "allergies": data.allergies,
                    "chronic_conditions": data.chronic_conditions,
                    "height_cm": data.height_cm,
                    "weight_kg": data.weight_kg,
                    "is_smoker": data.is_smoker,
                    "alcohol_consumption": data.alcohol_consumption,
                    "emergency_contact_name": data.emergency_contact_name,
                    "emergency_contact_phone": data.emergency_contact_phone,
                    "emergency_contact_relation": data.emergency_contact_relation,
                    "user_id": user.user_id
                }

                profile = Profile(**common_data)
                session.add(profile)
                await session.commit()

                patient = Patient(**patient_data)
                session.add(patient)
                await session.commit()                
            elif data.role.value == 'doctor':
                doctor_application_data = {
                    "license_number": data.license_number,
                    "hospital_id": data.hospital_id,
                    "experience_years": data.experience_years,
                    "qualification": data.qualification
                }

                if data.specialization_id:
                    doctor_application_data["specialization_id"] = data.specialization_id
                
                final_doctor_application_data = {**common_data, **doctor_application_data}

                doctor_application = DoctorApplication(**final_doctor_application_data)
                session.add(doctor_application)
                await session.commit()
            else:
                worker_application_data = {
                    "district_id": data.district_id,
                    "government_id_number": data.government_id_number,
                    "field_experience_years": data.field_experience_years
                }

                final_worker_application_data = {**common_data, **worker_application_data}

                worker_application = HealthWorkerApplication(**final_worker_application_data)
                session.add(worker_application)
                await session.commit()
            return {"success": True, "message": "Registration successful"}
        except Exception as e:
            print(traceback.format_exc())
            print(e)
            raise

async def get_specialization_data_service():
        async with db.Session() as session:
            try:
                query = select(Specialization)
                result = await session.execute(query)
                specialization_data = result.scalars().all()
                
                if not specialization_data:
                    return {'success': False, 'message': 'No specialization data found'}
                    
                response_data = []
                    
                for specialization in specialization_data:
                    current_specialization = {}

                    current_specialization['specializationId'] = specialization.specialization_id
                    current_specialization['specializationName'] = specialization.name    

                    response_data.append(current_specialization)

                return {'success': True, 'data': response_data}
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise

async def get_hospital_data_service():
        async with db.Session() as session:
            try:
                query = select(Hospital.hospital_id, Hospital.name)
                result = await session.execute(query)
                hospital_data = result.mappings().all()
                
                if not hospital_data:
                    return {'success': False, 'message': 'No hospital data found'}
                    
                response_data = []
                    
                for hospital in hospital_data:
                    current_hospital = {}

                    current_hospital['hospitalId'] = hospital['hospital_id']
                    current_hospital['hospitalName'] = hospital['name']    

                    response_data.append(current_hospital)

                return {'success': True, 'data': response_data}
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise

async def get_district_data_service():
        async with db.Session() as session:
            try:
                query = select(District.district_id, District.name)
                result = await session.execute(query)
                district_data = result.mappings().all()
                
                if not district_data:
                    return {'success': False, 'message': 'No district data found'}
                    
                response_data = []
                    
                for district in district_data:
                    current_district = {}

                    current_district['districtId'] = district['district_id']
                    current_district['districtName'] = district['name']    

                    response_data.append(current_district)

                return {'success': True, 'data': response_data}
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise