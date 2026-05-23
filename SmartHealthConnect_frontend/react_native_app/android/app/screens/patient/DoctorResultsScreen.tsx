// screens/patient/appointments/DoctorResultsScreen.tsx
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, SafeAreaView, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DoctorCard from '../../components/appointments/DoctorCard';
import FilterModal from '../../components/appointments/FilterModal';
import { getDoctorSearchService } from '../../services/patientService'; // Use your search service
import { getCurrentAccessToken } from '../../utils/refreshWrapper';

// Define types for your data
interface Doctor {
  doctorId: string;
  doctorName: string;
  specialization: string;
  hospitalName: string;
  photoRef?: string;
  //rating: number;
  //nextAvailable: string;
  qualification: string;
  experienceYears: number;
  distance: string;
}

const DoctorResultsScreen: React.FC<{ navigation: any, route: any }> = ({ navigation, route }) => {
  const { searchQuery, lat, lon } = route.params;
  const token = getCurrentAccessToken();

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFilterModalVisible, setFilterModalVisible] = useState(false);

  useEffect(() => {
    const fetchDoctors = async () => {
      setIsLoading(true);
      try {
        // --- MOCK API CALL ---
        // Replace with your actual service call
        // console.log(`Searching for: ${searchQuery} near ${locationQuery}`);
        // await new Promise(res => setTimeout(res, 1500)); // Simulate network
        // const mockResults: Doctor[] = [
        //   { doctorId: '1', doctorName: 'Evelyn Reed', specialization: 'Cardiologist', hospitalName: 'City General',  qualification: 'MD', experienceYears: 10, distance: '2.5 km' },
        //   { doctorId: '2', doctorName: 'John Smith', specialization: 'Cardiologist', hospitalName: 'Uptown Clinic',  qualification: 'DO', experienceYears: 0, distance: '5.1 km' },
        // ];

        const data = await getDoctorSearchService(navigation, searchQuery, lat, lon);
        setDoctors(data);
        //setDoctors(mockResults); // Use mock data for now
      } catch (error) {
        // Handle error
      } finally {
        setIsLoading(false);
      }
    };
    fetchDoctors();
  }, [searchQuery, lat, lon]);

  const onDoctorPress = (doctor: Doctor) => {
    // Navigate to the final booking screen for this specific doctor
    const doctorData = {
      id: doctor.doctorId,
      name: doctor.doctorName,
      specialization: doctor.specialization,
      photoRef: doctor.photoRef,
    }
    navigation.navigate('ConsultAgainScreen', { doctor: doctorData });
  };

  const handleApplyFilters = (filters: any) => {
    console.log("Applying filters:", filters);
    // Here you would re-run the search with the new filter params
    setFilterModalVisible(false);
  };
  
  if (isLoading) {
    return <View style={styles.centerContainer}><ActivityIndicator size="large" color="#5E5CE6" /></View>;
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{searchQuery}</Text>
        <TouchableOpacity onPress={() => setFilterModalVisible(true)} style={styles.filterButton}>
            <Icon name="filter-variant" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={doctors}
        keyExtractor={(item) => item.doctorId}
        renderItem={({ item }) => (
          <DoctorCard doctor={item} onPress={() => onDoctorPress(item)} />
        )}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
            <View style={styles.centerContainer}>
                <Text style={styles.emptyText}>No doctors found.</Text>
            </View>
        }
      />
      
      <FilterModal
        isVisible={isFilterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        onApply={handleApplyFilters}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#1C1E26' },
    centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#3A3D4B' },
    backButton: { padding: 4 },
    headerTitle: { flex: 1, fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center' },
    filterButton: { padding: 4 },
    listContainer: { padding: 16 },
    emptyText: { color: 'rgba(255, 255, 255, 0.7)', fontSize: 16 },
});

export default DoctorResultsScreen;