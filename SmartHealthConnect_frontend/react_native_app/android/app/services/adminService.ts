import axios from "axios";
import { Alert } from "react-native";
import { BASE_URL } from "../api/apiconfig";
import { apiWithRefresh, getCurrentAccessToken, refreshToken } from "../utils/refreshWrapper";
import { handleError } from "../utils/handleError";


export const applciationCountService = async (navigation) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                return axios.get(`${BASE_URL}/admin/get_application_count`, {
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

// This simulates fetching data from your API.
// In a real app, this would use axios to call your backend.

const MOCK_APPLICATIONS = [
  {
    id: '1',
    fullName: 'Dr. Evelyn Reed',
    photoUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    hospitalName: 'General Hospital of Greater City',
    qualification: 'MD, Cardiology',
  },
  {
    id: '2',
    fullName: 'Dr. Marcus Chen',
    photoUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    hospitalName: 'Sunrise Valley Medical Center',
    qualification: 'MBBS, Orthopedics',
  },
  {
    id: '3',
    fullName: 'Dr. Aisha Khan',
    photoUrl: 'https://randomuser.me/api/portraits/women/67.jpg',
    hospitalName: 'City Central Clinic',
    qualification: 'MD, Pediatrics',
  },
  {
    id: '4',
    fullName: 'Dr. Ben Carter',
    photoUrl: 'https://randomuser.me/api/portraits/men/46.jpg',
    hospitalName: 'Westside Regional Hospital',
    qualification: 'DO, Neurology',
  },
];

const MOCK_APPLICATIONS_DETAILS = [
  {
    id: '1',
    fullName: 'Dr. Evelyn Reed',
    dob: '1985-05-22',
    gender: 'Female',
    phone: '+1 (555) 123-4567',
    email: 'evelyn.reed@med.com',
    photoUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    photoRef: 'gridfs_id_for_evelyn', // The GridFS reference
    licenseNumber: 'MD-12345-US',
    specializationName: 'Cardiology', // Has a specialization
    hospitalId: 'HOS-001',
    hospitalName: 'General Hospital of Greater City',
    experienceYears: 15,
    qualification: 'MD, PhD in Cardiology',
  },
  {
    id: '2',
    fullName: 'Dr. Marcus Chen',
    dob: '1990-11-10',
    gender: 'Male',
    phone: '+1 (555) 987-6543',
    email: 'marcus.chen@health.org',
    photoUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    photoRef: 'gridfs_id_for_marcus',
    licenseNumber: 'MBBS-67890-UK',
    specializationName: null, // Does NOT have a specialization
    hospitalId: 'HOS-002',
    hospitalName: 'Sunrise Valley Medical Center',
    experienceYears: 8,
    qualification: 'MBBS, General Practice',
  },
  // Add more mock data as needed
];

export const getDoctorApplicationsBasicInfo = async (navigation) => {
	try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                return axios.get(`${BASE_URL}/admin/get_doctor_applications_basic_info`, {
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

export const getDoctorApplicationDetails = async (navigation, applicationId) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                return axios.get(`${BASE_URL}/admin/get_doctor_application_details/${applicationId}`, {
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

export const approveDoctorApplication = async (navigation, applicationId) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
       
                return axios.post(`${BASE_URL}/admin/approve_doctor_application/${applicationId}`, {}, {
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

export const rejectDoctorApplication = async (navigation, applicationId) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
      
                return axios.post(`${BASE_URL}/admin/reject_doctor_application/${applicationId}`, {}, {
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

export const getWorkerApplicationsBasicInfo = async (navigation) => {
	try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                return axios.get(`${BASE_URL}/admin/get_worker_applications_basic_info`, {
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

export const getWorkerApplicationDetails = async (navigation, applicationId) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                return axios.get(`${BASE_URL}/admin/get_worker_application_details/${applicationId}`, {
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

export const approveWorkerApplication = async (navigation, applicationId) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
         
                return axios.post(`${BASE_URL}/admin/approve_worker_application/${applicationId}`, {}, {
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

export const rejectWorkerApplication = async (navigation, applicationId) => {
  try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
            
                return axios.post(`${BASE_URL}/admin/reject_worker_application/${applicationId}`, {}, {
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

// export const getDoctorApplicationsBasicInfo = async (navigation): Promise<any[]> => {
//   // Simulate a network delay
//   return new Promise(resolve => {
//     setTimeout(() => {
//       resolve(MOCK_APPLICATIONS);
//     }, 1500); // 1.5 second delay
//   });
// };

// export const getDoctorApplicationDetails = async (applicationId: string): Promise<any> => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const application = MOCK_APPLICATIONS_DETAILS.find(app => app.id === applicationId);
//       if (application) {
//         resolve(application);
//       } else {
//         reject(new Error("Application not found."));
//       }
//     }, 1000); // Simulate network delay
//   });
// };