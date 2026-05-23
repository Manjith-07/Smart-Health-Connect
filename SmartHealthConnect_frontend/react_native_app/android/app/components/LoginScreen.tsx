import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
  StatusBar,
  ActivityIndicator, // Added for loading state
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { loginService } from '../services/authService';
import { useAuthActions } from '../stores/useAuthStore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Permission } from '../utils/Permission';
import { getCurrentSession } from '../utils/refreshWrapper';
import { requestUserPermissionAndToken } from '../utils/notification';

export default function LoginScreen({ navigation, setIsLoggedIn, setShouldLogOut, shouldLogOut }: { 
    navigation: any,
    setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>,
    setShouldLogOut: React.Dispatch<React.SetStateAction<boolean>>,
    shouldLogOut: boolean }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const { login, logout } = useAuthActions();

    const navigatePerRole = (role) => {
    console.log('Navigating for role:', role);
      if (role == 'admin') {
        console.log('Navigating to AdminStack');
          navigation.replace('AdminStack');
      } else if (role == 'patient') {
        console.log('Navigating to PatientTabNavigator');
          navigation.replace('PatientTabNavigator');
    } else if (role == 'doctor') {
        console.log('Navigating to DoctorTabNavigator');
        navigation.replace('DoctorTabNavigator');
    } else if (role == 'health_worker') {
        console.log('Navigating to HealthWorkerTabNavigator'); // You'll need to create this
    } else {
        console.log('Unknown role:', role);
      }
    }

    const checkUserSession = async () => {
          const sessionStr = await AsyncStorage.getItem('auth-session-storage');
          const session = sessionStr ? JSON.parse(sessionStr) : null;
          if (session) {
              navigatePerRole(session.state.role);
            setIsLoggedIn(true);
          } 
    };

    const handlePermisson = async () => {
          const { storageGranted, cameraGranted, micGranted } = await Permission();
          if (storageGranted && cameraGranted && micGranted) {
              console.log('All permissions granted!');
          } else {
              console.log('Some permissions were not granted.');
          }
    };

    useEffect(() => {
        handlePermisson();
        checkUserSession();
    }, []);

    useEffect(() => {
        if (shouldLogOut) {
            logout();
            navigation.replace('Login');
            console.log('Logging out user');
            setIsLoggedIn(false);
            setShouldLogOut(false);
        }
    }, [shouldLogOut]);


  const onLoginPress = async () => {
    try {
        // Basic validation
      if (!username || !password) {
        Alert.alert('Error', 'Please enter both username and password.');
        return;
      }
      
      const trimmedUsername = username.trim();
      const trimmedPassword = password.trim();

      const response = await loginService(trimmedUsername, trimmedPassword);
      if (response['success']) {
        const role = response.data.role;

        login({
            accessToken: response.data.access_token,
            refreshToken: response.data.refresh_token,
            role: response.data.role,
            username: response.data.username,
            tokenType: response.data.token_type,
            id: response.data.id,
            userId: response.data.user_id
        });

        await requestUserPermissionAndToken(navigation, response.data.user_id);

        navigatePerRole(role);
      } 
    } catch (err) {
      Alert.alert(
        'Login failed',
        (err && typeof err === 'object' && 'message' in err)
            ? String((err as { message?: string }).message)
            : 'Something went wrong'
      );
    }
  };

  return (
    // --- MODIFICATION: Replaced View with LinearGradient for background ---
    <LinearGradient
      colors={['#1C1E26', '#2A2D3A']}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />

      {/* --- MODIFICATION: Wrapped Image in a styled container for aesthetics --- */}
      <View style={styles.logoContainer}>
        <Image
          style={styles.logo}
          source={require('../assets/images/smh_icon.png')}
        />
      </View>
      
      {/* --- MODIFICATION: Added a title for better UI --- */}
      <Text style={styles.welcomeText}>Smart Health Connect</Text>

            <View style={styles.inputView}>
                <TextInput
                    style={styles.inputText}
                    placeholder="Username"
                    placeholderTextColor="rgba(255, 255, 255, 0.5)"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    onChangeText={setUsername}
                    value={username}
                />
            </View>
            <View style={styles.inputView}>
                <TextInput
                    secureTextEntry
                    style={styles.inputText}
                    placeholder="Password"
                    placeholderTextColor="rgba(255, 255, 255, 0.5)"
                    onChangeText={setPassword}
                    value={password}
                />
            </View>

            <TouchableOpacity>
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.loginButton} onPress={onLoginPress}>
                <Text style={styles.loginButtonText}>LOGIN</Text>
            </TouchableOpacity>
 
            {/* --- MODIFICATION: Split "Sign up" text for better styling and interaction --- */}
            <View style={styles.signupContainer}>
                <Text style={styles.signupText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('RegistrationOptions')}>
                <Text style={styles.signupLink}>Sign up</Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    borderRadius: 60
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 30,
    textAlign: 'center',
  },
  inputView: {
    width: '100%',
    backgroundColor: '#3A3D4B',
    borderRadius: 15,
    height: 55,
    marginBottom: 20,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  inputText: {
    height: 55,
    color: '#FFFFFF',
    fontSize: 16,
  },
  forgotPasswordText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    alignSelf: 'flex-end',
    marginBottom: 25,
  },
  loginButton: {
    width: '100%',
    backgroundColor: '#5E5CE6', // New primary color
    borderRadius: 15,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5E5CE6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 8,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signupContainer: {
    flexDirection: 'row',
    marginTop: 40,
  },
  signupText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 14,
  },
  signupLink: {
    color: '#5E5CE6',
    fontSize: 14,
    fontWeight: 'bold',
  },
});