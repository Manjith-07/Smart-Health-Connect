import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DoctorMoreScreen from '../../screens/doctor/DoctorMoreScreen';
import DoctorProfileScreen from '../../screens/doctor/DoctorProfileScreen';
import HospitalInfoScreen from '../../screens/doctor/HospitalInfoScreen';
import NotificationsScreen from '../../screens/doctor/NotificationsScreen';
import SupportScreen from '../../screens/doctor/SupportScreen';

const Stack = createNativeStackNavigator();

const DoctorMoreStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="DoctorMore" component={DoctorMoreScreen} />
            <Stack.Screen name="DoctorProfile" component={DoctorProfileScreen} />
            <Stack.Screen name="HospitalInfo" component={HospitalInfoScreen} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} />
            <Stack.Screen name="Support" component={SupportScreen} />
        </Stack.Navigator>
    );
};

export default DoctorMoreStack;


