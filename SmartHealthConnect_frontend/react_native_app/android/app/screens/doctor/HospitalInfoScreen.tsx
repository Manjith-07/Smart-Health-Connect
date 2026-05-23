import React from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NavigationProp } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface HospitalInfoScreenProps {
  navigation: NavigationProp<any>;
}

const HospitalInfoScreen: React.FC<HospitalInfoScreenProps> = ({ navigation }) => {
  const hospitalInfo = {
    name: 'City General Hospital',
    address: '123 Medical Center Drive, City, State 12345',
    phone: '+1 (555) 123-4567',
    email: 'info@citygeneralhospital.com',
    website: 'www.citygeneralhospital.com',
    type: 'General Hospital',
    beds: 500,
    established: 1985,
    accreditation: 'Joint Commission Accredited',
    specialties: [
      'Cardiology',
      'Neurology',
      'Orthopedics',
      'Pediatrics',
      'Emergency Medicine',
      'Surgery'
    ],
    facilities: [
      '24/7 Emergency Department',
      'Intensive Care Unit',
      'Cardiac Care Unit',
      'Neonatal Intensive Care',
      'Diagnostic Imaging Center',
      'Laboratory Services'
    ],
    stats: {
      totalDoctors: 150,
      totalNurses: 300,
      annualPatients: 50000,
      satisfactionRate: 4.8
    }
  };

  return (
    <LinearGradient colors={['#1F2937', '#111827']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Hospital Information</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.hospitalCard}>
            <View style={styles.hospitalHeader}>
              <MaterialCommunityIcons name="hospital-building" size={60} color="#5E5CE6" />
              <View style={styles.hospitalInfo}>
                <Text style={styles.hospitalName}>{hospitalInfo.name}</Text>
                <Text style={styles.hospitalType}>{hospitalInfo.type}</Text>
              </View>
            </View>

            <View style={styles.contactSection}>
              <Text style={styles.sectionTitle}>Contact Information</Text>
              <View style={styles.contactItem}>
                <MaterialCommunityIcons name="map-marker" size={20} color="#6B7280" />
                <Text style={styles.contactText}>{hospitalInfo.address}</Text>
              </View>
              <View style={styles.contactItem}>
                <MaterialCommunityIcons name="phone" size={20} color="#6B7280" />
                <Text style={styles.contactText}>{hospitalInfo.phone}</Text>
              </View>
              <View style={styles.contactItem}>
                <MaterialCommunityIcons name="email" size={20} color="#6B7280" />
                <Text style={styles.contactText}>{hospitalInfo.email}</Text>
              </View>
              <View style={styles.contactItem}>
                <MaterialCommunityIcons name="web" size={20} color="#6B7280" />
                <Text style={styles.contactText}>{hospitalInfo.website}</Text>
              </View>
            </View>

            <View style={styles.statsSection}>
              <Text style={styles.sectionTitle}>Hospital Statistics</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                  <MaterialCommunityIcons name="bed" size={24} color="#3B82F6" />
                  <Text style={styles.statNumber}>{hospitalInfo.beds}</Text>
                  <Text style={styles.statLabel}>Beds</Text>
                </View>
                <View style={styles.statCard}>
                  <MaterialCommunityIcons name="account-group" size={24} color="#10B981" />
                  <Text style={styles.statNumber}>{hospitalInfo.stats.totalDoctors}</Text>
                  <Text style={styles.statLabel}>Doctors</Text>
                </View>
                <View style={styles.statCard}>
                  <MaterialCommunityIcons name="account-multiple" size={24} color="#F59E0B" />
                  <Text style={styles.statNumber}>{hospitalInfo.stats.totalNurses}</Text>
                  <Text style={styles.statLabel}>Nurses</Text>
                </View>
                <View style={styles.statCard}>
                  <MaterialCommunityIcons name="star" size={24} color="#8B5CF6" />
                  <Text style={styles.statNumber}>{hospitalInfo.stats.satisfactionRate}</Text>
                  <Text style={styles.statLabel}>Rating</Text>
                </View>
              </View>
            </View>

            <View style={styles.specialtiesSection}>
              <Text style={styles.sectionTitle}>Specialties</Text>
              <View style={styles.specialtiesList}>
                {hospitalInfo.specialties.map((specialty, index) => (
                  <View key={index} style={styles.specialtyItem}>
                    <MaterialCommunityIcons name="stethoscope" size={16} color="#5E5CE6" />
                    <Text style={styles.specialtyText}>{specialty}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.facilitiesSection}>
              <Text style={styles.sectionTitle}>Facilities</Text>
              <View style={styles.facilitiesList}>
                {hospitalInfo.facilities.map((facility, index) => (
                  <View key={index} style={styles.facilityItem}>
                    <MaterialCommunityIcons name="check-circle" size={16} color="#10B981" />
                    <Text style={styles.facilityText}>{facility}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.infoSection}>
              <Text style={styles.sectionTitle}>Additional Information</Text>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Established:</Text>
                <Text style={styles.infoValue}>{hospitalInfo.established}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Accreditation:</Text>
                <Text style={styles.infoValue}>{hospitalInfo.accreditation}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Annual Patients:</Text>
                <Text style={styles.infoValue}>{hospitalInfo.stats.annualPatients.toLocaleString()}</Text>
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
  placeholder: {
    width: 40,
  },
  scrollContainer: {
    padding: 16,
  },
  hospitalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  hospitalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  hospitalInfo: {
    marginLeft: 16,
    flex: 1,
  },
  hospitalName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  hospitalType: {
    fontSize: 14,
    color: '#6B7280',
  },
  contactSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 12,
    flex: 1,
  },
  statsSection: {
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  specialtiesSection: {
    marginBottom: 24,
  },
  specialtiesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  specialtyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  specialtyText: {
    fontSize: 12,
    color: '#374151',
    marginLeft: 6,
  },
  facilitiesSection: {
    marginBottom: 24,
  },
  facilitiesList: {
    gap: 8,
  },
  facilityItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  facilityText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
  },
  infoSection: {
    marginBottom: 24,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  infoLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
});

export default HospitalInfoScreen;


