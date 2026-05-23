import { Platform } from 'react-native';
import { isEmulatorSync } from 'react-native-device-info';
import { DEV_NETWORK_IP, DEV_API_PORT, PROD_API_URL } from '@env';

//const isDevelopment = process.env.NODE_ENV === 'development';

const isAnEmulator = isEmulatorSync();

const devEmulatorURL = Platform.select({
  ios: `http://localhost:${DEV_API_PORT}`,
  android: `http://10.0.2.2:${DEV_API_PORT}`,
});

const devDeviceURL = `http://192.168.1.3:${DEV_API_PORT}`;

export const BASE_URL = isAnEmulator ? devEmulatorURL : devDeviceURL;

// if (isDevelopment) {
//   BASE_URL = isAnEmulator ? devEmulatorURL : devDeviceURL;
//   // If in development, choose URL based on whether it's an emulator or physical device
// } else {
//   // If in production, use the production URL
//   API_BASE_URL = PROD_API_URL;
// }



// export const BASE_URL = 'http://10.0.2.2:8000'; //'http://157.46.11.164:8080'//
//export const BASE_URL = 'http://192.168.1.5:8000';