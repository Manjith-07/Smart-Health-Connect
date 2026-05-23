import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  StatusBar,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Text,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import useSWR from 'swr';
import { useFocusEffect, NavigationProp } from '@react-navigation/native';
import { getActiveVisitsService, getHomeScreenDataService } from '../../services/patientService';
import ProfilePreview from '../../components/patientHome/ProfilePreview';
import NextAppointmentCard from '../../components/patientHome/NextAppointmentCard';
import HealthWorkerCard from '../../components/patientHome/HealthWorkerCard';
import { getCurrentAccessToken, getActorId } from '../../utils/refreshWrapper';

interface PatientHomeScreenProps {
  navigation: NavigationProp<any>;
}

const HomeScreen: React.FC<PatientHomeScreenProps> = ({ navigation }) => {
  //const [dashboardData, setDashboardData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  //const [activeVisits, setActiveVisits] = useState([]);

  
  const token = getCurrentAccessToken();
  const patientId = getActorId();
  
  const homeScreenFetcher = ([navigation, patientId]) => getHomeScreenDataService(navigation, patientId);
  const activeVisitsFetcher = ([navigation, patientId]) => getActiveVisitsService(navigation, Number(patientId));
  
  const dashboardDataKey = patientId ? [navigation, patientId] : null;
  const activeVisitsKey = patientId ? [navigation, patientId, 1] : null;

  if (!token) {
    console.error("No auth token found");
    return null;
  }

  if (!patientId) {
    console.error("No patient ID found");
    return null;
  }

  const { data: dashboardData, error: dashboardError, isLoading: isDashboardLoading, mutate: mutateDashboard } = useSWR(
    dashboardDataKey,
    homeScreenFetcher,
    {
      // Optional: configure how often it should revalidate on focus
      revalidateOnFocus: true,
      refreshInterval: 5 * 60 * 1000
    }
  );

  const { data: activeVisits, error: visitsError, isLoading: isVisitsLoading, mutate: mutateVisits } = useSWR(
    activeVisitsKey,
    activeVisitsFetcher,
    {
      refreshInterval: 5 * 60 * 1000
    }
  );

  console.log("Dashboard Data:", dashboardData);

  useFocusEffect(
    useCallback(() => {
      mutateDashboard();
      mutateVisits();
    }, [mutateDashboard, mutateVisits])
  );

  const handleVisitPress = (visitId: string) => {
    const visit = activeVisits.find(v => v.visitId === visitId);
    if (visit.status == 'time_proposed') {
      navigation.navigate('VisitConfirmationScreen', { visitDetails: visit });
    } else {
      navigation.navigate('VisitDetailsScreen', { initialVisitDetails: visit });
    }
  };

  const handleProfilePress = () => {
    navigation.navigate('ProfileScreen');
  }

  if (isLoading || isDashboardLoading || isVisitsLoading || !dashboardData || !activeVisits) {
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
          
          <ProfilePreview
            patientName={dashboardData.profile.fullName}
            patientId={patientId}
            completionPercentage={dashboardData.profile.completionPercentage}
            photoRef={dashboardData.profile.photoRef}
            token={token}
            onViewProfilePress={handleProfilePress}
          />

          {/* The cards are now direct children, so they stack vertically */}
          <NextAppointmentCard
            appointment={dashboardData.nextAppointment}
            onBook={() => navigation.navigate("BookAppointmentScreen")}
            onJoin={() => navigation.navigate("VideoCallScreen", { appointmentId: dashboardData.nextAppointment.id, recepientName: dashboardData.nextAppointment.doctorName || 'Doctor'})}
          />
            
          <HealthWorkerCard
            activeVisits={activeVisits}
            onVisitPress={handleVisitPress}
            token={token}
          />
          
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
});

export default HomeScreen;