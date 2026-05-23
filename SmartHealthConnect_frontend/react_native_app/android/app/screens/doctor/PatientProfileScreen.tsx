import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NavigationProp, useRoute } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import useSWR from 'swr';
import { getPatientDetailsService } from '../../services/doctorService';

interface PatientProfileScreenProps {
  navigation: NavigationProp<any>;
}

const PatientProfileScreen: React.FC<PatientProfileScreenProps> = ({ navigation }) => {
  const route = useRoute();
  const { patientId } = route.params as { patientId: number };

  //const [patient, setPatient] = useState<any>(null);

  const patientDetailsFetcher = ([navigation, patientId]) => getPatientDetailsService(navigation, patientId);
  
  const patientDataKey = patientId ? [navigation, patientId] : null;


  const { data: patient, error: patientError, isLoading: isPatientLoading, mutate: mutatePatient } = useSWR(
    patientDataKey,
    patientDetailsFetcher,
    {
      // Optional: configure how often it should revalidate on focus
      revalidateOnFocus: true
    }
  );

  // useEffect(() => {
  //   // Mock patient data
  //   const mockPatient = {
  //     id: patientId,
  //     name: "John Doe",
  //     age: 45,
  //     gender: "Male",
  //     bloodType: "O+",
  //     phone: "+1234567890",
  //     email: "john.doe@email.com",
  //     address: "123 Main St, City, State",
  //     emergencyContact: {
  //       name: "Jane Doe",
  //       phone: "+1234567891",
  //       relationship: "Spouse"
  //     },
  //     medicalData: {
  //       chronicConditions: 'Asthma',
  //       allergies: 'Pollen',
  //       isSmoker: false,
  //       alcoholConsumption: 'Socially'
  //     },
  //     // medicalHistory: [
  //     //   {
  //     //     date: "2024-01-10",
  //     //     diagnosis: "Hypertension",
  //     //     prescription: "Amlodipine 5mg daily"
  //     //   },
  //     //   {
  //     //     date: "2023-12-15",
  //     //     diagnosis: "Diabetes Type 2",
  //     //     prescription: "Metformin 500mg twice daily"
  //     //   }
  //     // ],
  //     vitals: {
  //       bloodPressure: "140/90",
  //       temperature: "98.6°F",
  //       heartRate: "85 bpm",
  //       weight: "75 kg",
  //       height: "175 cm"
  //     }
  //   };
  //   setPatient(mockPatient);
  // }, [patientId]);

  if (!patient) {
    return (
      <LinearGradient colors={['#1F2937', '#111827']} style={styles.centerContainer}>
        <Text style={styles.loadingText}>Loading patient profile...</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#1F2937', '#111827']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Patient Profile</Text>
          <TouchableOpacity 
            style={styles.prescribeButton}
            onPress={() => navigation.navigate('PrescribeMedication', { patientId })}
          >
            <MaterialCommunityIcons name="pill" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <View style={styles.avatarContainer}>
                <MaterialCommunityIcons name="account-circle" size={60} color="#5E5CE6" />
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.patientName}>{patient.name}</Text>
                <Text style={styles.patientDetails}>
                  {patient.age} years, {patient.gender} • {patient.bloodType}
                </Text>
              </View>
            </View>

            <View style={styles.contactSection}>
              <Text style={styles.sectionTitle}>Contact Information</Text>
              <View style={styles.contactItem}>
                <MaterialCommunityIcons name="phone" size={16} color="#6B7280" />
                <Text style={styles.contactText}>{patient.phone}</Text>
              </View>
              <View style={styles.contactItem}>
                <MaterialCommunityIcons name="email" size={16} color="#6B7280" />
                <Text style={styles.contactText}>{patient.email}</Text>
              </View>
              <View style={styles.contactItem}>
                <MaterialCommunityIcons name="map-marker" size={16} color="#6B7280" />
                <Text style={styles.contactText}>{patient.address}</Text>
              </View>
            </View>

            <View style={styles.emergencySection}>
              <Text style={styles.sectionTitle}>Emergency Contact</Text>
              <View style={styles.emergencyCard}>
                <Text style={styles.emergencyName}>{patient.emergencyContact.name}</Text>
                <Text style={styles.emergencyDetails}>
                  {patient.emergencyContact.relationship} • {patient.emergencyContact.phone}
                </Text>
              </View>
            </View>

            <View style={styles.vitalsSection}>
              <Text style={styles.sectionTitle}>Current Vitals</Text>
              <View style={styles.vitalsGrid}>
                <View style={styles.vitalItem}>
                  <MaterialCommunityIcons name="heart-pulse" size={20} color="#EF4444" />
                  <Text style={styles.vitalLabel}>Blood Pressure</Text>
                  <Text style={styles.vitalValue}>{patient.vitals.bloodPressure}</Text>
                </View>
                <View style={styles.vitalItem}>
                  <MaterialCommunityIcons name="thermometer" size={20} color="#F59E0B" />
                  <Text style={styles.vitalLabel}>Temperature</Text>
                  <Text style={styles.vitalValue}>{patient.vitals.temperature}</Text>
                </View>
                <View style={styles.vitalItem}>
                  <MaterialCommunityIcons name="heart" size={20} color="#10B981" />
                  <Text style={styles.vitalLabel}>Heart Rate</Text>
                  <Text style={styles.vitalValue}>{patient.vitals.heartRate}</Text>
                </View>
                <View style={styles.vitalItem}>
                  <MaterialCommunityIcons name="scale" size={20} color="#8B5CF6" />
                  <Text style={styles.vitalLabel}>Weight</Text>
                  <Text style={styles.vitalValue}>{patient.vitals.weight}</Text>
                </View>
              </View>
            </View>

            <View style={styles.historySection}>
              <Text style={styles.sectionTitle}>Medical Data</Text>
              <View style={styles.medicalCard}>
                <Text style={styles.cardTitle}>Medical Overview</Text>
                
                <View style={styles.gridContainer}>
                  {/* Item 1: Chronic Conditions */}
                  <View style={styles.gridItem}>
                    <View style={styles.iconContainer}>
                      <Icon name="heart-pulse" size={24} color="#3498db" />
                    </View>
                    <Text style={styles.itemLabel}>Chronic Conditions</Text>
                    <Text style={styles.itemValue}>{patient.medicalData.chronicConditions || 'None'}</Text>
                  </View>

                  {/* Item 2: Allergies */}
                  <View style={styles.gridItem}>
                    <View style={styles.iconContainer}>
                      <Icon name="leaf" size={24} color="#2ecc71" />
                    </View>
                    <Text style={styles.itemLabel}>Allergies</Text>
                    <Text style={styles.itemValue}>{patient.medicalData.allergies || 'None'}</Text>
                  </View>

                  {/* Item 3: Smoker Status */}
                  <View style={styles.gridItem}>
                    <View style={styles.iconContainer}>
                      <Icon name="smoking" size={24} color={patient.medicalData.isSmoker ? '#e74c3c' : '#95a5a6'} />
                    </View>
                    <Text style={styles.itemLabel}>Smoker</Text>
                    <Text style={[
                        styles.itemValue,
                        patient.medicalData.isSmoker ? styles.valueWarning : styles.valueNormal
                      ]}
                    >
                      {patient.medicalData.isSmoker ? 'Yes' : 'No'}
                    </Text>
                  </View>

                  {/* Item 4: Alcohol Consumption */}
                  <View style={styles.gridItem}>
                    <View style={styles.iconContainer}>
                      <Icon name="glass-cocktail" size={24} color="#9b59b6" />
                    </View>
                    <Text style={styles.itemLabel}>Alcohol</Text>
                    <Text style={styles.itemValue}>{patient.medicalData.alcoholConsumption || 'None'}</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  medicalCard: {
    backgroundColor: '#FFFFFF', // Clean white background for the card
    borderRadius: 16, // Softer, more rounded corners
    marginHorizontal: 16,
    marginTop: 20,
    padding: 20,
    // A softer, more diffused shadow
    shadowColor: '#5a6472',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600', // Semibold for a modern look
    color: '#2c3e50', // A deep, slate blue color
    marginBottom: 20, // More space below the title
  },

  // --- Grid Layout ---
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%', // Each item takes up slightly less than half the width
    backgroundColor: '#F7F9FC', // A very light, almost invisible blue-gray
    borderRadius: 12,
    padding: 16,
    marginBottom: 12, // Vertical spacing between grid rows
    alignItems: 'flex-start', // Align content to the start (left)
  },

  // --- Item Details ---
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22, // Makes it a perfect circle
    backgroundColor: 'rgba(52, 152, 219, 0.1)', // A transparent primary color
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemLabel: {
    fontSize: 13,
    color: '#7f8c8d', // A muted gray for the label
    marginBottom: 4,
  },
  itemValue: {
    fontSize: 16,
    fontWeight: '700', // Bold to make the data stand out
    color: '#2c3e50',
  },

  // --- Conditional Styles ---
  valueWarning: {
    color: '#e74c3c', // A soft red for "Yes" to smoking
  },
  valueNormal: {
    color: '#2c3e50', // The default color
  },
  container: { flex: 1 },
  safeArea: { flex: 1 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#FFFFFF', fontSize: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  prescribeButton: {
    padding: 8,
  },
  scrollContainer: {
    padding: 16,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  patientDetails: {
    fontSize: 14,
    color: '#6B7280',
  },
  contactSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
  },
  emergencySection: {
    marginBottom: 24,
  },
  emergencyCard: {
    backgroundColor: '#FEF3C7',
    padding: 12,
    borderRadius: 8,
  },
  emergencyName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#92400E',
    marginBottom: 4,
  },
  emergencyDetails: {
    fontSize: 14,
    color: '#92400E',
  },
  vitalsSection: {
    marginBottom: 24,
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  vitalItem: {
    width: '48%',
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  vitalLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    marginBottom: 2,
  },
  vitalValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
});

export default PatientProfileScreen;


