# Login Credentials

This document contains the hardcoded login credentials for testing the Smart Health Connect mobile application.

## Available Users

### 🔧 Admin User
- **Username**: `admin`
- **Password**: `admin123`
- **Role**: System Administrator
- **Features**: Admin dashboard and system management

### 👨‍⚕️ Doctor Users

#### Dr. Sarah Johnson (Cardiology)
- **Username**: `doctor_sarah`
- **Password**: `doctor123`
- **Specialization**: Cardiology
- **Hospital**: City General Hospital

#### Dr. Robert Chen (Neurology)
- **Username**: `doctor_robert`
- **Password**: `doctor123`
- **Specialization**: Neurology
- **Hospital**: City General Hospital

### 👨‍⚕️ Health Worker
- **Username**: `worker_mike`
- **Password**: `worker123`
- **District**: District 1
- **Experience**: 5 years

### 👤 Patient Users

#### John Doe
- **Username**: `patient_john`
- **Password**: `patient123`
- **Blood Type**: O+
- **Emergency Contact**: Jane Doe (Spouse)

#### Jane Smith
- **Username**: `patient_jane`
- **Password**: `patient123`
- **Blood Type**: A+
- **Emergency Contact**: John Smith (Brother)

## How to Use

1. Open the Smart Health Connect mobile app
2. Enter any of the above username/password combinations
3. The app will automatically redirect you to the appropriate interface based on your role:
   - **Admin** → Admin dashboard
   - **Doctor** → Doctor tab with dashboard and appointments
   - **Health Worker** → Health worker interface (needs to be implemented)
   - **Patient** → Patient tab with home and appointments

## Features Available

### Doctor Interface
- ✅ Doctor dashboard with profile
- ✅ Today's appointments overview
- ✅ Weekly analytics
- ✅ Appointments management
- ✅ Patient information display

### Patient Interface
- ✅ Patient dashboard with profile
- ✅ Next appointment information
- ✅ Health worker assignment
- ✅ Appointment booking (existing functionality)

### Admin Interface
- ✅ Admin dashboard (existing functionality)
- ✅ User management
- ✅ System statistics

## Notes

- These are **hardcoded credentials** for development and testing purposes
- No actual backend authentication is required
- All data is mock data stored locally
- The app will work offline with these credentials
- For production, replace with real authentication system

## Troubleshooting

If login fails:
1. Check that you're using the exact username and password (case-sensitive)
2. Ensure the app is properly installed and running
3. Check console logs for any error messages
4. Try restarting the app if issues persist

