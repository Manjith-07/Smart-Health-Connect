import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert, Text, TouchableOpacity, StatusBar, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import DropDownPicker from 'react-native-dropdown-picker';

// Assuming your service imports are correct
import { saveRegistrationData, loadRegistrationData, clearRegistrationData } from '../../stores/RegistrationStorage';
import { getDataService, registrationService } from '../../services/authService'; // Assuming registrationService contains registerDoctor
import FormInput from '../FormInput';

export default function WorkerStep3Screen({ navigation }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // District Dropdown State
  const [distOpen, setDistOpen] = useState(false);
  const [districtId, setDistrictId] = useState(null);
  const [districtItems, setDistrictItems] = useState([]);
  
  const [fieldExperienceInYears, setFieldExperienceInYears] = useState(0);

  const handleNumericInput = (text) => {
    if (/^\d*$/.test(text)) {
      setFieldExperienceInYears(parseInt(text, 10));
    }
  };

  useEffect(() => {
    const fetchDataForDropdowns = async () => {
      try {
        const [districts, savedData] = await Promise.all([
          getDataService(navigation, 'district'),
          loadRegistrationData()
        ]);
        
        // Assuming your API returns snake_case, map to camelCase for consistency if needed
        setDistrictItems(districts.map(d => ({ label: d.districtName, value: d.districtId })));
        
        if (savedData) {
          setDistrictId(savedData.districtId || null);
          setFieldExperienceInYears(savedData.fieldExperienceInYears || 0);
        }
      } catch (error) {
        Alert.alert("Error", "Could not load necessary data for this step.");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDataForDropdowns();
  }, []);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // setExperienceInYears(parseInt(experienceInYears, 10));
      await saveRegistrationData(
      { 
        district_id: districtId,
        field_experience_years: fieldExperienceInYears,
      });
      
      const finalData = await loadRegistrationData();
      
      // Assuming registrationService handles doctor registration
      const response = await registrationService(finalData);
      console.log(finalData);
      await clearRegistrationData();

      if (response.success) {
        Alert.alert("Registration Submitted", "Your application has been sent for verification.", [
          { text: "OK", onPress: () => navigation.navigate('Login') }
        ]);
      } else {
        Alert.alert("Registration failed", "Something went wrong on the server", [
          { text: "OK", onPress: () => navigation.goBack() }
        ]);
      }
      
    } catch (error) {
      Alert.alert("Submission Failed", error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <View style={styles.loadingContainer}><ActivityIndicator size="large" color="#FFFFFF" /></View>;
  }

  return (
    <LinearGradient colors={['#1C1E26', '#2A2D3A']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} nestedScrollEnabled={true}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.titleText}>Affiliation Details</Text>

        <Text style={styles.label}>District name</Text>
        <DropDownPicker
          open={distOpen}
          value={districtId}
          items={districtItems}
          setOpen={setDistOpen}
          setValue={setDistrictId}
          setItems={setDistrictItems}
          placeholder="Select a district"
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
        <FormInput label="Field Experience in Years" value={fieldExperienceInYears} onChangeText={handleNumericInput} 
          keyboardType="numeric" />
        
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={isSubmitting}>
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'SUBMITTING...' : 'SUBMIT APPLICATION'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

// --- All styles updated to match the application's aesthetic ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },
  loadingContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#1C1E26'
  },
  titleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
  },
  label: { 
    fontSize: 16, 
    color: 'rgba(255, 255, 255, 0.9)', 
    fontWeight: '500', 
    marginBottom: 8
  },
  dropdown: {
    backgroundColor: '#3A3D4B',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    marginBottom: 20,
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