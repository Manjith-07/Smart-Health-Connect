import axios from 'axios';
import { BASE_URL } from '../api/apiconfig.ts';
import { PatientDashboardData } from '../types/patient.ts'; // Import the new type
import { handleError } from '../utils/handleError.ts';
import { apiWithRefresh, getCurrentAccessToken, getCurrentSession, getActorId, refreshToken } from '../utils/refreshWrapper.ts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Float, Int32 } from 'react-native/Libraries/Types/CodegenTypes';
import apiClient from '../api/apiClient.ts';

// MOCK_DASHBOARD_DATA should conform to our new type
const MOCK_DASHBOARD_DATA: PatientDashboardData = {
  profile: {
    fullName: 'Jane Doe',
    photoUrl: 'https://randomuser.me/api/portraits/women/75.jpg',
    photoRef: 'gridfs_id_for_jane',
  },
  nextAppointment: {
    id: 'APT-123',
    doctorName: 'Dr. Evelyn Reed',
    specialization: 'Cardiology',
    date: '2025-10-28T14:30:00Z',
    hospitalName: 'General Hospital',
    type: 'teleconsultation',
  },
  assignedWorker: {
    id: 'HW-1',
    fullName: 'Aisha Sharma',
    photoUrl: 'https://randomuser.me/api/portraits/women/78.jpg',
    phone: '+91 98765 43210',
  },
};
import { hardcodedGetDataService } from './hardcodedAuthService';

// export const getHomeScreenDataService = async (patientId: number) => {
//   try {
//         console.log("Fetching home screen data for patient ID:", patientId);
//         const response = await apiClient.get(`/patient/get_home_screen_data/${patientId}`);
//         return response.data;
//     } catch (error: any) {
//         handleError(error);
//     }
// };

