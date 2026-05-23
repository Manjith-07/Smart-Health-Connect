import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Alert,
  TouchableOpacity, // Replaces Button
  Image, // Added for consistency
} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import LinearGradient from 'react-native-linear-gradient';

import { saveRegistrationData, loadRegistrationData, clearRegistrationData } from '../stores/RegistrationStorage';

export default function DropdownScreen({ navigation }) {
  // State for controlling the dropdown open/close status
  const [open, setOpen] = useState(false);
  // State for storing the selected value from the dropdown
  const [value, setValue] = useState(null);
  // State for the list of items
  const [items, setItems] = useState([
    { label: 'Register as a Patient', value: 'patient' },
    { label: 'Register as a Doctor', value: 'doctor' },
    { label: 'Register as a Health Worker', value: 'worker' },
  ]);

  // Clear any old registration data when this screen is focused
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      clearRegistrationData();
      setValue(null); // Reset dropdown selection
    });

    return unsubscribe;
  }, [navigation]);

  const handleNextPress = async () => {
    if (!value) {
      Alert.alert('Selection Required', 'Please choose a role to continue.');
      return;
    }
    // Save the selected role
    await saveRegistrationData({ role: value });
    // Navigate to the first step of the registration flow
    navigation.navigate('Step1_Account'); 
  };

  return (
    <LinearGradient
      colors={['#1C1E26', '#2A2D3A']}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      
      <Image
        style={styles.logo}
        source={require('../assets/images/smh_icon.png')}
      />
      
      <Text style={styles.title}>Choose Your Role</Text>
      
      <Text style={styles.description}>
        Select the type of account you would like to create.
      </Text>

      {/* The Dropdown Picker Component, now styled for dark theme */}
      <DropDownPicker
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setItems}
        placeholder="Select an account type..."
        // --- STYLING PROPS FOR DARK THEME ---
        style={styles.dropdown}
        containerStyle={{ width: '100%' }}
        dropDownContainerStyle={styles.dropdownContainer}
        textStyle={styles.dropdownText}
        placeholderStyle={styles.placeholderStyle}
        arrowIconStyle={styles.arrowIcon}
        tickIconStyle={styles.tickIcon}
        // --- Z-INDEX TO PREVENT OVERLAP ISSUES ---
        zIndex={3000}
        zIndexInverse={1000}
      />

      {/* --- Replaced Button with styled TouchableOpacity --- */}
      <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
        <Text style={styles.nextButtonText}>NEXT</Text>
      </TouchableOpacity>
      
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1E26', // Fallback color
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 30,
    borderRadius: 60
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 40,
    maxWidth: '90%',
  },
  dropdown: {
    backgroundColor: '#3A3D4B', // Dark input background
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    marginBottom: 20,
  },
  dropdownContainer: {
    backgroundColor: '#3A3D4B',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
  },
  dropdownText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  placeholderStyle: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
  arrowIcon: {
    tintColor: 'rgba(255, 255, 255, 0.7)',
  },
  tickIcon: {
    tintColor: '#5E5CE6',
  },
  nextButton: {
    width: '100%',
    backgroundColor: '#5E5CE6', // The vibrant purple color
    borderRadius: 15,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40, // Space above the button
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