/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage'; // --- IMPORT ---
import { EventRegister } from 'react-native-event-listeners'; // --- IMPORT ---

// Register background handler
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);

  const { data } = remoteMessage;

  // --- THIS IS THE KEY LOGIC ---
  if (data) {
    console.log("Storing initial notification data for later...");
    await AsyncStorage.setItem('@initialNotification', JSON.stringify(data));

    EventRegister.emit('backgroundNotification', data);
  }
});

AppRegistry.registerComponent(appName, () => App);
