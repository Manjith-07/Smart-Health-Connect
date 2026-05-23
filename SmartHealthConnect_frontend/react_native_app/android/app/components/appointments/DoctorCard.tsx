// screens/patient/appointments/components/DoctorCard.tsx
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { BASE_URL } from '../../api/apiconfig';
import { getCurrentAccessToken } from '../../utils/refreshWrapper';

// Assuming Doctor type is defined and exported from DoctorResultsScreen or a types file
interface Doctor {
  doctorId: string; doctorName: string; specialization: string; hospitalName: string;
  photoRef?: string; distance: string;
  qualification: string; experienceYears: number;
}

const DoctorCard: React.FC<{ doctor: Doctor, onPress: () => void }> = ({ doctor, onPress }) => {
  const token = getCurrentAccessToken();
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardHeader}>
        {/* Placeholder for image */}
        
        <Image 
          source={{ 
              uri: `${BASE_URL}/common/get_image/${doctor.photoRef}`, 
              headers: { Authorization: `Bearer ${token}` } 
          }}
          style={styles.avatar} 
        />
        <View style={styles.headerText}>
          <Text style={styles.doctorName}>Dr. {doctor.doctorName}</Text>
          <Text style={styles.specialization}>{doctor.specialization} • {doctor.hospitalName}</Text>
        </View>

        {doctor.experienceYears != 0 ? (
          <View style={styles.ratingContainer}>
            <Icon name="briefcase-variant-outline" size={16} color="#9CA3AF" />
            <Text style={styles.experienceText}>Experience: {doctor.experienceYears}y</Text>
          </View>
        ) : null}
        {/*<View style={styles.ratingContainer}>
          <Icon name="star" size={16} color="#FBBF24" />
          <Text style={styles.ratingText}>{doctor.rating}</Text>
        </View> */}
      </View>
      <View style={styles.cardFooter}>
        <View style={styles.footerItem}>
          <Icon name="map-marker-outline" size={16} color="#9CA3AF" />
          <Text style={styles.footerText}>{doctor.distance}</Text>
        </View>
        <View style={styles.footerItem}>
          <Text style={styles.footerText}>{doctor.qualification}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#2A2D3A', borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: '#3A3D4B' },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#3A3D4B', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  headerText: { flex: 1 },
  doctorName: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  specialization: { color: 'rgba(255, 255, 255, 0.7)', fontSize: 14, marginTop: 2 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#3A3D4B', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  ratingText: { color: '#FBBF24', fontWeight: 'bold', marginLeft: 4 },
  experienceText: { color: '#FFFFFF', fontWeight: 'bold', marginLeft: 4 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#3A3D4B' },
  footerItem: { flexDirection: 'row', alignItems: 'center' },
  footerText: { color: '#9CA3AF', marginLeft: 6 },
});

export default DoctorCard;