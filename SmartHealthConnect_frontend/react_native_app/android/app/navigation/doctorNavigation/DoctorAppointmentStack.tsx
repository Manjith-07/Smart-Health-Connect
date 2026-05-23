import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DoctorAppointmentsScreen from '../../screens/doctor/DoctorAppointmentsScreen';
import TeleconsultationScreen from '../../screens/doctor/TeleconsultationScreen';
import ConsultationSummaryScreen from '../../screens/doctor/ConsultationSummaryScreen';
import VideoCallScreen from '../../screens/videocall/VideoCallScreen';
import PrescribeMedicationScreen from '../../screens/doctor/PrescribeMedicationScreen';
import AddMedicationScreen from '../../screens/doctor/AddMedicationScreen';
import DocumentViewerScreen from '../../screens/patient/records/DocumentViewerScreen';
import ConsultAgainScreen from '../../screens/patient/records/ConsultAgainScreen';
import UploadDocumentScreen from '../../screens/patient/records/UploadDocumentScreen';
import BookAppointmentScreen from '../../screens/patient/BookAppointmentScreen';
import PrescriptionDetailScreen from '../../screens/patient/records/PrescriptionDetailScreen';
import HealthAnalyticsScreen from '../../screens/patient/records/HealthAnalyticsScreen';
import MyDocumentsScreen from '../../screens/patient/records/MyDocumentsScreen';
import AddNotesScreen from '../../screens/doctor/AddNotesScreen';

const Stack = createNativeStackNavigator();

const DoctorAppointmentStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="DoctorAppointments" component={DoctorAppointmentsScreen} />
            <Stack.Screen name="VideoCall" component={VideoCallScreen} />
            <Stack.Screen name="PrescribeMedication" component={PrescribeMedicationScreen} /> 
            <Stack.Screen name="ConsultationSummary" component={ConsultationSummaryScreen} />
            <Stack.Screen name="AddMedication" component={AddMedicationScreen} />
            <Stack.Screen name="AddNotes" component={AddNotesScreen} />

            <Stack.Screen name="MyDocumentsScreen" component={MyDocumentsScreen} />
            <Stack.Screen name="HealthAnalyticsScreen" component={HealthAnalyticsScreen} />
            <Stack.Screen name="PrescriptionDetailScreen" component={PrescriptionDetailScreen} />
            <Stack.Screen name="BookAppointmentScreen" component={BookAppointmentScreen} />
            <Stack.Screen name="UploadDocumentScreen" component={UploadDocumentScreen} />
            <Stack.Screen name="ConsultAgainScreen" component={ConsultAgainScreen} />
            <Stack.Screen name="DocumentViewerScreen" component={DocumentViewerScreen} />
        </Stack.Navigator>
    );
};

export default DoctorAppointmentStack;
