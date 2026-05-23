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
import { NavigationProp } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface DoctorProfileScreenProps {
  navigation: NavigationProp<any>;
}

const DoctorProfileScreen: React.FC<DoctorProfileScreenProps> = ({ navigation }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@hospital.com',
    phone: '+1234567891',
    specialization: 'Cardiology',
    hospital: 'City General Hospital',
    licenseNumber: 'MD123456',
    experience: '8 years',
    qualification: 'MBBS, MD Cardiology'
  });

  const [editedProfile, setEditedProfile] = useState(profile);

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  return (
    <LinearGradient colors={['#1F2937', '#111827']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Profile</Text>
          {isEditing ? (
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.actionButton} onPress={handleCancel}>
                <MaterialCommunityIcons name="close" size={20} color="#EF4444" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton} onPress={handleSave}>
                <MaterialCommunityIcons name="check" size={20} color="#10B981" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.editButton} onPress={() => setIsEditing(true)}>
              <MaterialCommunityIcons name="pencil" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          )}
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.profileCard}>
            <View style={styles.avatarSection}>
              <View style={styles.avatarContainer}>
                <MaterialCommunityIcons name="account-circle" size={80} color="#5E5CE6" />
              </View>
              <TouchableOpacity style={styles.changePhotoButton}>
                <Text style={styles.changePhotoText}>Change Photo</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.formSection}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Name</Text>
                {isEditing ? (
                  <TextInput
                    style={styles.textInput}
                    value={editedProfile.fullName}
                    onChangeText={(text) => setEditedProfile({...editedProfile, fullName: text})}
                    placeholderTextColor="#6B7280"
                  />
                ) : (
                  <Text style={styles.inputValue}>{profile.fullName}</Text>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email</Text>
                {isEditing ? (
                  <TextInput
                    style={styles.textInput}
                    value={editedProfile.email}
                    onChangeText={(text) => setEditedProfile({...editedProfile, email: text})}
                    placeholderTextColor="#6B7280"
                    keyboardType="email-address"
                  />
                ) : (
                  <Text style={styles.inputValue}>{profile.email}</Text>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone</Text>
                {isEditing ? (
                  <TextInput
                    style={styles.textInput}
                    value={editedProfile.phone}
                    onChangeText={(text) => setEditedProfile({...editedProfile, phone: text})}
                    placeholderTextColor="#6B7280"
                    keyboardType="phone-pad"
                  />
                ) : (
                  <Text style={styles.inputValue}>{profile.phone}</Text>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Specialization</Text>
                {isEditing ? (
                  <TextInput
                    style={styles.textInput}
                    value={editedProfile.specialization}
                    onChangeText={(text) => setEditedProfile({...editedProfile, specialization: text})}
                    placeholderTextColor="#6B7280"
                  />
                ) : (
                  <Text style={styles.inputValue}>{profile.specialization}</Text>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Hospital</Text>
                <Text style={styles.inputValue}>{profile.hospital}</Text>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>License Number</Text>
                <Text style={styles.inputValue}>{profile.licenseNumber}</Text>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Experience</Text>
                <Text style={styles.inputValue}>{profile.experience}</Text>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Qualification</Text>
                <Text style={styles.inputValue}>{profile.qualification}</Text>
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
  headerActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 8,
    marginLeft: 8,
  },
  editButton: {
    padding: 8,
  },
  scrollContainer: {
    padding: 16,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    marginBottom: 12,
  },
  changePhotoButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#5E5CE6',
    borderRadius: 20,
  },
  changePhotoText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  formSection: {
    gap: 16,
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
  inputValue: {
    fontSize: 16,
    color: '#111827',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  textInput: {
    fontSize: 16,
    color: '#111827',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#5E5CE6',
  },
});

export default DoctorProfileScreen;


