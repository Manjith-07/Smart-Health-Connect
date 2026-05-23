import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { getWorkerApplicationsBasicInfo } from '../../services/adminService'; // Changed function
import { getCurrentAccessToken } from '../../utils/refreshWrapper';
import WorkerApplicationCard from '../../components/WorkerApplicationCard';

export default function WorkerVerificationList({ navigation }) {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // --- CHANGE: Call the worker-specific service function ---
        const data = await getWorkerApplicationsBasicInfo(navigation);
        setApplications(data);

        const tokenVal = await getCurrentAccessToken();
        setToken(tokenVal);
      } catch (err) {
        setError('Failed to load worker applications.'); // Updated error message
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCardPress = (applicationId) => {
    console.log("Navigating to WORKER details for application ID:", applicationId);
    // You'll need a new details screen for workers, or a generic one
    navigation.navigate('WorkerApplicationDetailsScreen', { applicationId });
  };

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#FFFFFF" />
        <Text style={styles.loadingText}>Loading Worker Applications...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <LinearGradient
      colors={['#1C1E26', '#2A2D3A']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />

        <View style={styles.header}>
          {/* --- CHANGE: Updated title --- */}
          <Text style={styles.headerTitle}>Worker Verifications</Text>
        </View>

        <FlatList
          data={applications}
          renderItem={({ item }) => (
            <WorkerApplicationCard
              application={item} 
              onPress={() => handleCardPress(item.id)}
              token={token}
            />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContentContainer}
          ListEmptyComponent={
            <View style={styles.centerContent}>
              <Text style={styles.emptyText}>No pending worker applications found.</Text>
            </View>
          }
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

// Styles can be copied directly from DoctorVerificationList.js
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1E26',
  },
  safeArea: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  listContentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  loadingText: {
    marginTop: 10,
    color: '#FFFFFF',
    fontSize: 16,
  },
  errorText: {
    color: '#E63946',
    fontSize: 18,
  },
  emptyText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
    marginTop: 50,
  },
});