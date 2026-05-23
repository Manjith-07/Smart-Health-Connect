import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

// Your stack navigators for each tab
import PatientHomeStack from './PatientHomeStack';
import AppointmentStack from './AppointmentStack';
import RecordStack from './RecordStack';
import MoreStack from './MoreStack';

const Tab = createBottomTabNavigator();

const PatientTabNavigator = () => {
    // --- REMOVED ---
    // The useTheme hook is no longer needed.
    // const { colors } = useTheme(); 

    return (
        <Tab.Navigator
            initialRouteName="Home"
            screenOptions={{
                tabBarActiveTintColor: '#5E5CE6', 
                tabBarInactiveTintColor: '#999999', 
                
                headerShown: false,

                tabBarStyle: {
                    backgroundColor: '#1C1E26', // Matches your dark theme
                    borderTopColor: '#3A3D4B',   // A subtle top border color
                },
                tabBarShowLabel: true, // Set to false to only show icons
            }}
        >
            <Tab.Screen
                name="Home"
                component={PatientHomeStack}
                options={{
                    tabBarLabel: 'Home', // Explicitly set the label
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="home-variant" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Appointments"
                component={AppointmentStack}
                options={{
                    tabBarLabel: 'Appointments',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="calendar-clock" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Records"
                component={RecordStack}
                options={{
                    tabBarLabel: 'Records',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="file-document" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="More"
                component={MoreStack}
                options={{
                    tabBarLabel: 'More',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="dots-horizontal-circle-outline" color={color} size={size} />
                        // <MaterialCommunityIcons name="menu" color={color} size={size} />
                    ),
                }}
            />
            {/*
            <Tab.Screen
                name="Update"
                component={UpdateStack}
                options={{
                    tabBarLabel: 'Updates',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="bell-ring" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileStack}
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="account-circle" color={color} size={size} />
                    ),
                }}
            /> */}
        </Tab.Navigator>
    );
};

export default PatientTabNavigator;