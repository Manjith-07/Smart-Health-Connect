import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect, NavigationProp } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import useSWRInfinite from 'swr/infinite'
import useSWR from 'swr';
import { getCollectionEtagService, getPatientsBasicDetailsService } from '../../services/doctorService';
import { getActorId } from '../../utils/refreshWrapper';

export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  lastVisit: string;
  bloodType: string;
  phone: string;
  email: string;
}

export interface DoctorPatientCardProps {
  patient: Patient;
  navigation: NavigationProp<any>;
}

const DoctorPatientCard: React.FC<DoctorPatientCardProps> = ({ patient, navigation }: DoctorPatientCardProps) =>  {
  return (
    <TouchableOpacity
      key={patient.id}
      style={styles.patientCard}
      onPress={() => {
        console.log('Navigating to PatientProfile with patientId:', patient.id);
        navigation.navigate('PatientProfile', { patientId: patient.id });
      }}
    >
      <View style={styles.patientHeader}>
        <View style={styles.patientInfo}>
          <Text style={styles.patientName}>{patient.gender === 'M' ? 'Mr. ' : 'Ms. '}{patient.name}</Text>
          <Text style={styles.patientDetails}>
            {patient.age} years, {patient.gender === 'M' ? 'Male' : 'Female'} • {patient.bloodType}
          </Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={20} color="#6B7280" />
      </View>
      
      <View style={styles.patientContact}>
        <View style={styles.contactItem}>
          <MaterialCommunityIcons name="phone" size={16} color="#6B7280" />
          <Text style={styles.contactText}>{patient.phone}</Text>
        </View>
        <View style={styles.contactItem}>
          <MaterialCommunityIcons name="email" size={16} color="#6B7280" />
          <Text style={styles.contactText}>{patient.email}</Text>
        </View>
      </View>
      
      <View style={styles.lastVisit}>
        <MaterialCommunityIcons name="calendar" size={16} color="#6B7280" />
        <Text style={styles.lastVisitText}>Last visit: {new Date(patient.lastVisit).toLocaleDateString()}</Text>
      </View>
    </TouchableOpacity>
  )
};

interface DoctorPatientsScreenProps {
  navigation: NavigationProp<any>;
}

const DoctorPatientsScreen: React.FC<DoctorPatientsScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const doctorId = getActorId();
  const LIMIT = 20; 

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
  const fetcher = (url: string) => getPatientsBasicDetailsService(navigation, doctorId,  url);
  
  const { data, error, isLoading, setSize, size, mutate } = useSWRInfinite(getKey, fetcher);
  // `data` is an array of page responses, so we need to flatten it.
  //const appointments = data ? [].concat(...data.appointments.map(page => page.data)) : [];
  //console.log(data);
  
  const patients = data 
  ? [].concat(...data
    .filter(page => page) 
    .map(page => page.profiles))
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

  if (isLoading || !data) {
      return (
        <LinearGradient colors={['#1F2937', '#111827']} style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#FFFFFF" />
        </LinearGradient>
      );
    }

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase())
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
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Patients</Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => navigation.navigate('PrescribeMedication', { patientId: 1 })}
          >
            <MaterialCommunityIcons name="pill" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <MaterialCommunityIcons name="magnify" size={20} color="#6B7280" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search patients..."
              placeholderTextColor="#6B7280"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {filteredPatients.length === 0 ? (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons name="account-group-outline" size={64} color="#6B7280" />
              <Text style={styles.emptyStateText}>
                {searchQuery ? 'No patients found' : 'No patients yet'}
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredPatients}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <DoctorPatientCard patient={item} navigation={navigation}/>}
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
          )}
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  centeredText: {
    flex: 1,              
    textAlign: 'center',      
    textAlignVertical: 'center', 
    padding: 20,              
    fontSize: 16,             
    color: '#4B5563',         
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
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3A3D4B',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    marginLeft: 12,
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
  patientCard: {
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
  patientHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  patientDetails: {
    fontSize: 14,
    color: '#6B7280',
  },
  patientContact: {
    marginBottom: 12,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  contactText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
  },
  lastVisit: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  lastVisitText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 8,
  },
});

export default DoctorPatientsScreen;
