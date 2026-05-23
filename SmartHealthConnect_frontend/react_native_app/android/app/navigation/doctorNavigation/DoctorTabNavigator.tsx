import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

// Import all doctor stacks
import DoctorHomeStack from './DoctorHomeStack';
import DoctorAppointmentStack from './DoctorAppointmentStack';
import DoctorPatientsStack from './DoctorPatientsStack';
import DoctorMoreStack from './DoctorMoreStack';

const Tab = createBottomTabNavigator();

const DoctorTabNavigator = () => {
    return (
        <Tab.Navigator
            initialRouteName="Home"
            screenOptions={{
                tabBarActiveTintColor: '#5E5CE6', 
                tabBarInactiveTintColor: '#999999', 
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#1C1E26',
                    borderTopColor: '#3A3D4B',
                },
                tabBarShowLabel: true,
            }}
        >
            <Tab.Screen
                name="Home"
                component={DoctorHomeStack}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="home-variant" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Appointments"
                component={DoctorAppointmentStack}
                options={{
                    tabBarLabel: 'Appointments',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="calendar-clock" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Patients"
                component={DoctorPatientsStack}
                options={{
                    tabBarLabel: 'Patients',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="account-group" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="More"
                component={DoctorMoreStack}
                options={{
                    tabBarLabel: 'More',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="dots-horizontal" color={color} size={size} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

export default DoctorTabNavigator;
