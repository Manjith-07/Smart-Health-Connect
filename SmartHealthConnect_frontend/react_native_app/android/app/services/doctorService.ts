import axios from "axios";
import { BASE_URL } from "../api/apiconfig";
import { apiWithRefresh, getCurrentAccessToken, refreshToken } from "../utils/refreshWrapper";
import { handleError } from "../utils/handleError";

export const getHomeScreenDataService = async (navigation, doctorId: number) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/doctor/get_home_screen_data/${doctorId}`, {
                    headers: {
                        Authorization: `Bearer ${access_token}` 
                    },
                });
            }, 
            refreshToken,
            navigation
        );

        return response.data;
    } catch (error: any) {
        handleError(error);
    }
};

export const getAppointmentsDetailsService = async (navigation, doctorId: number, url: string) => {
    try {
        console.log(`${BASE_URL}/doctor/get_appointments_details/${doctorId}${url}`);
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/doctor/get_appointments_details/${doctorId}${url}`, {
                    headers: {
                        Authorization: `Bearer ${access_token}` 
                    }
                });
            }, 
            refreshToken,
            navigation
        );

        return response.data;
    } catch (error: any) {
        handleError(error);
    }
};

export const getCollectionEtagService = async (navigation: any, doctorId: number) => {
    try {
        const eTag = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                const response = await axios.get(`${BASE_URL}/doctor/get_appointments_details/${doctorId}?method=HEAD`, {
                    headers: {
                        Authorization: `Bearer ${access_token}` 
                    }
                });
                console.log(response.headers['etag']);
                return response.headers['etag'];
            }, 
            refreshToken,
            navigation
        );
        return eTag;
    } catch (error: any) {
        handleError(error);
    }
};

export const getPatientsBasicDetailsService = async (navigation: any, doctorId: number, url: string) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/doctor/get_patients_basic_details/${doctorId}${url}`, {
                    headers: {
                        Authorization: `Bearer ${access_token}` 
                    }
                });
            }, 
            refreshToken,
            navigation
        );

        return response.data;
    } catch (error: any) {
        handleError(error);
    }
};

export const getPatientDetailsService = async (navigation: any, patientId: number) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/doctor/get_patient_details/${patientId}`, {
                    headers: {
                        Authorization: `Bearer ${access_token}` 
                    }
                });
            }, 
            refreshToken,
            navigation
        );

        return response.data;
    } catch (error: any) {
        handleError(error);
    }
};

export const getMedicineDetailsService = async (navigation: any) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/doctor/get_medicine_details`, {
                    headers: {
                        Authorization: `Bearer ${access_token}` 
                    }
                });
            }, 
            refreshToken,
            navigation
        );

        return response.data;
    } catch (error: any) {
        handleError(error);
    }
};

export const savePrescriptionDetailsService = async (navigation: any, prescriptionData: any) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.post(`${BASE_URL}/doctor/save_prescription_details`, prescriptionData, {
                    headers: {
                        Authorization: `Bearer ${access_token}` 
                    }
                });
            }, 
            refreshToken,
            navigation
        );

        return response.data;
    } catch (error: any) {
        handleError(error);
    }
};

export const saveAppointmentNotesService = async (navigation: any, notesData: any) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.post(`${BASE_URL}/doctor/save_appointment_notes`, notesData, {
                    headers: {
                        Authorization: `Bearer ${access_token}` 
                    }
                });
            }, 
            refreshToken,
            navigation
        );

        return response.data;
    } catch (error: any) {
        handleError(error);
    }
};

export const getDoctorDashboard = async () => {
    try {
        // return await hardcodedGetDataService('doctor');
        return {
            profile: {
                fullName: "Dr. Sarah Johnson",
                doctorId: "DOC001",
                specialization: "Cardiology",
                hospital: "City General Hospital",
                photoUrl: null
            },
            todayAppointments: {
                total: 8,
                completed: 3,
                pending: 5,
                nextAppointment: {
                    patientName: "John Doe",
                    time: "14:30",
                    type: "Consultation"
                }
            },
            nextPatient: {
             name: "John Doe",
             age: 45,
             gender: "Male",
             reason: "Chest pain and shortness of breath",
             vitals: {
               bloodPressure: "140/90",
               temperature: "98.6°F",
               heartRate: "85 bpm"
             },
             appointmentTime: "14:30"
            },
            analytics: {
                weeklyPatients: 45,
                avgConsultationTime: 25,
                satisfactionRate: 4.8
            }
        };
    } catch (error: any) {
        console.error('Error fetching doctor dashboard:', error);
        // Fallback to mock data if hardcoded service fails
    }
};

export const getDoctorAppointments = async () => {
    try {
        // Return mock appointments data
        return [
            {
                id: 1,
                patientName: "John Doe",
                patientId: "PAT001",
                time: "09:00",
                date: "2024-01-15",
                type: "Consultation",
                status: "scheduled",
                notes: "Follow-up appointment"
            },
            {
                id: 2,
                patientName: "Jane Smith",
                patientId: "PAT002",
                time: "10:30",
                date: "2024-01-15",
                type: "Emergency",
                status: "in-progress",
                notes: "Chest pain symptoms"
            },
            {
                id: 3,
                patientName: "Mike Johnson",
                patientId: "PAT003",
                time: "14:00",
                date: "2024-01-15",
                type: "Teleconsultation",
                status: "completed",
                notes: "Regular checkup"
            }
        ];
    } catch (error: any) {
        console.error('Error fetching doctor appointments:', error);
        throw error;
    }
};

export const updateAppointmentStatus = async (appointmentId: number, status: string) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.put(`${BASE_URL}/doctor/appointments/${appointmentId}/status`, {
                    status: status
                }, {
                    headers: {
                        Authorization: `Bearer ${access_token}`,
                        'Content-Type': 'application/json'
                    }
                });
            }, 
            refreshToken
        );
        
        return response.data;
    } catch (error: any) {
        handleError(error);
        throw error;
    }
};

export const getDoctorProfile = async () => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/doctor/profile`, {
                    headers: {
                        Authorization: `Bearer ${access_token}` 
                    }
                });
            }, 
            refreshToken
        );
        
        return response.data;
    } catch (error: any) {
        handleError(error);
        throw error;
    }
};

export const updateDoctorProfile = async (profileData: any) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.put(`${BASE_URL}/doctor/profile`, profileData, {
                    headers: {
                        Authorization: `Bearer ${access_token}`,
                        'Content-Type': 'application/json'
                    }
                });
            }, 
            refreshToken
        );
        
        return response.data;
    } catch (error: any) {
        handleError(error);
        throw error;
    }
};

export const getDoctorAnalytics = async (period: string = 'week') => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/doctor/analytics?period=${period}`, {
                    headers: {
                        Authorization: `Bearer ${access_token}` 
                    }
                });
            }, 
            refreshToken
        );
        
        return response.data;
    } catch (error: any) {
        handleError(error);
        throw error;
    }
};
