import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect, NavigationProp } from '@react-navigation/native';
import { getCollectionEtagService, getAppointmentsDetailsService, getDoctorAppointments } from '../../services/doctorService';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import useSWRInfinite from 'swr/infinite'
import useSWR from 'swr';
import { getActorId } from '../../utils/refreshWrapper';

const appointment = {
  appointmentId: 12345,
  patient: {
    patientId: 2,
    fullName: 'John Doe',
  },
  startTime: '2024-06-15T14:30:00Z',
  status: 'booked',
  type: 'teleconsultation', 
}

const getStatusColor = (status: string) => {
    switch (status) {
      case 'booked': return '#3B82F6';
      case 'in-progress': return '#F59E0B';
      case 'completed': return '#10B981';
      case 'cancelled': return '#EF4444';
      default: return '#6B7280';
    }
  };

const getStatusText = (status: string) => {
  switch (status) {
    case 'scheduled': return 'Scheduled';
    case 'in-progress': return 'In Progress';
    case 'completed': return 'Completed';
    case 'cancelled': return 'Cancelled';
    default: return status;
  }
};

export interface PatientProfile {
  patientId: number;
  fullName: string;
}

export interface Appointment {
  appointmentId: number; 
  patient: PatientProfile;
  status: 'booked' | 'completed' | 'cancelled' | 'no-show';
  startTime: string;
  type: string;
  notes?: string;
}

export interface DoctorAppointmentCardProps {
  appointment: Appointment;
  navigation?: NavigationProp<any>;
}

const isAppointmentWithinFiveMinutes = (startTime: string, currentTime = new Date()) => {
  const appointmentStartTime = new Date(startTime);

  const currentIstTimeMs = currentTime.getTime();

  const fiveMinutesInMs = 5 * 60 * 1000;
  const fiveMinutesAgo = currentIstTimeMs - fiveMinutesInMs;
  const fiveMinutesFromNow = currentIstTimeMs + fiveMinutesInMs;

  const apptTimeInMs = appointmentStartTime.getTime();// + istOffsetMs;
  console.log(apptTimeInMs, fiveMinutesAgo, fiveMinutesFromNow);
  //console.log(apptTimeInMs >= fiveMinutesAgo && apptTimeInMs <= fiveMinutesFromNow);

  return apptTimeInMs >= fiveMinutesAgo && apptTimeInMs <= fiveMinutesFromNow;
}

const DoctorAppointmentCard: React.FC<DoctorAppointmentCardProps> = ({ appointment, navigation }: DoctorAppointmentCardProps) =>  {
  return (
    <View key={appointment.appointmentId} style={styles.appointmentCard}>
    <View style={styles.appointmentHeader}>
        <View style={styles.patientInfo}>
        <Text style={styles.patientName}>{appointment.patient.fullName}</Text>
        <Text style={styles.patientId}>ID: {appointment.patient.patientId}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(appointment.status) }]}>
        <Text style={styles.statusText}>{getStatusText(appointment.status)}</Text>
        </View>
    </View>

    <View style={styles.appointmentDetails}>
        <View style={styles.detailRow}>
        <MaterialCommunityIcons name="clock-outline" size={16} color="#6B7280" />
        <Text style={styles.detailText}>{new Date(appointment.startTime).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    })}</Text>
        </View>
        <View style={styles.detailRow}>
        <MaterialCommunityIcons name="calendar-outline" size={16} color="#6B7280" />
        <Text style={styles.detailText}>{new Date(appointment.startTime).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })}</Text>
        </View>
        <View style={styles.detailRow}>
        <MaterialCommunityIcons name="stethoscope" size={16} color="#6B7280" />
        <Text style={styles.detailText}>{appointment.type}</Text>
        </View>
    </View>

    {appointment.notes && (
        <View style={styles.notesContainer}>
        <Text style={styles.notesLabel}>Notes:</Text>
        <Text style={styles.notesText}>{appointment.notes}</Text>
        </View>
    )}

    <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.actionButton}>
        <Text style={styles.actionButtonText}>View Details</Text>
        </TouchableOpacity>
        {/* && 
        isAppointmentWithinFiveMinutes(appointment.startTime) */}
        {appointment.status === 'booked' ? (
          <TouchableOpacity style={[styles.actionButton, styles.primaryButton]} onPress={
            () => navigation.navigate('VideoCall', { recipientName: appointment.patient.fullName, appointmentId: appointment.appointmentId, role: 'doctor', patientId: appointment.patient.patientId })
          }>
          <Text style={styles.primaryButtonText}>Start Session</Text>
          </TouchableOpacity>
        ) : null}
    </View>
    </View>
  )
};

interface DoctorAppointmentsScreenProps {
  navigation: NavigationProp<any>;
}

