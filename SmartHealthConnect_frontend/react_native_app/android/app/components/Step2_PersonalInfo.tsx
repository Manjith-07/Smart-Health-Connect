import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
  Text,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import LinearGradient from 'react-native-linear-gradient';

import { saveRegistrationData, loadRegistrationData } from '../stores/RegistrationStorage';
import FormInput from '../components/FormInput';

export default function Step2_PersonalInfoScreen({ navigation }) {
  // State for all possible fields on this screen
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [governmentIdNumber, setGovernmentIdNumber] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [photoBase64, setPhotoBase64] = useState<string | null>(null);
  const [role, setRole] = useState(null);

  // Load any data saved from the previous step
  useEffect(() => {
    const loadData = async () => {
      const savedData = await loadRegistrationData();
      if (savedData) {
        // Set default test data only if there's no saved data
        setFullName(savedData.fullName || 'Jane Doe');
        setDob(savedData.dob || '1995-08-22');
        setGender(savedData.gender || 'Female');
        setPhone(savedData.phone || '9876543210');
        setAddress(savedData.address || '456 Oak Avenue, Springfield');
        setLicenseNumber(savedData.licenseNumber || 'MD4325613');
        setGovernmentIdNumber(savedData.governmentIdNumber || 'HW247312')
        setPhotoUri(savedData.mediaUri || null);
        setPhotoBase64(savedData.media || null);
        setRole(savedData.role || null);
      }
    };
    loadData();
  }, []);

  // --- Image Picker Logic ---
  const handleChoosePhoto = () => {
    Alert.alert(
      "Upload Profile Photo",
      "Choose an option",
      [
        { text: "Select from Gallery", onPress: () => openGallery() },
        { text: "Take Photo", onPress: () => openCamera() },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const commonOptions = {
    mediaType: 'photo' as const,
    includeBase64: true,
    quality: 0.5,
  };

  const openGallery = () => launchImageLibrary(commonOptions, processImageResponse);
  const openCamera = () => launchCamera(commonOptions, processImageResponse);

  const processImageResponse = (response: any) => {
    if (response.didCancel) return;
    if (response.errorCode) return Alert.alert('Image Picker Error', response.errorMessage);
    if (response.assets && response.assets.length > 0) {
      const asset = response.assets[0];
      setPhotoUri(asset.uri);
      setPhotoBase64(asset.base64);
    }
  };
  // --- End Image Picker Logic ---

  const handleNext = async () => {
    // Basic validation for common fields
    if (!fullName || !dob || !gender || !phone) {
      Alert.alert('Validation Error', 'Please fill all required personal fields.');
      return;
    }

    // Role-specific mandatory field validation
    if (role === 'doctor' || role === 'worker') {
      if (!photoBase64) {
        Alert.alert('Validation Error', 'A profile photo is mandatory for doctors and health workers.');
        return;
      }
      if (!licenseNumber) {
        Alert.alert('Validation Error', 'A License or ID Number is mandatory.');
        return;
      }
    }

    // Prepare the data object to save
    const commonData = {
      full_name: fullName,
      dob,
      gender,
      phone,
      mediaUri: photoUri,
      media: photoBase64,
    };

    let finalData;

    if (role === 'patient') {
      finalData = { ...commonData, address };
    } else if (role === 'doctor') {
      finalData = { ...commonData, license_number: licenseNumber };
    } else if (role === 'worker') {
      finalData = { ...commonData, government_id_number: governmentIdNumber }
    } else {
      Alert.alert("Role Error", "Could not determine user role.");
      return; // Stop if role is unknown
    }
    
    await saveRegistrationData(finalData);

    // Navigate to the next appropriate screen
    if (role === 'patient') {
      // Patient flow might go to a different next step or be complete
      Alert.alert("Registration Complete", "Your patient profile has been created.");
      navigation.navigate('Login');
    } else if (role === 'doctor') {
      navigation.navigate('DoctorStep3Screen');
    } else if (role === 'worker') {
      navigation.navigate('WorkerStep3Screen');
    }
  };

  return (
    <LinearGradient
      colors={['#1C1E26', '#2A2D3A']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <StatusBar barStyle="light-content" />
        
        <View style={styles.photoContainer}>
          <Text style={styles.sectionTitle}>Profile Information</Text>
          {(role === 'doctor' || role === 'worker') && (
            <Text style={styles.mandatoryText}>* Profile Photo is required</Text>
          )}
          <TouchableOpacity onPress={handleChoosePhoto} style={styles.imageTouchable}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.profileImage} />
            ) : (
              <View style={styles.placeholderImage}>
                <Text style={styles.placeholderText}>Add Photo</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <FormInput label="Full Name" value={fullName} onChangeText={setFullName} />
        <FormInput label="Date of Birth (YYYY-MM-DD)" value={dob} onChangeText={setDob} />
        <FormInput label="Gender" value={gender} onChangeText={setGender} />
        <FormInput label="Phone Number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        
        {/* Conditionally render Address for patients */}
        {role === 'patient' && (
          <FormInput label="Address (Optional)" value={address} onChangeText={setAddress} />
        )}
        
        {/* Conditionally render License/ID for professionals */}
        {(role === 'doctor') && (
          <FormInput label="License / ID Number" value={licenseNumber} onChangeText={setLicenseNumber} />
        )}

        {(role === 'worker') && (
          <FormInput label="Government ID Number" value={governmentIdNumber} onChangeText={setGovernmentIdNumber} />
        )}
        
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>NEXT</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  mandatoryText: {
    color: '#FFD700', // Gold/yellow color
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 15,
  },
  photoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  imageTouchable: {
    borderRadius: 75,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 8,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#5E5CE6',
  },
  placeholderImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#3A3D4B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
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