// The function now returns a Promise of our specific type
export const getHomeScreenDataService = async (navigation, patientId) => {
  try {
        console.log("Fetching home screen data for patient ID:", patientId);
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                console.log(BASE_URL);
                return axios.get(`${BASE_URL}/patient/get_home_screen_data/${patientId}`, {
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

// export const getHomeScreenDataService = async (): Promise<any[]> => {
//   console.log("Fetching home screen data...");
//   return new Promise(resolve => setTimeout(() => resolve(MOCK_DASHBOARD_DATA), 800));
// };

// The function now returns a Promise of our specific type
export const getPatientDashboard = async (): Promise<any> => {
  try {
    return await hardcodedGetDataService('patient');
  } catch (error) {
    console.error('Error fetching patient dashboard:', error);
    // Fallback to mock data if hardcoded service fails
    return {
      profile: {
        fullName: 'John Doe',
        patientId: 'PAT001',
        completionPercentage: 85,
        photoUrl: null
      },
      nextAppointment: {
        patientName: 'John Doe',
        doctorName: "Dr. Sarah Johnson",
        time: "14:30",
        date: "2024-01-15",
        type: "Consultation"
      },
      healthWorker: {
        name: "Mike Rodriguez",
        phone: "+1234567892",
        district: "District 1"
      }
    };
  }
};



// ... (existing getPatientDashboardData function)

// Note: The data includes 'status' and 'isJoinable' fields to drive the UI
const MOCK_UPCOMING_APPOINTMENTS = [
  {
    id: 'APT-123',
    doctorName: 'Dr. Evelyn Reed',
    specialization: 'Cardiology',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // In 2 days
    hospitalName: 'General Hospital',
    type: 'teleconsultation',
    status: 'booked',
    isJoinable: false, // Not within 5 mins of the appointment
  },
  {
    id: 'APT-456',
    doctorName: 'Dr. Ben Carter',
    specialization: 'Neurology',
    date: new Date(Date.now() + 4 * 60 * 1000).toISOString(), // In 4 minutes
    hospitalName: 'Westside Regional',
    type: 'teleconsultation',
    status: 'booked',
    isJoinable: true, // This one is joinable
  },
];

const MOCK_PAST_APPOINTMENTS = [
  {
    id: 'APT-789',
    doctorName: 'Dr. Marcus Chen',
    specializationName: 'Orthopedics',
    currentDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 1 week ago
    hospitalName: 'Sunrise Valley Medical',
    type: 'in-person',
    status: 'completed',
  },
  {
    id: 'APT-101',
    doctorName: 'Dr. Aisha Khan',
    specialization: 'Pediatrics',
    date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 1 month ago
    hospitalName: 'City Central Clinic',
    type: 'teleconsultation',
    status: 'missed',
  },
];

// export const getUpcomingAppointments = async (): Promise<any[]> => {
//   console.log("Fetching upcoming appointments...");
//   return new Promise(resolve => setTimeout(() => resolve(MOCK_UPCOMING_APPOINTMENTS), 800));
// };

export const getUpcomingAppointments = async (navigation, patientId) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                
                return axios.get(`${BASE_URL}/patient/get_upcoming_appointments_data/${patientId}`, {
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

export const getPastAppointments = async (navigation: any, patientId: string) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                
                return axios.get(`${BASE_URL}/patient/get_past_appointments_data/${patientId}`, {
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

// export const getPastAppointments = async (): Promise<any[]> => {
//   console.log("Fetching past appointments...");
//   return new Promise(resolve => setTimeout(() => resolve(MOCK_PAST_APPOINTMENTS), 1200));
// };

const MOCK_DOCTORS_BY_FILTER = [
  { id: 'DOC-1', name: 'Dr. Evelyn Reed' },
  { id: 'DOC-2', name: 'Dr. Ben Carter' },
];

// In a real app, these would be real API calls
// export const getDoctorsByFilter = async (specId?: number, hospId?: string) => {
//   console.log(`Fetching doctors for specId: ${specId}, hospId: ${hospId}`);
//   return new Promise(resolve => setTimeout(() => resolve(MOCK_DOCTORS_BY_FILTER), 500));
// };

export const getDoctorSearchService = async (navigation: any, searchQuery: string, lat: Float, lon: Float) => {
    try {
        const queryParams = {
            q: searchQuery,
            lat: lat,
            lon: lon,
            radius_km: 25,
            page: 1,
            limit: 10
        };
        
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                
                return axios.get(`${BASE_URL}/patient/doctor_search`, {
                    params: queryParams,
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

export const getFilteredDoctorsService = async (navigation, specializationId, hospitalId) => {
    try {
        const filteringData = {
            'specialization_id': specializationId,
            'hospital_id': hospitalId
        };
        console.log(`Fetching doctors with filters: ${JSON.stringify(filteringData)}`);
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                
                return axios.post(`${BASE_URL}/patient/get_filtered_doctors`, filteringData, {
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

// First, define the types for our data for TypeScript safety.
// If you have a central types file, you can import them from there.
export interface Specialization {
  id: number;
  name: string;
}

export interface Hospital {
  id: string; // Or number
  name: string;
  district?: string;
}


// --- Mock Data Arrays ---

const MOCK_SPECIALIZATIONS: Specialization[] = [
  { id: 1, name: 'Cardiology' },
  { id: 2, name: 'Orthopedics' },
  { id: 3, name: 'Pediatrics' },
  { id: 4, name: 'Neurology' },
  { id: 5, name: 'Dermatology' },
  { id: 6, name: 'General Practice' },
];

const MOCK_HOSPITALS: Hospital[] = [
  { id: 'HOS-001', name: 'General Hospital of Greater City', district: 'Urban Central' },
  { id: 'HOS-002', name: 'Sunrise Valley Medical Center', district: 'Suburban West' },
  { id: 'HOS-003', name: 'Westside Regional Hospital', district: 'Urban West' },
  { id: 'HOS-004', name: 'City Central Clinic', district: 'Urban Central' },
  { id: 'HOS-005', name: 'North Rural Community Health', district: 'Rural North' },
];


/**
 * MOCK FUNCTION
 * Fetches a list of all available specializations.
 * Simulates a network delay of 800ms.
 *
 * @returns {Promise<Specialization[]>} A promise that resolves to an array of specialization objects.
 */
export const getSpecializations = async (): Promise<Specialization[]> => {
  console.log("Fetching MOCK specializations...");
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_SPECIALIZATIONS);
    }, 800); // Simulate an 800ms network delay
  });
};


/**
 * MOCK FUNCTION
 * Fetches a list of all available hospitals.
 * Simulates a network delay of 1200ms.
 *
 * @returns {Promise<Hospital[]>} A promise that resolves to an array of hospital objects.
 */
export const getHospitals = async (): Promise<Hospital[]> => {
  console.log("Fetching MOCK hospitals...");

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_HOSPITALS);
    }, 1200); // Simulate a slightly longer 1.2s delay
  });
};


/**
 * MOCK FUNCTION
 * Simulates an error case for testing UI error states.
 * Uncomment and use this function in your component to test how it handles failures.
 */
export const getHospitalsWithError = async (): Promise<Hospital[]> => {
    console.log("Simulating a FAILED fetch for hospitals...");
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject(new Error("Could not connect to the server to fetch hospitals."));
        }, 1000);
    });
};

// ==============================================================================
// TYPE DEFINITIONS
// Defining the shapes of our data directly in the service file.
// ==============================================================================

export interface Specialization {
  id: number;
  name: string;
}

export interface Hospital {
  id: string;
  name: string;
}

export interface Doctor {
  id: string;
  name: string;
}

// Represents a single start time and its possible end times
export interface AvailabilityBlock {
  startTime: string; // e.g., "09:00:00"
  possibleEndTimes: string[]; // e.g., ["09:30:00", "10:00:00"]
}

// Represents the full API response for a doctor's availability on a given day
export interface AvailabilityResponse {
  availability: AvailabilityBlock[];
  booked_slots: string[];
}

const MOCK_DOCTORS: Doctor[] = [
    { id: 'DOC-1', name: 'Dr. Evelyn Reed (Cardiology)' },
    { id: 'DOC-2', name: 'Dr. Ben Carter (Neurology)' },
    { id: 'DOC-3', name: 'Dr. Marcus Chen (Orthopedics)' },
];

const MOCK_AVAILABILITY: AvailabilityResponse = {
  availability: [
    { startTime: "09:00:00", possibleEndTimes: ["09:30:00", "10:00:00"] },
    { startTime: "09:30:00", possibleEndTimes: ["10:00:00"] },
    // 10:00 to 11:00 is considered booked by the `booked_slots` array
    { startTime: "11:00:00", possibleEndTimes: ["11:30:00", "12:00:00"] },
    { startTime: "11:30:00", possibleEndTimes: ["12:00:00", "12:30:00"] },
    { startTime: "12:00:00", possibleEndTimes: ["12:30:00"] },
    { startTime: "14:00:00", possibleEndTimes: ["14:30:00", "15:00:00"] },
    { startTime: "14:30:00", possibleEndTimes: ["15:00:00"] },
  ],
  booked_slots: ["10:00:00", "10:30:00"],
};


// ==============================================================================
// MOCK SERVICE FUNCTIONS
// These functions simulate API calls and return data matching the types above.
// ==============================================================================


/**
 * MOCK: Fetches the availability object for a given doctor and date.
 */
export const getAvailableTimeSlots = async (doctorId: string, date: string): Promise<AvailabilityResponse> => {
  console.log(`MOCK: Fetching availability for doctor ${doctorId} on ${date}`);
  return new Promise(resolve => setTimeout(() => resolve(MOCK_AVAILABILITY), 1000));
};


export const getAvailableTimeSlotsService = async (navigation, doctorId: string, appointmentDate: string) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/patient/get_available_slots/${doctorId}/${appointmentDate}`, {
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

export const confirmAppointmentService = async (navigation: any, selectedDate: string, doctorId: string, startTime: string, 
  endTime: string, appointmentType: string) => {
    try {
        const patientId = getActorId();
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                const appointmentData = {
                    patient_id: patientId,
                    doctor_id: doctorId,
                    start_time: `${selectedDate}T${startTime}`,
                    end_time: `${selectedDate}T${endTime}`,
                    status: 'booked',
                    type: appointmentType
                };

                return axios.post(`${BASE_URL}/patient/book_appointment`, appointmentData, {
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

export const rescheduleAppointmentService = async (navigation, appointmentId: Int32, newDate: string, newStartTime: string, 
  newEndTime: string) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                const reschedulingData = {
                    appointment_id: appointmentId,
                    start_time: `${newDate}T${newStartTime}`,
                    end_time: `${newDate}T${newEndTime}`
                };

                console.log(`Rescheduling appointment with data: ${JSON.stringify(reschedulingData)}`);

                return axios.put(`${BASE_URL}/patient/reschedule_appointment`, reschedulingData, {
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

export const getAppointmentDetailsForRescheduleService = async (navigation, appointmentId: Int32) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/patient/get_appointment_rescheduling_data/${appointmentId}`, {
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
                 
export const cancelAppointmentService = async (navigation, appointmentId) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                
                return axios.put(`${BASE_URL}/patient/cancel_appointment/${appointmentId}`, {}, {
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

export const getRecordsBasicInfoService = async (navigation, patientId) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/common/get_records_basic_info/${patientId}`, {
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

export const getRecordDetailsService = async (navigation: any, documentId: number) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/common/get_record_details/${documentId}`, {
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

export const getPrescriptionDetailsService = async (navigation: any, prescriptionId: number) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/common/get_prescription_details/${prescriptionId}`, {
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

export const uploadDocumentService = async (navigation: any, formData: FormData) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return await fetch(`${BASE_URL}/common/upload_document`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${access_token}`,
                    },
                    body: formData,
                });
            }, 
            refreshToken,
            navigation
        );
        
        return response;
    } catch (error: any) {
        handleError(error);
    }
};

