import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface QuickActionsCardProps {
  onUploadPrescription: () => void;
  onViewPatientHistory: () => void;
  onStartConsultation: () => void;
}

const QuickActionsCard: React.FC<QuickActionsCardProps> = ({
  onUploadPrescription,
  onViewPatientHistory,
  onStartConsultation,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Icon name="lightning-bolt" size={20} color="#5E5CE6" />
          <Text style={styles.title}>Quick Actions</Text>
        </View>
      </View>

      <View style={styles.actionsGrid}>
        <TouchableOpacity style={styles.actionButton} onPress={onUploadPrescription}>
          <View style={[styles.iconContainer, { backgroundColor: '#DBEAFE' }]}>
            <Icon name="file-document-plus" size={24} color="#2563EB" />
          </View>
          <Text style={styles.actionText}>Upload Prescription</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={onViewPatientHistory}>
          <View style={[styles.iconContainer, { backgroundColor: '#FEF3C7' }]}>
            <Icon name="history" size={24} color="#D97706" />
          </View>
          <Text style={styles.actionText}>View Patient History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={onStartConsultation}>
          <View style={[styles.iconContainer, { backgroundColor: '#D1FAE5' }]}>
            <Icon name="video" size={24} color="#059669" />
          </View>
          <Text style={styles.actionText}>Start Consultation</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 8,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
    textAlign: 'center',
  },
});

export default QuickActionsCard;


