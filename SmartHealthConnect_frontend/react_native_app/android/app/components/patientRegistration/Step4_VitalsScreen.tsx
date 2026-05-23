import React, { useState, useEffect } from 'react';
// Import necessary components
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  Switch,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import DropDownPicker from 'react-native-dropdown-picker';

import { saveRegistrationData, loadRegistrationData } from '../../stores/RegistrationStorage';
import FormInput from '../FormInput'; 

export default function Step4_VitalsScreen({ navigation }) {
  // --- State logic remains unchanged ---
  const [height, setHeight] = useState('175');
  const [weight, setWeight] = useState('72');
  const [isSmoker, setIsSmoker] = useState(true);

  const [open, setOpen] = useState(false);
  const [alcohol, setAlcohol] = useState('none');
  const [alcoholOptions, setAlcoholOptions] = useState([
    { label: 'None', value: 'none' },
    { label: 'Socially', value: 'socially' },
    { label: 'Regularly', value: 'regularly' },
  ]);

  useEffect(() => {
    const loadData = async () => {
      const savedData = await loadRegistrationData();
      if (savedData) {
        setHeight(savedData.height_cm?.toString() || '175');
        setWeight(savedData.weight_kg?.toString() || '72');
        setIsSmoker(savedData.is_smoker || false);
        setAlcohol(savedData.alcohol_consumption || 'none');
      }
    };
    loadData();
  }, []);

  const handleNext = async () => {
    await saveRegistrationData({
      height_cm: parseFloat(height) || null,
      weight_kg: parseFloat(weight) || null,
      is_smoker: isSmoker,
      alcohol_consumption: alcohol,
    });
    navigation.navigate('Step5_EmergencyContact');
  };

  return (
    <LinearGradient
      colors={['#1C1E26', '#2A2D3A']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <StatusBar barStyle="light-content" />

        <Text style={styles.titleText}>Vitals & Lifestyle</Text>
        
        <FormInput label="Height (cm)" value={height} onChangeText={setHeight} keyboardType="numeric" />
        <FormInput label="Weight (kg)" value={weight} onChangeText={setWeight} keyboardType="numeric" />
        
        <View style={styles.switchContainer}>
          <Text style={styles.label}>Are you a smoker?</Text>
          <Switch
            trackColor={{ false: "#767577", true: "#82E9AB" }}
            thumbColor={isSmoker ? "#f4f3f4" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={() => setIsSmoker(previousState => !previousState)}
            value={isSmoker}
          />
        </View>

        {/* --- FIX: Applied a new style to this specific label --- */}
        <Text style={[styles.label, styles.dropdownLabel]}>Alcohol Consumption</Text>
        
        <DropDownPicker
          open={open}
          value={alcohol}
          items={alcoholOptions}
          setOpen={setOpen}
          setValue={setAlcohol}
          setItems={setAlcoholOptions}
          placeholder="Select consumption level"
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
        
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>NEXT</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

// --- Stylesheet updated with the new style ---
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
    // Note: The general label has no bottom margin
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  // --- FIX: New style specifically for the dropdown's label ---
  dropdownLabel: {
    marginBottom: 8, // Adds the necessary space above the dropdown
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#3A3D4B',
    borderRadius: 15,
    height: 55,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  dropdown: {
    backgroundColor: '#3A3D4B',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    marginBottom: 20, // This creates space AFTER the dropdown
    borderRadius: 15,
    height: 55,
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
    tintColor: '#5E5CE6',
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