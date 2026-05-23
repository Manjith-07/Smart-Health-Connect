import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
  FlatList,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NavigationProp, useRoute } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { savePrescriptionDetailsService } from '../../services/doctorService';
import { usePrescriptionStore } from '../../stores/PrescriptionStore';

// Define the shape of a medication object for better type safety
interface Medication {
  medicineId: number;
  name: string;
  dosage: string;
  dosageUnit: string;
  frequency: string;
}

interface PrescribeMedicationScreenProps {
  navigation: NavigationProp<any>;
}

const PrescribeMedicationScreen: React.FC<PrescribeMedicationScreenProps> = ({ navigation }) => {
  const route = useRoute();
  // Example of receiving parameters, ensure you pass this when navigating to this screen
  const { prescribedBy, appointmentId } = route.params as { prescribedBy: number, appointmentId: number };

  const medicationsList = usePrescriptionStore((state) => state.medicationsList);
  const removeMedication = usePrescriptionStore((state) => state.removeMedication);
  const clearPrescription = usePrescriptionStore((state) => state.clearPrescription);

  const [diagnosis, setDiagnosis] = useState('');
  const [title, setTitle] = useState('');
  const [instructions, setInstructions] = useState('');
  //const [medicationsList, setMedicationsList] = useState<Medication[]>([]);

  // This hook listens for when we navigate back from the AddMedicationScreen
  // useEffect(() => {
  //   if (route.params?.newMedication) {
  //     // Add the new medication from the route params to our list
  //     setMedicationsList(prevList => [...prevList, route.params.newMedication]);
  //     // Clear the parameter so it's not re-added on re-renders
  //     navigation.setParams({ newMedication: undefined });
  //   }
  // }, [route.params?.newMedication, navigation]);

  
  // const removeMedication = (indexToRemove: number) => {
  //   setMedicationsList(prevList => prevList.filter((_, index) => index !== indexToRemove));
  // };

   useEffect(() => {
    // The returned function from useEffect runs when the component unmounts
    return () => {
      clearPrescription();
    };
  }, [clearPrescription]);

  const renderMedicationItem = ({ item, index }: { item: Medication; index: number }) => (
    <View style={styles.medicationCard}>
      <View style={styles.medicationIconContainer}>
        <MaterialCommunityIcons name="pill" size={24} color="#5E5CE6" />
      </View>
      <View style={styles.medicationDetails}>
        <Text style={styles.medicationName}>{item.name}</Text>
        <Text style={styles.medicationInfo}>{`${item.dosage} ${item.dosageUnit} - ${item.frequency}`}</Text>
      </View>
      <TouchableOpacity onPress={() => removeMedication(index)} style={styles.removeButton}>
        <MaterialCommunityIcons name="close-circle" size={22} color="#9CA3AF" />
      </TouchableOpacity>
    </View>
  );

  const handlePrescribe = async () => {
    // Correctly validate against the medicationsList
    if (!diagnosis || medicationsList.length === 0) {
      Alert.alert('Error', 'Please fill in the diagnosis and add at least one medication.');
      return;
    }

    // --- API Call Would Go Here ---
    const prescriptionData = {
      title,
      diagnosis,
      instructions,
      appointment_id: appointmentId,
      medication: medicationsList.map(med => ({
        medicine_id: med.medicineId, 
        dosage: med.dosage,
        dosage_unit: med.dosageUnit,
        frequency: med.frequency,
      })),
      prescribed_by: prescribedBy,
      source: 'SmartHealthConnect',
    };

    console.log(prescriptionData);
    
    await savePrescriptionDetailsService(navigation, prescriptionData);
    
    Alert.alert(
      'Prescription Saved',
      'The prescription has been saved to the patient\'s records.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <LinearGradient colors={['#1F2937', '#111827']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Prescribe Medication</Text>
          {/* A spacer to keep the title centered */}
          <View style={{ width: 40 }} /> 
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.formCard}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Title</Text>
              <TextInput
                style={styles.textInput}
                placeholder="e.g., Follow-up for seasonal allergies"
                placeholderTextColor="#9CA3AF"
                value={title}
                onChangeText={setTitle}
              />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Diagnosis</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter diagnosis..."
                placeholderTextColor="#9CA3AF"
                value={diagnosis}
                onChangeText={setDiagnosis}
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Medications</Text>
              <FlatList
                data={medicationsList}
                renderItem={renderMedicationItem}
                keyExtractor={(item, index) => `${item.name}-${index}`}
                scrollEnabled={false} // Disable scroll for FlatList inside ScrollView
                ListEmptyComponent={
                  <View style={styles.emptyStateContainer}>
                    <Text style={styles.emptyStateText}>No medications have been added.</Text>
                  </View>
                }
              />
              <TouchableOpacity 
                onPress={() => navigation.navigate('AddMedication')} 
                style={styles.addMedicationButton}
              >
                <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
                <Text style={styles.addMedicationButtonText}>Add Medication</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Instructions</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter instructions for the patient..."
                placeholderTextColor="#9CA3AF"
                value={instructions}
                onChangeText={setInstructions}
                multiline
                numberOfLines={3}
              />
            </View>

            <TouchableOpacity style={styles.savePrescriptionButton} onPress={handlePrescribe}>
              
              <Text style={styles.savePrescriptionButtonText}>Save Prescription</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: { padding: 8 },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  scrollContainer: {
    padding: 16,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  textInput: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#111827',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  medicationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  medicationIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  medicationDetails: {
    flex: 1,
  },
  medicationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  medicationInfo: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  removeButton: {
    padding: 8,
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
  },
  emptyStateText: {
    fontSize: 15,
    color: '#6B7280',
  },
  addMedicationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5E5CE6',
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 8,
  },
  addMedicationButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  savePrescriptionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10B981', // Green for final save
    borderRadius: 16,
    paddingVertical: 18,
    marginTop: 16,
    elevation: 8,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  savePrescriptionButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10,
  },
});

export default PrescribeMedicationScreen;