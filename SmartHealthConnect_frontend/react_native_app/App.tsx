/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { Alert, Platform, StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeStack from './android/app/navigation/adminNavigation/HomeStack';
import LoginScreen from './android/app/components/LoginScreen';
import RegistrationOptions from './android/app/components/RegistrationOptions';
import Step1_AccountScreen from './android/app/components/Step1_AccountScreen';
import Step2_PersonalInfoScreen from './android/app/components/Step2_PersonalInfo';
import Step3_MedicalInfoScreen from './android/app/components/patientRegistration/Step3_MedicalInfo';
import Step4_VitalsScreen from './android/app/components/patientRegistration/Step4_VitalsScreen';
import Step5_EmergencyContactScreen from './android/app/components/patientRegistration/Step5_EmergencyContactScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BASE_URL } from './android/app/api/apiconfig';
import DoctorStep3Screen from './android/app/components/doctorRegistrationFlow/DoctorStep3Screen';
import WorkerStep3Screen from './android/app/components/workerRegistrationFlow/WorkerStep3Screen';
import PatientTabNavigator from './android/app/navigation/patientNavigation/PatientTabNavigator';
import { useEffect } from 'react';
import messaging from '@react-native-firebase/messaging';
import FlashMessage, { showMessage } from "react-native-flash-message";
import { navigationRef, navigate } from './android/app/services/NavigationService';
import VisitConfirmationScreen from './android/app/screens/patient/more/requestHealthWorker/VisitConfirmationScreen';
import RescheduleVisitScreen from './android/app/screens/patient/more/requestHealthWorker/RescheduleVisitScreen';
import { EventRegister } from 'react-native-event-listeners';
import { AutocompleteDropdownContextProvider } from 'react-native-autocomplete-dropdown';


import DoctorTabNavigator from './android/app/navigation/doctorNavigation/DoctorTabNavigator';
import DebugNavigation from './android/app/components/DebugNavigation';
import TestAuth from './android/app/components/TestAuth';
import SessionDebug from './android/app/components/SessionDebug';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

const Stack = createNativeStackNavigator();

function PatientRegistrationFlow() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Step3_MedicalInfo" component={Step3_MedicalInfoScreen} options={{ title: 'Step 3: Medical Info' }} />
      <Stack.Screen name="Step4_Vitals" component={Step4_VitalsScreen} options={{ title: 'Step 4: Vitals & Lifestyle' }} />
      <Stack.Screen name="Step5_EmergencyContact" component={Step5_EmergencyContactScreen} options={{ title: 'Step 5: Emergency Contact' }} />
    </Stack.Navigator>
  );
}

