import { Alert, Linking, PermissionsAndroid, Platform } from 'react-native';

/**
 * Requests camera, storage (Android < 11), and location permissions.
 * Shows alerts if any permission is permanently denied.
 */
export const Permission = async (): Promise<{
    storageGranted: boolean;
    cameraGranted: boolean;
    micGranted: boolean;
    locationGranted: boolean;
    notificationGranted: boolean;
}> => {
    if (Platform.OS !== 'android') {
        // console.log('Permissions are only required on Android');
        return {
            storageGranted: true,
            cameraGranted: true,
            micGranted: true,
            locationGranted: true,
            notificationGranted: true,
        };
    }

    try {
        const androidVersion = Platform.Version;
        let storageGranted = true;

        // 1. STORAGE PERMISSION (only for Android < 11)
        if (androidVersion < 30) {
            storageGranted = await handleStoragePermissions();
        }

        // 2. CAMERA PERMISSION
        const cameraGranted = await handleCameraPermission();

        // 3. MIC PERMISSION
        const micGranted = await handleMicPermission();

        // 4. LOCATION PERMISSION
        const locationGranted = await handleLocationPermission();

        // 5. NOTIFICATION PERMISSION
        const notificationGranted = await handleNotificationPermission();

        return {
            storageGranted,
            cameraGranted,
            micGranted,
            locationGranted,
            notificationGranted
        };
    } catch (error) {
        // console.warn('Permission error:', error);
        return {
            storageGranted: false,
            cameraGranted: false,
            micGranted: false,
            locationGranted: false,
            notificationGranted: false
        };
    }
};

// ======================
// Helper Functions
// ======================

const handleStoragePermissions = async (): Promise<boolean> => {
    try {
        const granted = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        ]);

        const readGranted =
            granted['android.permission.READ_EXTERNAL_STORAGE'] ===
            PermissionsAndroid.RESULTS.GRANTED;
        const writeGranted =
            granted['android.permission.WRITE_EXTERNAL_STORAGE'] ===
            PermissionsAndroid.RESULTS.GRANTED;

        if (!readGranted || !writeGranted) {
            if (
                granted['android.permission.READ_EXTERNAL_STORAGE'] ===
                PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN
            ) {
                showPermissionBlockedAlert('Storage');
            }
            return false;
        }

        return true;
    } catch (error) {
        // console.warn('Storage permission error:', error);
        return false;
    }
};

const handleCameraPermission = async (): Promise<boolean> => {
    try {
        const rationale = {
            title: 'Camera Permission',
            message: 'The app needs camera access to take pictures.',
            buttonPositive: 'Allow',
        };

        const result = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA,
            rationale
        );

        if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
            showPermissionBlockedAlert('Camera');
            return false;
        }

        return result === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
        // console.warn('Camera permission error:', error);
        return false;
    }
};

const handleMicPermission = async (): Promise<boolean> => {
    try {
        const rationale = {
            title: 'Microphone Permission',
            message: 'The app needs access to your microphone for voice input.',
            buttonPositive: 'Allow',
        };

        const result = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        ]);

        const micGranted =
            result['android.permission.RECORD_AUDIO'] ===
            PermissionsAndroid.RESULTS.GRANTED;

        if (!micGranted) {
            if (
                result['android.permission.RECORD_AUDIO'] ===
                PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN
            ) {
                showPermissionBlockedAlert('Microphone');
            }
            return false;
        }

        return true;
    } catch (error) {
        // console.warn('Microphone permission error:', error);
        return false;
    }
};

const handleLocationPermission = async (): Promise<boolean> => {
    try {
        const rationale = {
            title: 'Location Permission',
            message: 'The app needs access to your location for tagging reports.',
            buttonPositive: 'Allow',
        };

        const result = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
            PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
        ]);

        const fineLocationGranted =
            result['android.permission.ACCESS_FINE_LOCATION'] ===
            PermissionsAndroid.RESULTS.GRANTED;
        const coarseLocationGranted =
            result['android.permission.ACCESS_COARSE_LOCATION'] ===
            PermissionsAndroid.RESULTS.GRANTED;
        const backgroundLocationGranted =
            result['android.permission.ACCESS_BACKGROUND_LOCATION'] ===
            PermissionsAndroid.RESULTS.GRANTED;

        if (!fineLocationGranted || !coarseLocationGranted) {
            if (
                result['android.permission.ACCESS_FINE_LOCATION'] ===
                PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN
            ) {
                showPermissionBlockedAlert('Location');
            }
            return false;
        }

        return true;
    } catch (error) {
        // console.warn('Location permission error:', error);
        return false;
    }
};

const handleNotificationPermission = async (): Promise<boolean> => {
    try {
        const rationale = {
            title: 'Notification Permission',
            message: 'The app needs access to send you notifications.',
            buttonPositive: 'Allow',
        };

        const result = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
            rationale
        );

        if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
            showPermissionBlockedAlert('Notification');
            return false;
        }

        return result === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
        // console.warn('Notification permission error:', error);
        return false;
    }
};

const showPermissionBlockedAlert = (permissionName: string) => {
    Alert.alert(
        `${permissionName} Permission Blocked`,
        `Please enable ${permissionName.toLowerCase()} permission manually from the app settings.`,
        [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]
    );
};