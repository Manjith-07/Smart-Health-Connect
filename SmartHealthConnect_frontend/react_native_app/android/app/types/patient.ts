// types/patient.ts

export interface Profile {
  fullName: string;
  photoUrl?: string; // Optional property
  photoRef: string;
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialization: string;
  date: string; // ISO 8601 date string
  hospitalName: string;
  type: 'teleconsultation' | 'in-person';
}

export interface HealthWorker {
  id: string;
  fullName: string;
  photoUrl: string;
  phone: string;
}

// This type represents the data structure returned by our dashboard API
export interface PatientDashboardData {
  profile: Profile;
  nextAppointment: Appointment | null;
  assignedWorker: HealthWorker | null;
}