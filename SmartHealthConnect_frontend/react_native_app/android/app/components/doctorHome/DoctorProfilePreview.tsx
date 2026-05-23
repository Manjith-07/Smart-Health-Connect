import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface DoctorProfilePreviewProps {
  doctorName: string;
  doctorId: string;
  specialization: string;
  hospital: string;
  photoUrl?: string | null;
}

const DoctorProfilePreview: React.FC<DoctorProfilePreviewProps> = ({
  doctorName,
  doctorId,
  specialization,
  hospital,
  photoUrl,
}) => {
  const getInitials = (name: string): string => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        {photoUrl ? (
          <Image source={{ uri: photoUrl }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatarInitials}>
            <Text style={styles.initialsText}>{getInitials(doctorName)}</Text>
          </View>
        )}

        <View style={styles.infoContainer}>
          <Text style={styles.welcomeText}>Welcome, {doctorName}</Text>
          <Text style={styles.doctorId}>ID: {doctorId}</Text>
        </View>
      </View>
      
      <View style={styles.specializationContainer}>
        <Icon name="stethoscope" size={16} color="#6B7280" />
        <Text style={styles.specializationText}>{specialization}</Text>
      </View>
      
      <View style={styles.hospitalContainer}>
        <Icon name="hospital-building" size={16} color="#6B7280" />
        <Text style={styles.hospitalText}>{hospital}</Text>
      </View>
      
      <View style={styles.bottomRow}>
        <Icon name="account-check" size={20} color="#10B981" />
        <Text style={styles.statusText}>Verified Doctor</Text>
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  avatarInitials: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
    backgroundColor: '#5E5CE6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initialsText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  infoContainer: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  doctorId: {
    fontSize: 14,
    color: '#6B7280',
  },
  specializationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  specializationText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginLeft: 8,
  },
  hospitalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  hospitalText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginLeft: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  statusText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#10B981',
  },
});

export default DoctorProfilePreview;

