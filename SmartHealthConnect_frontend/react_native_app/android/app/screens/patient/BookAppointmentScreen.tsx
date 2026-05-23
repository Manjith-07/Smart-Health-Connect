// screens/patient/appointments/BookAppointmentScreen.tsx
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Geolocation from '@react-native-community/geolocation';
import { Permission } from '../../utils/Permission';

// Assuming you have a type for navigation props
type Props = {
  navigation: any;
};

const handlePermisson = async () => {
    const { locationGranted } = await Permission();
    if (locationGranted) {
        return true;
    } else {
        return false;
    }
};

const BookAppointmentScreen: React.FC<Props> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [lat, setLat] = useState(10.004884422072761);
  const [lon, setLon] = useState(76.28829487116394);

  const handleDetectLocation = async () => {
    // const hasPermission = await handlePermisson(); 
    // if (!hasPermission) {
    //     Alert.alert('Permission Denied', 'Location permission is required.');
    //     return;
    // }

    // Geolocation.getCurrentPosition(
    //     position => {
    //         const { latitude, longitude } = position.coords;
    //         setLat(latitude);
    //         setLon(longitude);
    //     },
    //     error => {
    //         console.log(' getCurrentPosition error:', error.code, error.message);
    //     },
    //     {
    //         enableHighAccuracy: false, // try true if false doesn't work
    //         timeout: 10000,
    //         maximumAge: 1000,
    //     }
    // );
  };

  const handleSearch = () => {
    if (!searchQuery) {
      Alert.alert("Missing Information", "Please enter a specialty or doctor's name to search.");
      return;
    }

    navigation.navigate('DoctorResultsScreen', {
      searchQuery,
      lat,
      lon,
    });
  };

  return (
    <LinearGradient colors={['#1C1E26', '#2A2D3A']} style={styles.container}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.content}>
          <Text style={styles.headerTitle}>Find and Book</Text>
          <Text style={styles.headerSubtitle}>Your Next Doctor's Appointment</Text>

          {/* Search by Specialty or Doctor Name */}
          <View style={styles.inputContainer}>
            <Icon name="magnify" size={24} color="#9CA3AF" style={styles.inputIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search specialty, doctor..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Search by Location */}
          <View style={styles.inputContainer}>
            <Icon name="map-marker-outline" size={24} color="#9CA3AF" style={styles.inputIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Location"
              placeholderTextColor="#9CA3AF"
              value={locationQuery}
              onChangeText={setLocationQuery}
            />
            <TouchableOpacity onPress={handleDetectLocation} style={styles.gpsButton}>
              <Icon name="crosshairs-gps" size={24} color="#5E5CE6" />
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchButtonText}>Find Doctors</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', padding: 24 },
  headerTitle: { fontSize: 32, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center' },
  headerSubtitle: { fontSize: 16, color: 'rgba(255, 255, 255, 0.7)', textAlign: 'center', marginBottom: 40 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3A3D4B',
    borderRadius: 15,
    height: 55,
    paddingHorizontal: 15,
    marginBottom: 16,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
  },
  inputIcon: { marginRight: 10 },
  searchInput: { flex: 1, color: '#FFFFFF', fontSize: 16 },
  gpsButton: { padding: 4 },
  searchButton: {
    backgroundColor: '#5E5CE6',
    borderRadius: 15,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  searchButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});

export default BookAppointmentScreen;