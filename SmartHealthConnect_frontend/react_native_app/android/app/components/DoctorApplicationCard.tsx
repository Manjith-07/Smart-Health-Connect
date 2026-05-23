import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { BASE_URL } from '../api/apiconfig';

// This card is designed to be tapped to navigate to a details screen.
export default function DoctorApplicationCard({ application, onPress, token}) {
  console.log("Rendering card for:", application.fullName, "with photo URL:", application.photoRef);  
  
  return (
    <TouchableOpacity style={styles.cardContainer} onPress={onPress}>
      {/* Profile Photo */}
      <Image source={
        { uri: `${BASE_URL}/common/get_image/${application.photoRef}`, 
          headers: {
            Authorization: `Bearer ${token}`
          }
        }} 
        style={styles.profileImage} />
      
      {/* Information Section */}
      <View style={styles.infoContainer}>
        <Text style={styles.fullName}>{application.fullName}</Text>
        <Text style={styles.qualification}>{application.qualification}</Text>
        
        <View style={styles.hospitalContainer}>
          <Icon name="hospital-building" size={16} color="rgba(255, 255, 255, 0.6)" />
          <Text style={styles.hospitalName}>{application.hospitalName}</Text>
        </View>
      </View>

      {/* Chevron Icon to indicate it's tappable */}
      <Icon name="chevron-right" size={30} color="#5E5CE6" />
    </TouchableOpacity>
  );
}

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
    flex: 1, // Takes up all available space
    justifyContent: 'center',
  },
  fullName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  qualification: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  hospitalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  hospitalName: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
    marginLeft: 8,
    flexShrink: 1, // Allows text to wrap if the name is too long
  },
});