import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { BASE_URL } from '../../api/apiconfig';

// Type definitions for the component's props
interface ProfilePreviewProps {
  patientName: string;
  patientId: string;
  completionPercentage: number;
  photoRef?: string | null;
  token: string;
  onViewProfilePress: () => void;
}

const ProfilePreview: React.FC<ProfilePreviewProps> = ({
  patientName,
  patientId,
  completionPercentage,
  photoRef,
  token,
  onViewProfilePress
}) => {
  const getInitials = (name: string): string => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        
        {photoRef ? (
          <Image 
            source={{ 
              uri: `${BASE_URL}/common/get_image/${photoRef}`, 
              headers: { Authorization: `Bearer ${token}` } 
            }} 
            style={styles.avatarImage} 
          />
        ) : (
          <View style={styles.avatarInitials}>
            <Text style={styles.initialsText}>{getInitials(patientName)}</Text>
          </View>
        )}

        <View style={styles.textContainer}>
          <Text style={styles.welcomeText} numberOfLines={1}>Welcome, {patientName}</Text>
          <Text style={styles.patientId}>ID: {patientId}</Text>
        </View>

        {/* --- MODIFICATION: The button now has text and a background color --- */}
        <TouchableOpacity style={styles.viewProfileButton} onPress={onViewProfilePress}>
            <Text style={styles.viewProfileButtonText}>View Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// --- STYLES ---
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
    },
    avatarImage: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 16,
    },
    avatarInitials: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 16,
        backgroundColor: '#E5E7EB',
        justifyContent: 'center',
        alignItems: 'center',
    },
    initialsText: {
        color: '#1F2937',
        fontSize: 18,
        fontWeight: '600',
    },
    textContainer: {
        flex: 1,
        justifyContent: 'center',
        marginRight: 12, // Add some space between text and button
    },
    welcomeText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#111827',
    },
    patientId: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 2,
    },
    // --- NEW: Styles for the violet button ---
    viewProfileButton: {
        backgroundColor: '#5E5CE6', // A nice violet color
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 20, // Fully rounded corners
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
    },
    viewProfileButtonText: {
        color: '#FFFFFF', // White text for contrast
        fontSize: 12,
        fontWeight: 'bold',
    },
});

export default ProfilePreview;