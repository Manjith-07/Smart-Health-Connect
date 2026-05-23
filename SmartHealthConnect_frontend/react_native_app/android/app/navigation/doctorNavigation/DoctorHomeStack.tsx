import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DoctorHomeScreen from '../../screens/doctor/DoctorHomeScreen';

const Stack = createNativeStackNavigator();

const DoctorHomeStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="DoctorHome" component={DoctorHomeScreen} />
        </Stack.Navigator>
    );
};

export default DoctorHomeStack;
