import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface NextPatientCardProps {
  nextPatient: {
    fullName: string;
    age: number;
    gender: string;
    chronicConditions: string;
    vitals: {
      bloodPressure: string;
      temperature: string;
      heartRate: string;
    };
    appointmentTime: string;
  };
  onViewPatient: () => void;
}

const NextPatientCard: React.FC<NextPatientCardProps> = ({
  nextPatient,
  onViewPatient,
}) => {
  if (!nextPatient) {
    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Icon name="account-clock" size={20} color="#6B7280" />
            <Text style={styles.title}>Next Patient</Text>
          </View>
        </View>
        <View style={styles.emptyStateContainer}>
          <Icon name="calendar-check" size={48} color="#9CA3AF" />
          <Text style={styles.emptyStateText}>No upcoming appointments.</Text>
        </View>
      </View>
    );
  }
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Icon name="account-clock" size={20} color="#5E5CE6" />
          <Text style={styles.title}>Next Patient</Text>
        </View>
        <TouchableOpacity onPress={onViewPatient} style={styles.viewButton}>
          <Text style={styles.viewButtonText}>View</Text>
          <Icon name="chevron-right" size={16} color="#5E5CE6" />
        </TouchableOpacity>
      </View>

      <View style={styles.patientInfo}>
        <View style={styles.patientHeader}>
          <Text style={styles.patientName}>{nextPatient.gender.toLowerCase() === 'm' ? 'Mr.' : 
                                              nextPatient.gender.toLowerCase() === 'f' ? 'Ms.' : ''} {nextPatient.fullName}</Text>
          <View style={styles.patientDetails}>
            <Text style={styles.patientDetail}>{nextPatient.age} years, {nextPatient.gender}</Text>
            <Text style={styles.appointmentTime}>{new Date(nextPatient.appointmentTime).toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: true
                })}</Text>
          </View>
        </View>

        <View style={styles.reasonContainer}>
          <Icon name="stethoscope" size={16} color="#6B7280" />
          <Text style={styles.reasonText}>{nextPatient.chronicConditions}</Text>
        </View>

        {/* <View style={styles.vitalsContainer}>
          <Text style={styles.vitalsTitle}>Key Vitals:</Text>
          <View style={styles.vitalsGrid}>
            <View style={styles.vitalItem}>
              <Icon name="heart-pulse" size={16} color="#EF4444" />
              <Text style={styles.vitalLabel}>BP</Text>
              <Text style={styles.vitalValue}>{nextPatient.vitals.bloodPressure}</Text>
            </View>
            <View style={styles.vitalItem}>
              <Icon name="thermometer" size={16} color="#F59E0B" />
              <Text style={styles.vitalLabel}>Temp</Text>
              <Text style={styles.vitalValue}>{nextPatient.vitals.temperature}</Text>
            </View>
            <View style={styles.vitalItem}>
              <Icon name="heart" size={16} color="#10B981" />
              <Text style={styles.vitalLabel}>HR</Text>
              <Text style={styles.vitalValue}>{nextPatient.vitals.heartRate}</Text>
            </View>
          </View>
        </View> */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  emptyStateContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#4B5563',
    marginTop: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 8,
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#5E5CE6',
    marginRight: 4,
  },
  patientInfo: {
    gap: 12,
  },
  patientHeader: {
    marginBottom: 8,
  },
  patientName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  patientDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  patientDetail: {
    fontSize: 14,
    color: '#6B7280',
  },
  appointmentTime: {
    fontSize: 14,
    fontWeight: '500',
    color: '#5E5CE6',
  },
  reasonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  reasonText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
    flex: 1,
  },
  vitalsContainer: {
    marginTop: 8,
  },
  vitalsTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  vitalsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  vitalItem: {
    alignItems: 'center',
    flex: 1,
  },
  vitalLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  vitalValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginTop: 2,
  },
});

export default NextPatientCard;


