// screens/records/PrescriptionDetailScreen.tsx
import React, { useEffect, useState } from 'react';
// ADD ActivityIndicator for a loading spinner
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert, ActivityIndicator } from 'react-native'; 
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { getPrescriptionDetailsService } from '../../../services/patientService';

// --- Type Definitions ---
interface DoctorProfile {
    name: string;
    specialization: string;
}

// Add the correct Medication type from your API
interface Medication {
    id: string; // Or number
    name: string;
    dosage: string;
    frequency: string;
}

interface Prescription {
    prescriptionId: number;
    appointmentId: number;
    prescribedBy: DoctorProfile;
    diagnosis: string;
    // CHANGE: medication is now an array of objects
    medication: Medication[]; 
    instructions: string;
    createdAt: string;
}

type RootStackParamList = {
    PrescriptionDetail: { prescriptionId: number; actorId: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'PrescriptionDetail'>;


// --- Reusable Sub-components ---
// ... (InfoCard and MedicationItem components remain the same)
const InfoCard: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <View style={styles.card}>
        <View style={styles.cardHeader}>
            <Icon name={icon} size={22} color="#5E5CE6" />
            <Text style={styles.cardTitle}>{title}</Text>
        </View>
        <View style={styles.cardContent}>
            {children}
        </View>
    </View>
);

const MedicationItem: React.FC<{ name: string; dosage: string; frequency: string }> = ({ name, dosage, frequency }) => (
    <View style={styles.medicationItem}>
        <View style={styles.medicationDot} />
        <View style={styles.medicationDetails}>
            <Text style={styles.medicationName}>{name}</Text>
            <Text style={styles.medicationDosage}>{`${dosage} • ${frequency}`}</Text>
        </View>
    </View>
);


// --- Main Screen Component ---
const PrescriptionDetailScreen: React.FC<Props> = ({ route, navigation }) => {
    const { prescriptionId, actorId } = route.params;
    
    // --- STATE MANAGEMENT ---
    // Change the type to allow for null initially
    const [prescription, setPrescription] = useState<Prescription | null>(null);
    // Add a loading state for a better user experience
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchPrescriptionDetails = async () => {
          if (!prescriptionId) {
            Alert.alert("Error", "Missing required information.");
            navigation.goBack();
            return;
          }
          try {
            const data = await getPrescriptionDetailsService(navigation, prescriptionId);
            console.log("Fetched prescription data:", data);
            if (!data) {
              Alert.alert("Error", "No prescription details found.");
              navigation.goBack();
              return;
            }
            setPrescription(data);
          } catch (error) {
            console.error("Failed to load prescription:", error);
            Alert.alert("Error", "Could not load prescription details.");
            navigation.goBack();
          } finally {
            // Set loading to false regardless of success or failure
            setIsLoading(false);
          }
        };
        fetchPrescriptionDetails();
      }, [prescriptionId, navigation]);

    // Helper to format date (remains the same)
    const formatDate = (dateString: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return '';
        return date.toLocaleDateString('en-GB', {
            weekday: 'long', day: 'numeric', month: 'short', year: 'numeric',
        });
    };

    const handleConsultAgain = () => {
        // Guard clause to ensure prescription exists before navigating
        if (!prescription) return;
        navigation.navigate('ConsultAgainScreen', { doctor: prescription.prescribedBy });
    };

    if (isLoading) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#A78BFA" />
                    <Text style={styles.loadingText}>Loading Details...</Text>
                </View>
            </SafeAreaView>
        );
    }
    
    if (!prescription) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <Icon name="alert-circle-outline" size={48} color="#F87171" />
                    <Text style={styles.loadingText}>Could not load prescription.</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            {/* Custom Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
                    <Icon name="arrow-left" size={24} color="#F9FAFB" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Prescription Details</Text>
                <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity style={styles.headerButton}>
                        <Icon name="download-outline" size={24} color="#F9FAFB" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.headerButton}>
                        <Icon name="share-variant-outline" size={24} color="#F9FAFB" />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContainer}>
                {/* Doctor Info Card */}
                <View style={styles.doctorInfoCard}>
                    <View>
                        <Text style={styles.prescribedBy}>Prescribed by</Text>
                        <Text style={styles.doctorName}>Dr. {prescription.prescribedBy.name}</Text>
                        <Text style={styles.doctorSpec}>{prescription.prescribedBy.specialization}</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                        <Text style={styles.dateLabel}>Date</Text>
                        <Text style={styles.dateText}>{formatDate(prescription.createdAt)}</Text>
                    </View>
                </View>

                {/* Diagnosis Card */}
                <InfoCard icon="clipboard-pulse-outline" title="Diagnosis">
                    <Text style={styles.infoText}>{prescription.diagnosis}</Text>
                </InfoCard>

                {/* Medication Card */}
                <InfoCard icon="pill" title="Medication">
                    {prescription.medication.map(med => (
                        <MedicationItem key={med.id} name={med.name} dosage={med.dosage} frequency={med.frequency} />
                    ))}
                </InfoCard>

                {/* Instructions Card */}
                <InfoCard icon="comment-text-outline" title="Instructions">
                    <Text style={styles.infoText}>{prescription.instructions}</Text>
                </InfoCard>
            </ScrollView>
            
            {/* Footer Action Button */}
            {!actorId && (
                <View style={styles.footer}>
                    <TouchableOpacity style={styles.actionButton} onPress={handleConsultAgain}>
                        <Text style={styles.actionButtonText}>Consult Doctor Again</Text>
                    </TouchableOpacity>
                </View>
            )}
        </SafeAreaView>
    );
};

// --- STYLES ---
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#111827' },
    // Add a style for the loading container
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        color: '#D1D5DB',
        fontSize: 16,
    },
    // ... (rest of your styles remain the same)
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, paddingHorizontal: 16 },
    headerButton: { padding: 4 },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#F9FAFB' },
    scrollContainer: { padding: 16, paddingBottom: 100 },
    doctorInfoCard: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#1F2937', padding: 20, borderRadius: 16, marginBottom: 16, borderWidth: 1, borderColor: '#374151' },
    prescribedBy: { fontSize: 14, color: '#9CA3AF', marginBottom: 4 },
    doctorName: { fontSize: 20, fontWeight: 'bold', color: '#F9FAFB' },
    doctorSpec: { fontSize: 14, color: '#FFFFFF', marginTop: 4, fontWeight: '600' },
    dateLabel: { fontSize: 14, color: '#9CA3AF', marginBottom: 4 },
    dateText: { fontSize: 16, fontWeight: '600', color: '#F9FAFB' },
    card: { backgroundColor: '#1F2937', borderRadius: 16, marginBottom: 16, borderWidth: 1, borderColor: '#374151', overflow: 'hidden' },
    cardHeader: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#374151' },
    cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#D1D5DB', marginLeft: 10 },
    cardContent: { padding: 16 },
    infoText: { fontSize: 15, color: '#D1D5DB', lineHeight: 22 },
    medicationItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 16 },
    medicationDot: { width: 8, height: 8, borderRadius: 6, backgroundColor: '#5E5CE6', marginTop: 6, marginRight: 12 },
    medicationDetails: { flex: 1 },
    medicationName: { fontSize: 16, fontWeight: '600', color: '#F9FAFB' },
    medicationDosage: { fontSize: 14, color: '#9CA3AF', marginTop: 4 },
    footer: { padding: 16, borderTopWidth: 1, borderTopColor: '#374151' },
    actionButton: { backgroundColor: '#5E5CE6', padding: 16, borderRadius: 12, alignItems: 'center' },
    actionButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});

export default PrescriptionDetailScreen;