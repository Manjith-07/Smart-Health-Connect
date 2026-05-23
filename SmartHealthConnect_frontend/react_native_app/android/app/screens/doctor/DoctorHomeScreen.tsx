import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  StatusBar,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Text,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect, NavigationProp } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { getDoctorDashboard, getHomeScreenDataService } from '../../services/doctorService';
import DoctorProfilePreview from '../../components/doctorHome/DoctorProfilePreview';
import TodayAppointmentsCard from '../../components/doctorHome/TodayAppointmentsCard';
import AnalyticsCard from '../../components/doctorHome/AnalyticsCard';
import NextPatientCard from '../../components/doctorHome/NextPatientCard';
import QuickActionsCard from '../../components/doctorHome/QuickActionsCard';
import { getActorId } from '../../utils/refreshWrapper';

interface DoctorHomeScreenProps {
  navigation: NavigationProp<any>;
}

const DoctorHomeScreen: React.FC<DoctorHomeScreenProps> = ({ navigation }) => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const doctorId = getActorId();

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setIsLoading(true);
        try {
          const data = await getHomeScreenDataService(navigation, doctorId);
          setDashboardData(data);
        } catch (error) {
          console.error("Failed to fetch dashboard data", error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchData();
    }, [])
  );

  if (isLoading) {
    return (
      <LinearGradient colors={['#1F2937', '#111827']} style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FFFFFF" />
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#1F2937', '#111827']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.headerTitle}></Text>
          
          <DoctorProfilePreview
            doctorName={dashboardData.profile.fullName}
            doctorId={dashboardData.profile.doctorId}
            specialization={dashboardData.profile.specialization}
            hospital={dashboardData.profile.hospital}
            photoUrl={dashboardData.profile.photoUrl}
          />

          <NextPatientCard
            nextPatient={dashboardData.nextPatient}
            onViewPatient={() => {
              console.log('Navigating to Patients tab');
              navigation.navigate("Patients");
            }}
          />

          <TodayAppointmentsCard
            appointments={dashboardData.todaysAppointments}
            onViewAll={() => {
              console.log('Navigating to Appointments tab');
              navigation.navigate("Appointments");
            }}
            onJoinConsultation={(appointmentId) => {
              console.log('Navigating to Appointments tab for consultation');
              navigation.navigate("Appointments");
            }}
          />
            
          <QuickActionsCard
            onUploadPrescription={() => {
              console.log('Navigating to Patients tab for prescription');
              navigation.navigate("Patients");
            }}
            onViewPatientHistory={() => {
              console.log('Navigating to Patients tab for history');
              navigation.navigate("Patients");
            }}
            onStartConsultation={() => {
              console.log('Navigating to Appointments tab for consultation');
              navigation.navigate("Appointments");
            }}
          />

          {/* <AnalyticsCard
            analytics={dashboardData.analytics}
            onViewDetails={() => console.log("View analytics details...")}
          /> */}
          
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scrollContainer: {
    padding: 16,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D1D5DB',
    textAlign: 'center',
    marginBottom: 16,
  },
  // The debug styles that were here have been removed as they are no longer used.
});

export default DoctorHomeScreen;