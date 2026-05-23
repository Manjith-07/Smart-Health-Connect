# Doctor Tab Navigation

This directory contains the navigation structure for the doctor tab in the Smart Health Connect mobile application.

## Structure

### Files

- `DoctorTabNavigator.tsx` - Main tab navigator for doctor interface
- `DoctorHomeStack.tsx` - Stack navigator for doctor home screens
- `DoctorAppointmentStack.tsx` - Stack navigator for doctor appointment screens

### Tabs

1. **Home** - Doctor dashboard with profile, appointments overview, and analytics
2. **Appointments** - List of all appointments with status management
3. **Patients** - Patient management (TODO: Implement PatientStack)
4. **Profile** - Doctor profile management (TODO: Implement ProfileStack)

## Components

### Doctor Home Components

Located in `../../components/doctorHome/`:

- `DoctorProfilePreview.tsx` - Doctor profile card with specialization and hospital info
- `TodayAppointmentsCard.tsx` - Today's appointments overview with progress
- `AnalyticsCard.tsx` - Weekly analytics with patient count and satisfaction

### Screens

Located in `../../screens/doctor/`:

- `DoctorHomeScreen.tsx` - Main doctor dashboard screen
- `DoctorAppointmentsScreen.tsx` - Appointments management screen

## Features

### Doctor Dashboard
- Profile preview with doctor information
- Today's appointments overview
- Weekly analytics and performance metrics
- Quick access to appointment management

### Appointments Management
- List of all appointments with status indicators
- Appointment details with patient information
- Status updates (scheduled, in-progress, completed, cancelled)
- Action buttons for appointment management

## Styling

The doctor tab follows the same design system as the patient tab:
- Dark theme with gradient backgrounds
- White cards with rounded corners and shadows
- Consistent color scheme (#5E5CE6 primary, #1C1E26 background)
- Material Community Icons for consistent iconography

## API Integration

The doctor tab uses the `doctorService.ts` for API calls:
- `getDoctorDashboard()` - Fetch dashboard data
- `getDoctorAppointments()` - Fetch appointments list
- `updateAppointmentStatus()` - Update appointment status
- `getDoctorProfile()` - Fetch doctor profile
- `updateDoctorProfile()` - Update doctor profile
- `getDoctorAnalytics()` - Fetch analytics data

## TODO

- [ ] Implement PatientStack for patient management
- [ ] Implement ProfileStack for profile management
- [ ] Add appointment scheduling functionality
- [ ] Add patient search and filtering
- [ ] Add prescription management
- [ ] Add teleconsultation features
- [ ] Add notification system for appointments

