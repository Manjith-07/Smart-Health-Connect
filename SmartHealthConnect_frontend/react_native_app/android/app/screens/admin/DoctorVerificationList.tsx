import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  SafeAreaView,
  FlatList, // The efficient list component
  ActivityIndicator, // For loading state
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Import your custom components and services
import { getDoctorApplicationsBasicInfo } from '../../services/adminService';
import { getCurrentAccessToken } from '../../utils/refreshWrapper';
import DoctorApplicationCard from '../../components/DoctorApplicationCard';

export default function DoctorVerificationList({ navigation }) {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [token, setToken] = useState(null);

  // Fetch data when the component mounts
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getDoctorApplicationsBasicInfo(navigation);
        setApplications(data);

        const tokenVal = await getCurrentAccessToken();
        setToken(tokenVal);
      } catch (err) {
        setError('Failed to load applications.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCardPress = (applicationId) => {
    // Navigate to a detailed screen for this specific application
    console.log("Navigating to details for application ID:", applicationId);
    navigation.navigate('DoctorApplicationDetailsScreen', {
      applicationId: applicationId
    })
    // navigation.navigate('ApplicationDetails', { applicationId });
  };

  // --- Render logic for different states ---

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#FFFFFF" />
        <Text style={styles.loadingText}>Loading Applications...</Text>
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
          <Text style={styles.headerTitle}>Pending Verifications</Text>
        </View>

        <FlatList
          data={applications}
          // The renderItem prop tells the list how to render each item
          renderItem={({ item }) => (
            <DoctorApplicationCard 
              application={item} 
              onPress={() => handleCardPress(item.id)}
              token={token}
            />
          )}
          // keyExtractor is crucial for performance
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContentContainer}
          // Displayed when the `data` array is empty
          ListEmptyComponent={
            <View style={styles.centerContent}>
              <Text style={styles.emptyText}>No pending applications found.</Text>
            </View>
          }
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1E26', // Fallback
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