import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'; 
import { BASE_URL } from '../api/apiconfig';

export default function WorkerApplicationCard({ application, onPress, token }) {  
  const imageSource = {
    uri: `${BASE_URL}/common/get_image/${application.photoRef}`,
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  return (
    <TouchableOpacity style={styles.cardContainer} onPress={onPress}>
      {/* Profile Photo */}
      <Image 
        source={imageSource}
        style={styles.profileImage}
        onError={(e) => console.log('Image load error:', e.nativeEvent.error)}
      />
      
      {/* Information Section */}
      <View style={styles.infoContainer}>
        <Text style={styles.fullName}>{application.fullName}</Text>
        
        <Text style={styles.experienceText}>
          {application.fieldExperienceYears} years of field experience
        </Text>
        
        <View style={styles.districtContainer}>
          <Icon name="map-marker-outline" size={16} color="rgba(255, 255, 255, 0.6)" />
          <Text style={styles.districtName}>{application.districtName}</Text>
        </View>
      </View>

      <Icon name="chevron-right" size={30} color="#5E5CE6" />
    </TouchableOpacity>
  );
}

// Styles have been adjusted for the new fields
const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    backgroundColor: '#3A3D4B',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  fullName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  // --- Style for experience text ---
  experienceText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  // --- Styles for district container ---
  districtContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  districtName: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
    marginLeft: 8,
    flexShrink: 1,
  },
});