export const getPatientAddressService = async (navigation: any, patientId: number) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/patient/get_patient_address/${patientId}`, {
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

export const changePatientAddressService = async (navigation: any, patientId: number, newAddress: string) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                const newAddressData = {
                    patient_id: patientId,
                    new_address: newAddress
                }

                return axios.put(`${BASE_URL}/patient/change_patient_address`, newAddressData, {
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

export const addFieldVisitService = async (navigation: any, patientId: number, reason: string, timeWindow: number) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                const fieldVisitData = {
                    patient_id: patientId,
                    reason: reason,
                    time_window: timeWindow
                };

                return axios.post(`${BASE_URL}/patient/add_field_visit`, fieldVisitData, {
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

export const proposeVisitRescheduleService = async (navigation: any, visitId: number, 
    timeWindow: number, patientNotes: string | null) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                const rescheduleVisitData = {
                    visit_id: visitId,
                    time_window: timeWindow,
                    patient_notes: patientNotes
                };

                return axios.put(`${BASE_URL}/patient/propose_visit_reschedule`, rescheduleVisitData, {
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

export const confirmVisitTimeService = async (navigation: any, visitId: number) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.put(`${BASE_URL}/patient/confirm_visit_time/${visitId}`, {}, {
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

export const getActiveVisitsService = async (navigation: any, patientId: number) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/patient/get_active_visits/${patientId}`, {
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

export const getVisitDetailsService = async (navigation: any, visitId: number) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                return axios.get(`${BASE_URL}/patient/get_visit_details/${visitId}`, {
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

export const getProfileDataService = async (navigation: any, userId: number, role: string) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }

                const getProfileData = {
                    user_id: userId,
                    role: role
                }
                return axios.post(`${BASE_URL}/common/get_profile_data`, getProfileData, {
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

/**
 * MOCK: Simulates confirming and booking the appointment.
 */
// export const confirmAppointment = async (bookingDetails: {
//   patientId: string;
//   doctorId: string;
//   date: string;
//   startTime: string;
//   endTime: string;
// }): Promise<{ success: boolean, appointmentId: string }> => {
//   console.log("MOCK: Confirming appointment with details:", bookingDetails);
//   // Simulate a longer delay for a submission action
//   return new Promise(resolve => {
//     setTimeout(() => {
//       resolve({ success: true, appointmentId: `APT-${Math.floor(Math.random() * 900) + 100}` });
//     }, 1500);
//   });
// };