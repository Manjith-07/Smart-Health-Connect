import React, { useState, useEffect } from 'react';
// Import the necessary components
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Text,
  TouchableOpacity,
  StatusBar,
  Image
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { saveRegistrationData, loadRegistrationData } from '../stores/RegistrationStorage';
// Your FormInput component is still used
import FormInput from '../components/FormInput'; 

export default function Step1_AccountScreen({ navigation }) {
  // --- Your existing state logic remains the same ---
  const [username, setUsername] = useState(__DEV__ ? 'testuser' : '');
  const [email, setEmail] = useState(__DEV__ ? 'test@example.com' : '');
  const [password, setPassword] = useState(__DEV__ ? 'password123' : '');
  
  useEffect(() => {
    const loadData = async () => {
      const savedData = await loadRegistrationData();
      if (savedData) {
        setUsername(savedData.username || (__DEV__ ? 'testuser' : ''));
        setEmail(savedData.email || (__DEV__ ? 'test@example.com' : ''));
        setPassword(savedData.password || (__DEV__ ? 'password123' : ''));
      }
    };
    loadData();
  }, []);

  const handleNext = async () => {
    if (!username || !email || !password) {
      Alert.alert('Please fill all fields.');
      return;
    }
    await saveRegistrationData({ username, email, password });
    navigation.navigate('Step2_PersonalInfo');
  };

  return (
    // Use LinearGradient for the background
    <LinearGradient
      colors={['#1C1E26', '#2A2D3A']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <StatusBar barStyle="light-content" />

        {/* Added Logo and Title for better aesthetics */}
        <Image
          style={styles.logo}
          source={require('../assets/images/smh_icon.png')}
        />
        <Text style={styles.titleText}>Create Your Account</Text>
        
        {/* --- The original structure is retained --- */}
        <FormInput label="Username" value={username} onChangeText={setUsername} autoCapitalize="none" />
        <FormInput label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <FormInput label="Password" value={password} onChangeText={setPassword} secureTextEntry />
        
        {/* --- The Button is replaced with a styled TouchableOpacity --- */}
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>NEXT</Text>
        </TouchableOpacity>

      </ScrollView>
    </LinearGradient>
  );
}

// --- The styles are updated to match the new aesthetic ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 20,
    borderRadius: 60
  },
  titleText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
  },
  nextButton: {
    width: '100%',
    backgroundColor: '#5E5CE6', // The vibrant purple color
    borderRadius: 15,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20, // Add some space above the button
    shadowColor: '#5E5CE6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 8,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});