const DoctorAppointmentsScreen: React.FC<DoctorAppointmentsScreenProps> = ({ navigation }) => {
  const LIMIT = 20; 
  const doctorId = getActorId();

    // The "key" for useSWRInfinite is a function that returns the fetch key for each page.
  // `pageIndex` is 0-based. `previousPageData` is the data from the previous fetch.
  const getKey = (pageIndex: number, previousPageData: any) => {
    // Reached the end of the data
    // if (previousPageData && !previousPageData.appointments.length) return null;
    if (previousPageData && previousPageData === null) return null;
    // First page, we don't have `previousPageData`
    if (pageIndex === 0) return `?page=1&limit=${LIMIT}`;

    // Add the cursor to the API endpoint
    // This uses the `current_page` from your API's pagination response
    const nextPage = previousPageData.pagination.current_page + 1;
    return `?page=${nextPage}&limit=${LIMIT}`;
  };

  // Your actual data fetching function
  // SWR passes the key from `getKey` as the first argument.
  const fetcher = (url: string) => getAppointmentsDetailsService(navigation, doctorId,  url);
  
  const { data, error, isLoading, setSize, size, mutate } = useSWRInfinite(getKey, fetcher);
  // `data` is an array of page responses, so we need to flatten it.
  //const appointments = data ? [].concat(...data.appointments.map(page => page.data)) : [];
  //console.log(data);
  if (data !== undefined) {
    const lastValue = Object.values(data).at(-1);
    console.log(lastValue); // 4
  }
  const appointments = data 
  ? [].concat(...data
    .filter(page => page) 
    .map(page => page.appointments))
    : [];
  
  const headFetcher = ([navigation]) => getCollectionEtagService(navigation, doctorId);  
  const etagDataKey = navigation ? [navigation] : null;

  const { mutate: mutateEtag } = useSWR(
    etagDataKey,
    headFetcher,
    {
      revalidateOnFocus: true,
      //refreshInterval: 10000, 
      onSuccess: (newEtag, key, config) => {
        const currentEtag = config.cache.get(key)?.data;
        console.log('newEtag:', newEtag);
        console.log('currentEtag:', currentEtag);
        if (currentEtag && newEtag !== currentEtag) {
          // If the ETag changed, tell the worker hook to refresh.
          mutate();
        }
      }
    },
  );

  useFocusEffect(
      useCallback(() => {
        mutateEtag();
      }, [mutateEtag])
    );

  // Determine if we are loading the next page
  const isInitialLoading = isLoading && !data;
  const isLoadingMore = isLoading && size > 1;
  const isEmpty = data !== undefined && Object.values(data).at(-1) === null ? true : false;//data?.[0]?.appointments.length === 0;
  
  const handleLoadMore = () => {
    // `setSize` tells SWR to fetch the next page.
    if (!isLoading && !isEmpty) {
      setSize(size + 1);
    }
  };

  const handleRefresh = () => {
    // `mutate` tells SWR to revalidate all pages.
    mutate();
  };
  //console.log(error);
  if (error) return <Text style={styles.centeredText}>Failed to load appointments.</Text>;
  
  // This handles the initial load of the very first page
  if (isInitialLoading) {
      return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  }

  if (isLoading || data === undefined) {
      return (
        <LinearGradient colors={['#1F2937', '#111827']} style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#FFFFFF" />
        </LinearGradient>
      );
    }

  return (
    <LinearGradient colors={['#1F2937', '#111827']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Appointments</Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => navigation.navigate('Teleconsultation', { navigation: navigation, appointment: appointment })}
          >
            <MaterialCommunityIcons name="video" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        <FlatList
          data={appointments}
          keyExtractor={(item) => item.appointmentId.toString()}
          renderItem={({ item }) => <DoctorAppointmentCard appointment={item} navigation={navigation} />}
          contentContainerStyle={styles.scrollContainer}

          // --- Pagination and Refresh Logic ---
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          onRefresh={handleRefresh}
          refreshing={isLoading && !isInitialLoading} // Show refresh spinner during revalidation

          // --- Conditional Rendering for Footer and Empty State ---
          ListFooterComponent={() => isLoadingMore && <ActivityIndicator size="large" style={{ marginVertical: 20 }} />}
          ListEmptyComponent={() => (
            !isLoading && isEmpty && (
              <View style={styles.emptyState}>
                <MaterialCommunityIcons name="calendar-blank" size={64} color="#6B7280" />
                <Text style={styles.emptyStateText}>No appointments scheduled</Text>
              </View>
            )
          )}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  centeredText: {
    flex: 1,              
    textAlign: 'center',      
    textAlignVertical: 'center', 
    padding: 20,              
    fontSize: 16,             
    color: '#4B5563',         
  },
  safeArea: { flex: 1 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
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
  addButton: {
    padding: 8,
  },
  scrollContainer: {
    padding: 16,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 16,
  },
  appointmentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  patientId: {
    fontSize: 14,
    color: '#6B7280',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  appointmentDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
  },
  notesContainer: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  notesLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 4,
  },
  notesText: {
    fontSize: 14,
    color: '#6B7280',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  primaryButton: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default DoctorAppointmentsScreen;
