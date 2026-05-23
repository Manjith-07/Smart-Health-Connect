from datetime import datetime, timedelta
import traceback
from typing import Optional
from models.patients import Appointment
from models.auth import Profile
from models.doctors import Doctor
from sqlalchemy import select, func, cast, Time
from config.db_init import db

class PATIENT():
    def __init__(self) -> None:
        pass

    async def get_filtered_doctors_service(self, specialization_id: Optional[int] = None, hospital_id: Optional[int] = None):
        async with db.Session() as session:
            try:
                if specialization_id and hospital_id:
                    query = select(Doctor.doctor_id, Profile.full_name).join(Profile, Doctor.user_id == Profile.user_id).where(
                        (Doctor.specialization_id == specialization_id) & (Doctor.hospital_id == hospital_id))
                elif specialization_id:
                    query = select(Doctor.doctor_id, Profile.full_name).join(Profile, Doctor.user_id == Profile.user_id).where(
                        Doctor.specialization_id == specialization_id)
                elif hospital_id:
                    query = select(Doctor.doctor_id, Profile.full_name).join(Profile, Doctor.user_id == Profile.user_id).where(
                        Doctor.hospital_id == hospital_id)
                else:
                    return {'success': False, 'message': 'Neither specialization id nor hospital id was provided'}
                
                result = await session.execute(query)
                doctors_data = result.mappings().all()

                if not doctors_data:
                    return {'success': False, 'message': 'No doctor matching given criteria'}
                
                response_data = []
                
                for doctor in doctors_data:
                    current_doctor = {}
                    current_doctor['doctorId'] = doctor['doctor_id']
                    current_doctor['doctorName'] = doctor['full_name']
                
                    response_data.append(current_doctor)
                return {'success': True, 'data': response_data}
            except Exception as e:
                print(traceback.format_exc())
                print(e)
                raise

    async def get_available_slots_service(self, doctor_id: int, appointment_date: datetime):
            async with db.Session() as session:
                try:
                    target_date = appointment_date.date()
                    query = select(Appointment.start_time, Appointment.end_time).where((func.date(Appointment.start_time) == 
                                target_date) & (Appointment.doctor_id == doctor_id))
                    
                    result = await session.execute(query)
                    appointment_time_data = result.mappings().all()

                    response_data = {
                            'booked_slots': [],
                            'available_slots': ['09:00:00', '09:30:00', '10:00:00', '10:30:00', '11:00:00', '11:30:00', 
                                '12:00:00', '12:30:00', '13:00:00', '13:30:00', '14:00:00', '14:30:00', 
                                '15:00:00', '15:30:00', '16:00:00', '16:30:00', '17:00:00']
                    }

                    if appointment_time_data:        
                        for appointment in appointment_time_data:
                            current_appointment = []

                            current_start_time = appointment['start_time'].strftime('%H:%M:%S')
                            current_appointment.append(current_start_time)
                            response_data['available_slots'].remove(current_start_time)
                            
                            total_duration = appointment['end_time'] - appointment['start_time']
                            
                            if (total_duration.total_seconds() / 60) > 30:
                                current_time = appointment['start_time'] + timedelta(minutes=30)
                                
                                while current_time < appointment['end_time']:
                                    current_timestring = current_time.strftime('%H:%M:%S')
                                    
                                    response_data['available_slots'].remove(current_timestring)
                                    current_appointment.append(current_timestring)
                                    
                                    current_time += timedelta(minutes=30)
                            
                            response_data['booked_slots'].append(current_appointment)

                    return {'success': True, 'data': response_data}
                except Exception as e:
                    print(traceback.format_exc())
                    print(e)
                    raise
    
    async def get_available_end_times_service(self, doctor_id: int, appointment_date: datetime, start_time: str):
            async with db.Session() as session:
                try:
                    target_date = appointment_date.date()
                    query = select(Appointment.start_time, Appointment.end_time).where((func.date(Appointment.start_time) == 
                                target_date) & (Appointment.doctor_id == doctor_id))
                    
                    result = await session.execute(query)
                    appointment_time_data = result.mappings().all()

                    response_data = {
                            'booked_slots': [],
                            'available_slots': ['09:00:00', '09:30:00', '10:00:00', '10:30:00', '11:00:00', '11:30:00', 
                                '12:00:00', '12:30:00', '13:00:00', '13:30:00', '14:00:00', '14:30:00', 
                                '15:00:00', '15:30:00', '16:00:00', '16:30:00', '17:00:00']
                    }

                    if appointment_time_data:        
                        for appointment in appointment_time_data:
                            current_appointment = []

                            current_start_time = appointment['start_time'].strftime('%H:%M:%S')
                            current_appointment.append(current_start_time)
                            response_data['available_slots'].remove(current_start_time)
                            
                            total_duration = appointment['end_time'] - appointment['start_time']
                            
                            if (total_duration.total_seconds() / 60) > 30:
                                current_time = appointment['start_time'] + timedelta(minutes=30)
                                
                                while current_time < appointment['end_time']:
                                    current_timestring = current_time.strftime('%H:%M:%S')
                                    
                                    response_data['available_slots'].remove(current_timestring)
                                    current_appointment.append(current_timestring)
                                    
                                    current_time += timedelta(minutes=30)
                            
                            response_data['booked_slots'].append(current_appointment)

                    return {'success': True, 'data': response_data}
                except Exception as e:
                    print(traceback.format_exc())
                    print(e)
                    raise