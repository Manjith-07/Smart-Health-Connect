import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NavigationProp, useRoute } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface ConsultationSummaryScreenProps {
  navigation: NavigationProp<any>;
}

const ConsultationSummaryScreen: React.FC<ConsultationSummaryScreenProps> = ({ navigation }) => {
  const route = useRoute();
  const { appointmentId } = route.params as { appointmentId: number };

  const [diagnosis, setDiagnosis] = useState('');
  const [treatment, setTreatment] = useState('');
  const [notes, setNotes] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [prescriptions, setPrescriptions] = useState('');

  const handleSaveSummary = () => {
    if (!diagnosis || !treatment) {
      Alert.alert('Error', 'Please fill in diagnosis and treatment');
      return;
    }

    Alert.alert(
      'Summary Saved',
      'Consultation summary has been saved successfully.',
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('DoctorAppointments')
        }
      ]
    );
  };

  return (
    <LinearGradient colors={['#1F2937', '#111827']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Consultation Summary</Text>
          <TouchableOpacity style={styles.saveButton} onPress={handleSaveSummary}>
            <MaterialCommunityIcons name="content-save" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.summaryCard}>
            <View style={styles.appointmentInfo}>
              <Text style={styles.appointmentTitle}>Appointment #{appointmentId}</Text>
              <Text style={styles.patientInfo}>John Doe • 45 years • Male</Text>
              <Text style={styles.appointmentTime}>Today at 2:30 PM • Duration: 25 minutes</Text>
            </View>

            <View style={styles.formSection}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Diagnosis *</Text>
                <TextInput
                  style={styles.textInput}
                  value={diagnosis}
                  onChangeText={setDiagnosis}
                  placeholder="Enter diagnosis..."
                  placeholderTextColor="#6B7280"
                  multiline
                  numberOfLines={3}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Treatment Plan *</Text>
                <TextInput
                  style={styles.textInput}
                  value={treatment}
                  onChangeText={setTreatment}
                  placeholder="Enter treatment plan..."
                  placeholderTextColor="#6B7280"
                  multiline
                  numberOfLines={4}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Prescriptions</Text>
                <TextInput
                  style={styles.textInput}
                  value={prescriptions}
                  onChangeText={setPrescriptions}
                  placeholder="Enter prescriptions..."
                  placeholderTextColor="#6B7280"
                  multiline
                  numberOfLines={3}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Clinical Notes</Text>
                <TextInput
                  style={styles.textInput}
                  value={notes}
                  onChangeText={setNotes}
                  placeholder="Enter clinical notes..."
                  placeholderTextColor="#6B7280"
                  multiline
                  numberOfLines={4}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Follow-up Instructions</Text>
                <TextInput
                  style={styles.textInput}
                  value={followUp}
                  onChangeText={setFollowUp}
                  placeholder="Enter follow-up instructions..."
                  placeholderTextColor="#6B7280"
                  multiline
                  numberOfLines={3}
                />
              </View>
            </View>

            <View style={styles.quickActions}>
              <Text style={styles.sectionTitle}>Quick Actions</Text>
              <View style={styles.actionButtons}>
                <TouchableOpacity style={styles.actionButton}>
                  <MaterialCommunityIcons name="pill" size={20} color="#5E5CE6" />
                  <Text style={styles.actionText}>Prescribe Medication</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <MaterialCommunityIcons name="calendar-plus" size={20} color="#5E5CE6" />
                  <Text style={styles.actionText}>Schedule Follow-up</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <MaterialCommunityIcons name="file-document" size={20} color="#5E5CE6" />
                  <Text style={styles.actionText}>Order Tests</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.statusSection}>
              <Text style={styles.sectionTitle}>Appointment Status</Text>
              <View style={styles.statusOptions}>
                <TouchableOpacity style={[styles.statusButton, styles.completedButton]}>
                  <MaterialCommunityIcons name="check-circle" size={20} color="#10B981" />
                  <Text style={styles.statusText}>Completed</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.statusButton, styles.noShowButton]}>
                  <MaterialCommunityIcons name="close-circle" size={20} color="#EF4444" />
                  <Text style={styles.statusText}>No Show</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.statusButton, styles.rescheduledButton]}>
                  <MaterialCommunityIcons name="calendar-clock" size={20} color="#F59E0B" />
                  <Text style={styles.statusText}>Rescheduled</Text>
                </TouchableOpacity>
              </View>
            </View>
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
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  saveButton: {
    padding: 8,
  },
  scrollContainer: {
    padding: 16,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  appointmentInfo: {
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  appointmentTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  patientInfo: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  appointmentTime: {
    fontSize: 14,
    color: '#5E5CE6',
    fontWeight: '500',
  },
  formSection: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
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
  quickActions: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
  },
  actionText: {
    fontSize: 12,
    color: '#374151',
    marginTop: 4,
    textAlign: 'center',
  },
  statusSection: {
    marginBottom: 24,
  },
  statusOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
    justifyContent: 'center',
  },
  completedButton: {
    backgroundColor: '#D1FAE5',
  },
  noShowButton: {
    backgroundColor: '#FEE2E2',
  },
  rescheduledButton: {
    backgroundColor: '#FEF3C7',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
});

export default ConsultationSummaryScreen;


