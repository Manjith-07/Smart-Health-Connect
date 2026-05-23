import React, { useState, useEffect } from 'react';
// Import necessary components for the new theme
import {
  View,
  Alert,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity, // Replaces Button
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { saveRegistrationData, loadRegistrationData, clearRegistrationData } from '../../stores/RegistrationStorage';
// Assuming your FormInput is already styled for the dark theme
import FormInput from '../FormInput';
// Note: Your original code had `registrationService`, I'm assuming it's correctly imported
import { registrationService } from '../../services/authService'; // Example service name

export default function Step5_EmergencyContactScreen({ navigation }) {
  // --- Your original state and logic are kept exactly the same ---
  const [name, setName] = useState('John Doe');
  const [phone, setPhone] = useState('1234567890');
  const [relation, setRelation] = useState('Spouse');

  useEffect(() => {
    const loadData = async () => {
      const savedData = await loadRegistrationData();
      if (savedData) {
        setName(savedData.emergency_contact_name || 'John Doe');
        setPhone(savedData.emergency_contact_phone || '1234567890');
        setRelation(savedData.emergency_contact_relation || 'Spouse');
      }
    };
    loadData();
  }, []);

  const handleSubmit = async () => {
    if (!name || !phone || !relation) {
      Alert.alert("Validation Error", "Please fill all emergency contact fields.");
      return;
    }

    await saveRegistrationData({
      emergency_contact_name: name,
      emergency_contact_phone: phone,
      emergency_contact_relation: relation,
    });
    
    const finalData = await loadRegistrationData();

    const registrationData = JSON.stringify(finalData);
    await registrationService(registrationData); 

    await clearRegistrationData();
    Alert.alert(
      'Registration Complete',
      'Patient profile has been created.',
      [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
    );
  };

  return (
    // --- The UI is wrapped in the new theme components ---
    <LinearGradient
      colors={['#1C1E26', '#2A2D3A']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <StatusBar barStyle="light-content" />
        
        <Text style={styles.titleText}>Emergency Contact</Text>
        
        <FormInput label="Emergency Contact Name" value={name} onChangeText={setName} />
        <FormInput label="Emergency Contact Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <FormInput label="Relation to Patient" value={relation} onChangeText={setRelation} />
        
        {/* The Button is replaced with a styled TouchableOpacity */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>SUBMIT REGISTRATION</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

// --- The original styles are replaced with the new aesthetic theme ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },
  titleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
  },
  submitButton: {
    width: '100%',
    backgroundColor: '#5E5CE6',
    borderRadius: 15,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#5E5CE6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 8,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});