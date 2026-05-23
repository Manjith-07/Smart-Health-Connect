import React, { useCallback, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
// Using MaterialCommunityIcons, but you can choose any from the library
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { applciationCountService } from '../../services/adminService';
import { useFocusEffect } from '@react-navigation/native';

export default function AdminHomeScreen({ navigation }) {
  // Mock data for notification badges
  const [pendingDoctors, setPendingDoctors] = useState(0);
  const [pendingWorkers, setPendingWorkers] = useState(0);

  // useEffect(() => {
  //   const fetchApplicationCounts = async () => {
  //     const applicationCounts = await applciationCountService(navigation);
  //       setPendingDoctors(applicationCounts.doctor_count);
  //       setPendingWorkers(applicationCounts.worker_count);
  //   }
  //   fetchApplicationCounts();
  // }, []);

  useFocusEffect(
    useCallback(() => {
      const fetchApplicationCounts = async () => {
      const applicationCounts = await applciationCountService(navigation);
        setPendingDoctors(applicationCounts.doctor_count);
        setPendingWorkers(applicationCounts.worker_count);
    }
    fetchApplicationCounts();
    }, [navigation]) 
  );

  return (
    <LinearGradient
      colors={['#1C1E26', '#2A2D3A']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />

        <View style={styles.header}>
          <Text style={styles.headerTitle}>Admin Dashboard</Text>
          <Text style={styles.headerSubtitle}>Welcome, Admin!</Text>
        </View>

        <View style={styles.buttonGrid}>
          {/* --- Doctor Verification Button --- */}
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => navigation.navigate('DoctorVerificationList')} // Navigate to the doctor list
          >
            <Icon name="doctor" size={40} color="#5E5CE6" />
            <Text style={styles.buttonTitle}>Doctor Verification</Text>
            <Text style={styles.buttonDescription}>
              Approve or reject new doctor applications.
            </Text>
            {pendingDoctors > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationText}>{pendingDoctors}</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* --- Worker Verification Button --- */}
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('WorkerVerificationList')} // Navigate to the worker list
          >
            <Icon name="medical-bag" size={40} color="#5E5CE6" />
            <Text style={styles.buttonTitle}>Health Worker Verification</Text>
            <Text style={styles.buttonDescription}>
              Approve or reject new health worker applications.
            </Text>
             {pendingWorkers > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationText}>{pendingWorkers}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 40,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginTop: 5,
  },
  buttonGrid: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButton: {
    width: '90%',
    backgroundColor: '#3A3D4B',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginBottom: 25,
    // Shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  buttonTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 15,
  },
  buttonDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 8,
    textAlign: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#E63946', // A contrasting red for notifications
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#3A3D4B'
  },
  notificationText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});