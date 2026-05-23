import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DoctorPatientsScreen from '../../screens/doctor/DoctorPatientsScreen';
import PatientProfileScreen from '../../screens/doctor/PatientProfileScreen';
import PrescribeMedicationScreen from '../../screens/doctor/PrescribeMedicationScreen';
import AddMedicationScreen from '../../screens/doctor/AddMedicationScreen';

const Stack = createNativeStackNavigator();

const DoctorPatientsStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="DoctorPatients" component={DoctorPatientsScreen} />
            <Stack.Screen name="PatientProfile" component={PatientProfileScreen} />
            <Stack.Screen name="PrescribeMedication" component={PrescribeMedicationScreen} />
            <Stack.Screen name="AddMedication" component={AddMedicationScreen} />
        </Stack.Navigator>
    );
};

export default DoctorPatientsStack;


