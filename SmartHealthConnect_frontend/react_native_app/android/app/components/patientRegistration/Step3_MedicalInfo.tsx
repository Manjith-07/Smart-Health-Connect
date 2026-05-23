import React, { useState, useEffect } from 'react';
// Import necessary components
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity, // Replaces Button
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import DropDownPicker from 'react-native-dropdown-picker';

import { saveRegistrationData, loadRegistrationData } from '../../stores/RegistrationStorage';
// Assuming FormInput is already styled for the dark theme
import FormInput from '../FormInput'; 

export default function Step3_MedicalInfoScreen({ navigation }) {
  // --- Your state logic remains the same ---
  const [abhaId, setAbhaId] = useState('12-3456-7890-1234');
  const [allergies, setAllergies] = useState('Pollen, Dust Mites');
  const [conditions, setConditions] = useState('Asthma');

  const [open, setOpen] = useState(false);
  const [bloodType, setBloodType] = useState('O+');
  const [bloodTypes, setBloodTypes] = useState([
    { label: 'A+', value: 'A+' }, { label: 'A-', value: 'A-' },
    { label: 'B+', value: 'B+' }, { label: 'B-', value: 'B-' },
    { label: 'AB+', value: 'AB+' }, { label: 'AB-', value: 'AB-' },
    { label: 'O+', value: 'O+' }, { label: 'O-', value: 'O-' },
  ]);

  useEffect(() => {
    const loadData = async () => {
      const savedData = await loadRegistrationData();
      if (savedData) {
        setAbhaId(savedData.abha_id || '12-3456-7890-1234');
        setBloodType(savedData.blood_type || 'O+');
        setAllergies(savedData.allergies || 'Pollen, Dust Mites');
        setConditions(savedData.chronic_conditions || 'Asthma');
      }
    };
    loadData();
  }, []);

  const handleNext = async () => {
    await saveRegistrationData({
      abha_id: abhaId,
      blood_type: bloodType,
      allergies,
      chronic_conditions: conditions,
    });
    navigation.navigate('Step4_Vitals');
  };

  return (
    <LinearGradient
      colors={['#1C1E26', '#2A2D3A']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <StatusBar barStyle="light-content" />

        <Text style={styles.titleText}>Medical Information</Text>
        
        <FormInput
          label="ABHA ID (Optional)"
          value={abhaId}
          onChangeText={setAbhaId}
        />
        
        <Text style={styles.label}>Blood Type</Text>
        <DropDownPicker
          open={open}
          value={bloodType}
          items={bloodTypes}
          setOpen={setOpen}
          setValue={setBloodType}
          setItems={setBloodTypes}
          placeholder="Select Blood Type"
          // --- STYLING PROPS FOR DARK THEME ---
          style={styles.dropdown}
          dropDownContainerStyle={styles.dropdownContainer}
          textStyle={styles.dropdownText}
          placeholderStyle={styles.placeholderStyle}
          arrowIconStyle={styles.arrowIcon}
          tickIconStyle={styles.tickIcon}
          listMode="SCROLLVIEW"
          zIndex={3000}
          zIndexInverse={1000}
        />

        <FormInput
          label="Known Allergies (Optional)"
          value={allergies}
          onChangeText={setAllergies}
          placeholder="e.g., Peanuts, Pollen"
        />
        <FormInput
          label="Chronic Conditions (Optional)"
          value={conditions}
          onChangeText={setConditions}
          placeholder="e.g., Diabetes, Hypertension"
        />
        
        {/* Replaced Button with styled TouchableOpacity */}
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>NEXT</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

// --- All styles updated for the new aesthetic ---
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
  label: {
    marginBottom: 8,
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  dropdown: {
    backgroundColor: '#3A3D4B',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    marginBottom: 20,
    borderRadius: 15, // Match FormInput style
    height: 55, // Match FormInput style
  },
  dropdownContainer: {
    backgroundColor: '#3A3D4B',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderRadius: 15,
  },
  dropdownText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  placeholderStyle: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 16,
  },
  arrowIcon: {
    tintColor: 'rgba(255, 255, 255, 0.7)',
  },
  tickIcon: {
    tintColor: '#5E5CE6', // Primary action color
  },
  nextButton: {
    width: '100%',
    backgroundColor: '#5E5CE6',
    borderRadius: 15,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});