import traceback
from models.shared import District, Hospital, Specialization
from models.workers import HealthWorker
from models.doctors import Doctor
from sqlalchemy import select, func
from config.db_init import db
from models.auth import DoctorApplication, HealthWorkerApplication, Profile, UserRole

class ADMIN():
    def __init__(self) -> None:
        pass

    async def get_application_count_service(self):
        async with db.Session() as session:
            try:
                query = select(UserRole.user_id).where((UserRole.role == 'doctor') & (UserRole.status == 'pending'))
                result = await session.execute(query)
                doctor_user_ids = result.scalars().all()
                
                query = select(UserRole.user_id).where((UserRole.role == 'worker') & (UserRole.status == 'pending'))
                result = await session.execute(query)
                worker_user_ids = result.scalars().all()
                
                if not doctor_user_ids:
                    doctor_count = 0
                else:
                    query = select(func.count()).where(DoctorApplication.user_id.in_(doctor_user_ids))
                    result = await session.execute(query)
                    doctor_count = result.scalar_one()

                if not worker_user_ids:
                    worker_count = 0
                else:
                    query = select(func.count()).where(HealthWorkerApplication.user_id.in_(worker_user_ids))
                    result = await session.execute(query)
                    worker_count = result.scalar_one()
                
                response_data = {
                    'doctor_count': doctor_count,
                    'worker_count': worker_count
                }
        
                return response_data
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise

    async def get_doctor_applications_basic_info_service(self):
        async with db.Session() as session:
            try:
                query = select(UserRole.user_id).where((UserRole.role == 'doctor') & (UserRole.status == 'pending'))
                result = await session.execute(query)
                user_ids = result.scalars().all()
                
                if not user_ids:
                    return {'success': True, 'data': []}
                    
                query = select(DoctorApplication.doctor_application_id, DoctorApplication.full_name, DoctorApplication.photo_ref, DoctorApplication.hospital_id, 
                                   DoctorApplication.qualification).where(DoctorApplication.user_id.in_(user_ids))
                result = await session.execute(query)
                applications = result.mappings().all()

                if not applications:
                    return {'success': False, 'message': 'Doctor applications not found'}
                
                response_data = []
                    
                for application in applications:
                    current_application = {}

                    query = select(Hospital.name).where(Hospital.hospital_id == application['hospital_id'])
                    result = await session.execute(query)
                    hospital_name = result.scalar_one_or_none()

                    if not hospital_name:
                        return {'success': False, 'message': 'Hospital name not found'}
                    
                    current_application['hospitalName'] = hospital_name    
                    current_application['fullName'] = application['full_name']
                    current_application['id'] = application['doctor_application_id']
                    current_application['photoRef'] = application['photo_ref']    
                    current_application['qualification'] = application['qualification']

                    response_data.append(current_application)

                return {'success': True, 'data': response_data}
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise

    async def get_doctor_application_details_service(self, doctor_application_id: int):
        async with db.Session() as session:
            try:    
                query = select(DoctorApplication).where(DoctorApplication.doctor_application_id == doctor_application_id)
                result = await session.execute(query)
                application = result.scalars().first()
        
                if not application:
                    return {'success': False, 'message': 'Doctor application not found'}
                
                response_data = {}

                query = select(Hospital.name).where(Hospital.hospital_id == application.hospital_id)
                result = await session.execute(query)
                hospital_name = result.scalar_one_or_none()

                if not hospital_name:
                    return {'success': False, 'message': 'Hospital name not found'}
                
                if application.specialization_id:
                    query = select(Specialization.name).where(Specialization.specialization_id == application.specialization_id)
                    result = await session.execute(query)
                    specialization_name = result.scalar_one_or_none()

                    if not specialization_name:
                        return {'success': False, 'message': 'Specialization name not found'}
                else:
                    specialization_name = None
                    
                response_data['id'] = application.doctor_application_id
                response_data['fullName'] = application.full_name
                response_data['photoRef'] = application.photo_ref    
                response_data['qualification'] = application.qualification
                response_data['dob'] = application.dob
                response_data['email'] = application.email
                response_data['phone'] = application.phone
                response_data['licenseNumber'] = application.license_number
                response_data['specializationName'] = specialization_name
                response_data['experienceYears'] = application.experience_years
                response_data['hospitalName'] = hospital_name    

                return {'success': True, 'data': response_data}
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise

    async def approve_doctor_application_service(self, doctor_application_id):
        async with db.Session() as session:
            try:
                query = select(DoctorApplication).where(DoctorApplication.doctor_application_id == doctor_application_id)
                result = await session.execute(query)
                application = result.scalars().first()

                if not application:
                    return {"success": False, "message": "Doctor application not found"}
                
                profile_data = {
                    'user_id': application.user_id,
                    'full_name': application.full_name,
                    'dob': application.dob,
                    'gender': application.gender,
                    'phone': application.phone,
                    'email': application.email,
                    'photo_ref': application.photo_ref
                }

                profile = Profile(**profile_data)
                session.add(profile)
                await session.commit()

                doctor_data = {
                    'user_id': application.user_id,
                    'specialization_id': application.specialization_id,
                    'hospital_id': application.hospital_id,
                    'license_number': application.license_number,
                    'experience_years': application.experience_years,
                    'qualification': application.qualification
                }

                doctor = Doctor(**doctor_data)
                session.add(doctor)
                await session.commit()

                query = select(UserRole).where(UserRole.user_id == application.user_id)
                result = await session.execute(query)
                user_role = result.scalar_one_or_none()

                if not user_role:
                    return {"success": False, "message": "User role not found"}
                
                user_role.status = 'approved'
                await session.commit()
               
                await session.delete(application)
                await session.commit()

                return {"success": True}
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise
    
    async def reject_doctor_application_service(self, doctor_application_id):
        async with db.Session() as session:
            try:
                query = select(DoctorApplication.user_id).where(DoctorApplication.doctor_application_id == doctor_application_id)
                result = await session.execute(query)
                user_id = result.scalars().first()

                if not user_id:
                    return {"success": False, "message": "User id not found"}
                
                query = select(UserRole).where(UserRole.user_id == user_id)
                result = await session.execute(query)
                user_role = result.scalars().first()

                if not user_role:
                    return {"success": False, "message": "User role not found"}

                user_role.status = 'rejected'
                await session.commit()

                return {"success": True}
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise

    async def get_worker_applications_basic_info_service(self):
        async with db.Session() as session:
            try:
                query = select(UserRole.user_id).where((UserRole.role == 'worker') & (UserRole.status == 'pending'))
                result = await session.execute(query)
                user_ids = result.scalars().all()
                
                if not user_ids:
                    return {'success': True, 'data': []}
                
                query = select(HealthWorkerApplication.worker_application_id, HealthWorkerApplication.full_name, HealthWorkerApplication.photo_ref, 
                                HealthWorkerApplication.district_id, HealthWorkerApplication.field_experience_years).where(
                                HealthWorkerApplication.user_id.in_(user_ids))
                    
                result = await session.execute(query)
                applications = result.mappings().all()

                if not applications:
                    return {'success': False, 'message': 'Doctor applications not found'}
                
                response_data = []
                
                for application in applications:
                    current_data = {}

                    query = select(District.name).where(District.district_id == application['district_id'])
                    result = await session.execute(query)
                    district_name = result.scalar_one_or_none()

                    if not district_name:
                        return {'success': False, 'message': 'District name not found'}
                    
                    current_data['id'] = application['worker_application_id']
                    current_data['photoRef'] = application['photo_ref']
                    current_data['fullName'] = application['full_name']
                    current_data['fieldExperienceYears'] = application['field_experience_years']
                    current_data['districtName'] = district_name
                    
                    response_data.append(current_data)
                    
                return {'success': True, 'data': response_data}
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise

    async def get_worker_application_details_service(self, worker_application_id):
        async with db.Session() as session:
            try:
                query = select(HealthWorkerApplication).where(HealthWorkerApplication.worker_application_id == worker_application_id)
                result = await session.execute(query)
                application = result.scalars().first()

                if not application:
                    return {'success': False, 'message': 'Doctor applications not found'}
                
                response_data = {}

                query = select(District.name).where(District.district_id == application.district_id)
                result = await session.execute(query)
                district_name = result.scalar_one_or_none()

                if not district_name:
                    return {'success': False, 'message': 'District name not found'}
                
                response_data['id'] = application.worker_application_id
                response_data['fullName'] = application.full_name
                response_data['dob'] = application.dob
                response_data['gender'] = application.gender
                response_data['phone'] = application.phone
                response_data['email'] = application.email
                response_data['photoRef'] = application.photo_ref
                response_data['governmentIdNumber'] = application.government_id_number
                response_data['fieldExperienceYears'] = application.field_experience_years
                response_data['districtName'] = district_name 
                
                return {'success': True, 'data': response_data}
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise

    
    
    async def approve_worker_application_service(self, worker_application_id):
        async with db.Session() as session:
            try:
                query = select(HealthWorkerApplication).where(HealthWorkerApplication.worker_application_id == worker_application_id)
                result = await session.execute(query)
                application = result.scalars().first()

                if not application:
                    return {"success": False, "message": "Worker application not found"}
                
                profile_data = {
                    'user_id': application.user_id,
                    'full_name': application.full_name,
                    'dob': application.dob,
                    'gender': application.gender,
                    'phone': application.phone,
                    'email': application.email,
                    'photo_ref': application.photo_ref
                }

                profile = Profile(**profile_data)
                session.add(profile)
                await session.commit()

                worker_data = {
                    'user_id': application.user_id,
                    'district_id': application.district_id,
                    'government_id_number': application.government_id_number,
                    'field_experience_years': application.field_experience_years
                }

                worker = HealthWorker(**worker_data)
                session.add(worker)
                await session.commit()

                query = select(UserRole).where(UserRole.user_id == application.user_id)
                result = await session.execute(query)
                user_role = result.scalar_one_or_none()

                if not user_role:
                    return {"success": False, "message": "User role not found"}

                user_role.status = 'approved'
                await session.commit()

                await session.delete(application)
                await session.commit()

                return {"success": True}
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise

    
    async def reject_worker_application_service(self, worker_application_id):
            async with db.Session() as session:
                try:
                    query = select(HealthWorkerApplication.user_id).where(HealthWorkerApplication.worker_application_id == worker_application_id)
                    result = await session.execute(query)
                    user_id = result.scalars().first()

                    if not user_id:
                        return {"success": False, "message": "User id not found"}
                    
                    query = select(UserRole).where(UserRole.user_id == user_id)
                    result = await session.execute(query)
                    user_role = result.scalars().first()

                    if not user_role:
                        return {"success": False, "message": "User role not found"}

                    user_role.status = 'rejected'
                    await session.commit()

                    return {"success": True}
                except Exception as e:
                    print(traceback.format_exc())
                    print(e)
                    raise