function RootStack({ setIsLoggedIn, setShouldLogOut, shouldLogOut}) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
      <Stack.Screen 
        name="RegistrationOptions" 
        component={RegistrationOptions} />
      <Stack.Screen 
        name="Step1_Account" 
        component={Step1_AccountScreen} 
        options={{ title: 'Step 1: Account Info' }} />
      <Stack.Screen 
        name="Step2_PersonalInfo" 
        component={Step2_PersonalInfoScreen} 
        options={{ title: 'Step 2: Personal Info' }} />
      <Stack.Screen 
        name="DoctorStep3Screen" 
        component={DoctorStep3Screen} />
      <Stack.Screen 
      name="WorkerStep3Screen" 
      component={WorkerStep3Screen} /> 
      <Stack.Screen 
          name="PatientRegistrationFlow" 
          component={PatientRegistrationFlow} />
      <Stack.Screen 
        name="Login" 
        //component={LoginScreen} 
      >
        {props => <LoginScreen {...props} setIsLoggedIn={setIsLoggedIn} setShouldLogOut={setShouldLogOut} shouldLogOut={shouldLogOut}/>}
      </Stack.Screen>
      <Stack.Screen 
        name="AdminStack" 
        component={HomeStack} />
      {/* <Stack.Screen 
        name="PatientHomeStack" 
        component={PatientHomeStack} /> */}
      <Stack.Screen 
        name="PatientTabNavigator" 
        component={PatientTabNavigator} />
      <Stack.Screen 
        name="VisitConfirmation" 
        component={VisitConfirmationScreen} 
        options={{ presentation: 'modal' }} />
      <Stack.Screen 
        name="RescheduleVisit" 
        component={RescheduleVisitScreen} 
        options={{ presentation: 'modal' }} />
      <Stack.Screen  
        name="DoctorTabNavigator" 
        component={DoctorTabNavigator} />
      <Stack.Screen 
        name="DebugNavigation" 
        component={DebugNavigation} />
      <Stack.Screen 
        name="TestAuth" 
        component={TestAuth} />
      <Stack.Screen 
        name="SessionDebug" 
        component={SessionDebug} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [shouldLogOut, setShouldLogOut] = React.useState(false);

   const handleNotificationNavigation = (data: { [key: string]: string } | undefined) => {
    if (data) {
      navigate('VisitConfirmation', { visitDetails: data });
    }
  };

  useEffect(() => {
    // --- THIS LISTENER HANDLES THE RACE CONDITION ---
    // It listens for events fired by the background handler.
    const listener = EventRegister.addEventListener('backgroundNotification', (data) => {
      console.log('Received backgroundNotification event in running app:', data);
      handleNotificationNavigation(data);
    });

    // Foreground messages (when app is open and active)
    const onMessageUnsubscribe = messaging().onMessage(async remoteMessage => {
      // ... your showMessage logic for foreground ...
    });

    // User taps notification to open app from background
    const onNotificationOpenedUnsubscribe = messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('App opened from background by notification tap:', remoteMessage);
      handleNotificationNavigation(remoteMessage.data);
    });

    // Cleanup listeners when the component unmounts
    return () => {
      EventRegister.removeEventListener(listener as string);
      onMessageUnsubscribe();
      onNotificationOpenedUnsubscribe();
    };
  }, []);


  useEffect(() => {
    // Listener for when a notification is received while the app is in the foreground
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      //Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
      const { notification, data } = remoteMessage;
      
      if (!data || !notification) {
        return;
      }

      if (notification) {
        // Show a toast/flash message
        showMessage({
          message: notification.title || "New Notification",
          description: notification.body,
          type: "info", // Can be "success", "info", "warning", "danger"
          duration: 7000, // 7 seconds
          icon: "info",
          onPress: () => {
            // This function runs when the user taps the toast
            console.log("Toast pressed. Navigating...");
            navigate('VisitConfirmation', { visitDetails: data });
          },
        });
      }
    });

    // Listener for when a user taps a notification that opened the app from the background
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('Notification caused app to open from background state:', remoteMessage.notification);
      // Here you would navigate to the relevant screen, e.g., the visit details
      // if (remoteMessage.data.screen === 'VisitDetails') {
      //   navigation.navigate('VisitDetails', { visitId: remoteMessage.data.visitId });
      // }
    });

    // Check if the app was opened from a quit state by a notification
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log('Notification caused app to open from quit state:', remoteMessage.notification);
        }
      });

    return unsubscribe;
  }, []);
  
  const refreshToken = async (sessionStr: string) => {
      try {
          const session = JSON.parse(sessionStr);
          const current_refresh_token = session.refresh_token;

          if (!current_refresh_token) {
              console.warn("No refresh token available");
              setShouldLogOut(true);
              return;
          }

          const refresh_data = {
            refresh_token: current_refresh_token
          }

          const res = await axios.post(`${BASE_URL}/auth/refresh`, refresh_data, {
              headers: { "Content-Type": "application/json" }
          });

          if (res.status !== 200) {
              //throw new Error('Failed to refresh token');
              console.error('Failed to refresh token', res.statusText);
              setShouldLogOut(true);
              return;
          }

          const data = await res.data;
          
          session.access_token = data.access_token;
          session.refresh_token = data.refresh_token;

          await AsyncStorage.setItem('userSession', JSON.stringify(session));
          // useUserStore.getState().setUser(session);
  } catch (err) {
          console.error("Auto refresh failed", err);
          setShouldLogOut(true);
          // Optional: logout or show error
      }
  }
  
  React.useEffect(() => {
      if (isLoggedIn) {
          const interval = setInterval(async () => {
              console.log("Auto-refresh token every 1 minutes");
              const sessionStr = await AsyncStorage.getItem("userSession");
              if (sessionStr) {
                  refreshToken(sessionStr);
              } else {
        setIsLoggedIn(false);
      }
          }, 14 * 60 * 1000); // 14 minutes

          return () => clearInterval(interval);
      }
  }, [isLoggedIn]);

  return (
    <AutocompleteDropdownContextProvider>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer ref={navigationRef}>
          <RootStack setIsLoggedIn={setIsLoggedIn} setShouldLogOut={setShouldLogOut} shouldLogOut={shouldLogOut}/>
          </NavigationContainer>
        <FlashMessage position="top" />
      </QueryClientProvider>
    </AutocompleteDropdownContextProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

// export default App;
