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

interface DoctorMoreScreenProps {
  navigation: NavigationProp<any>;
}

const DoctorMoreScreen: React.FC<DoctorMoreScreenProps> = ({ navigation }) => {
  const menuItems = [
    {
      id: 'hospital',
      title: 'Hospital Info',
      subtitle: 'View affiliated hospital details',
      icon: 'hospital-building',
      color: '#3B82F6',
      onPress: () => navigation.navigate('HospitalInfo')
    },
    {
      id: 'notifications',
      title: 'Notifications',
      subtitle: 'Messages from admin & system alerts',
      icon: 'bell-ring',
      color: '#F59E0B',
      onPress: () => navigation.navigate('Notifications')
    },
    {
      id: 'profile',
      title: 'Edit Profile',
      subtitle: 'Update basic details & specialization',
      icon: 'account-edit',
      color: '#10B981',
      onPress: () => navigation.navigate('DoctorProfile')
    },
    {
      id: 'security',
      title: 'Security Settings',
      subtitle: 'Session control & logout',
      icon: 'shield-account',
      color: '#8B5CF6',
      onPress: () => console.log('Security settings')
    },
    {
      id: 'support',
      title: 'Contact Support',
      subtitle: 'Get help & technical assistance',
      icon: 'help-circle',
      color: '#EF4444',
      onPress: () => navigation.navigate('Support')
    }
  ];

  return (
    <LinearGradient colors={['#1F2937', '#111827']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>More Options</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.profileSection}>
            <View style={styles.profileCard}>
              <View style={styles.avatarContainer}>
                <MaterialCommunityIcons name="account-circle" size={60} color="#5E5CE6" />
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.doctorName}>Dr. Sarah Johnson</Text>
                <Text style={styles.specialization}>Cardiology</Text>
                <Text style={styles.hospital}>City General Hospital</Text>
              </View>
            </View>
          </View>

          <View style={styles.menuSection}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={item.onPress}
              >
                <View style={[styles.iconContainer, { backgroundColor: `${item.color}20` }]}>
                  <MaterialCommunityIcons name={item.icon as any} size={24} color={item.color} />
                </View>
                <View style={styles.menuContent}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={20} color="#6B7280" />
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Quick Stats</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <MaterialCommunityIcons name="account-group" size={24} color="#5E5CE6" />
                <Text style={styles.statNumber}>156</Text>
                <Text style={styles.statLabel}>Total Patients</Text>
              </View>
              <View style={styles.statCard}>
                <MaterialCommunityIcons name="calendar-check" size={24} color="#10B981" />
                <Text style={styles.statNumber}>45</Text>
                <Text style={styles.statLabel}>This Month</Text>
              </View>
              <View style={styles.statCard}>
                <MaterialCommunityIcons name="star" size={24} color="#F59E0B" />
                <Text style={styles.statNumber}>4.8</Text>
                <Text style={styles.statLabel}>Rating</Text>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  scrollContainer: {
    padding: 16,
  },
  profileSection: {
    marginBottom: 24,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  avatarContainer: {
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  specialization: {
    fontSize: 14,
    color: '#5E5CE6',
    fontWeight: '500',
    marginBottom: 2,
  },
  hospital: {
    fontSize: 14,
    color: '#6B7280',
  },
  menuSection: {
    marginBottom: 24,
  },
  menuItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  statsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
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
    textAlign: 'center',
  },
});

export default DoctorMoreScreen;


