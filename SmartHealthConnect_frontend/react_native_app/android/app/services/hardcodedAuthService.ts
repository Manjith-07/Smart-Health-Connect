import AsyncStorage from '@react-native-async-storage/async-storage';

// Hardcoded user credentials
const HARDCODED_USERS = {
  // Admin user
  'admin': {
    password: 'admin123',
    role: 'admin',
    userData: {
      user_id: 1,
      username: 'admin',
      full_name: 'System Administrator',
      email: 'admin@smarthealthconnect.com',
      phone: '+1234567890',
      role: 'admin'
    }
  },
  
  // Doctor users
  'doctor_sarah': {
    password: 'doctor123',
    role: 'doctor',
    userData: {
      user_id: 2,
      username: 'doctor_sarah',
      full_name: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@hospital.com',
      phone: '+1234567891',
      role: 'doctor',
      specialization: 'Cardiology',
      hospital: 'City General Hospital',
      license_number: 'MD123456',
      experience_years: 8
    }
  },
  
  'doctor_robert': {
    password: 'doctor123',
    role: 'doctor',
    userData: {
      user_id: 3,
      username: 'doctor_robert',
      full_name: 'Dr. Robert Chen',
      email: 'robert.chen@hospital.com',
      phone: '+1234567895',
      role: 'doctor',
      specialization: 'Neurology',
      hospital: 'City General Hospital',
      license_number: 'MD789012',
      experience_years: 12
    }
  },
  
  // Health Worker user
  'worker_mike': {
    password: 'worker123',
    role: 'health_worker',
    userData: {
      user_id: 4,
      username: 'worker_mike',
      full_name: 'Mike Rodriguez',
      email: 'mike.rodriguez@health.gov',
      phone: '+1234567892',
      role: 'health_worker',
      district: 'District 1',
      government_id_number: 'HW789012',
      field_experience_years: 5
    }
  },
  
  // Patient users
  'patient_john': {
    password: 'patient123',
    role: 'patient',
    userData: {
      user_id: 5,
      username: 'patient_john',
      full_name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+1234567893',
      role: 'patient',
      blood_type: 'O+',
      emergency_contact_name: 'Jane Doe',
      emergency_contact_phone: '+1234567894',
      emergency_contact_relation: 'Spouse'
    }
  },
  
  'patient_jane': {
    password: 'patient123',
    role: 'patient',
    userData: {
      user_id: 6,
      username: 'patient_jane',
      full_name: 'Jane Smith',
      email: 'jane.smith@email.com',
      phone: '+1234567896',
      role: 'patient',
      blood_type: 'A+',
      emergency_contact_name: 'John Smith',
      emergency_contact_phone: '+1234567897',
      emergency_contact_relation: 'Brother'
    }
  }
};

// Mock token generation
const generateMockToken = (username: string, role: string) => {
  const mockToken = {
    access_token: `mock_access_token_${username}_${Date.now()}`,
    refresh_token: `mock_refresh_token_${username}_${Date.now()}`,
    token_type: 'bearer',
    expires_in: 3600
  };
  return mockToken;
};

export const hardcodedLoginService = async (username: string, password: string) => {
  try {
    console.log('Attempting hardcoded login for:', username);
    console.log('Available users:', Object.keys(HARDCODED_USERS));
    
    // Check if user exists and password matches
    const user = HARDCODED_USERS[username];
    
    if (!user) {
      console.log('User not found:', username);
      throw new Error('Invalid username or password');
    }
    
    console.log('User found:', user);
    
    if (user.password !== password) {
      console.log('Password mismatch for user:', username);
      throw new Error('Invalid username or password');
    }
    
    // Generate mock tokens
    const tokenData = generateMockToken(username, user.role);
    
    // Store tokens in AsyncStorage
    await AsyncStorage.setItem('access_token', tokenData.access_token);
    await AsyncStorage.setItem('refresh_token', tokenData.refresh_token);
    await AsyncStorage.setItem('user_role', user.role);
    await AsyncStorage.setItem('user_data', JSON.stringify(user.userData));
    
    console.log('Hardcoded login successful for:', username, 'Role:', user.role, 'User data:', user.userData);
    
    return {
      success: true,
      data: {
        ...tokenData,
        user: user.userData
      }
    };
    
  } catch (error) {
    console.error('Hardcoded login error:', error);
    throw error;
  }
};

export const hardcodedGetDataService = async (entity: string) => {
  try {
    const userDataString = await AsyncStorage.getItem('user_data');
    if (!userDataString) {
      throw new Error('No user data found');
    }
    
    const userData = JSON.parse(userDataString);
    
    // Return mock data based on entity type
    switch (entity) {
      case 'patient':
        return {
          profile: {
            fullName: userData.full_name,
            patientId: `PAT${userData.user_id.toString().padStart(3, '0')}`,
            completionPercentage: 85,
            photoUrl: null
          },
          nextAppointment: {
            patientName: userData.full_name,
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
        
             case 'doctor':
         return {
           profile: {
             fullName: userData.full_name,
             doctorId: `DOC${userData.user_id.toString().padStart(3, '0')}`,
             specialization: userData.specialization,
             hospital: userData.hospital,
             photoUrl: null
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
           todayAppointments: {
             total: 8,
             completed: 3,
             pending: 5,
             nextAppointment: {
               patientName: "John Doe",
               time: "14:30",
               type: "Teleconsultation",
               appointmentId: 1
             }
           },
           analytics: {
             weeklyPatients: 45,
             avgConsultationTime: 25,
             satisfactionRate: 4.8
           }
         };
        
      case 'health_worker':
        return {
          profile: {
            fullName: userData.full_name,
            workerId: `HW${userData.user_id.toString().padStart(3, '0')}`,
            district: userData.district,
            experience: userData.field_experience_years
          },
          todayVisits: {
            total: 12,
            completed: 8,
            pending: 4
          },
          analytics: {
            weeklyPatients: 67,
            avgVisitDuration: 20,
            satisfactionRate: 4.6
          }
        };
        
      case 'admin':
        return {
          profile: {
            fullName: userData.full_name,
            adminId: `ADM${userData.user_id.toString().padStart(3, '0')}`,
            role: userData.role
          },
          systemStats: {
            totalUsers: 1250,
            activeDoctors: 45,
            activePatients: 1200,
            pendingApplications: 12
          }
        };
        
      default:
        throw new Error(`Unknown entity type: ${entity}`);
    }
    
  } catch (error) {
    console.error('Hardcoded get data error:', error);
    throw error;
  }
};

export const hardcodedLogoutService = async () => {
  try {
    // Clear all stored data
    await AsyncStorage.multiRemove([
      'access_token',
      'refresh_token',
      'user_role',
      'user_data'
    ]);
    
    console.log('Hardcoded logout successful');
    return { success: true };
    
  } catch (error) {
    console.error('Hardcoded logout error:', error);
    throw error;
  }
};

// Helper function to get current user role
export const getCurrentUserRole = async () => {
  try {
    return await AsyncStorage.getItem('user_role');
  } catch (error) {
    console.error('Error getting user role:', error);
    return null;
  }
};

// Helper function to get current user data
export const getCurrentUserData = async () => {
  try {
    const userDataString = await AsyncStorage.getItem('user_data');
    return userDataString ? JSON.parse(userDataString) : null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};
