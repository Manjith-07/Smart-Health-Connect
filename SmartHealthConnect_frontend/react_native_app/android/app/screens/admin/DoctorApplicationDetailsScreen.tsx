import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator, // You need to import this for the loading state
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Import your components, services, and authentication context
import { getDoctorApplicationDetails, rejectDoctorApplication, approveDoctorApplication } from '../../services/adminService';
import DetailRow from '../../components/DetailRow';

// Assuming BASE_URL is for the API, not just images
import { BASE_URL } from '../../api/apiconfig'; 
import { getCurrentAccessToken } from '../../utils/refreshWrapper';

export default function DoctorApplicationDetailsScreen({ route, navigation }) {
  // --- FIX #1: Correctly destructure applicationId from route.params ---
  // `route.params` is an object. You were assigning the whole object.
  const { applicationId } = route.params; 

  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [token, setToken] = useState(null);

  const rejectionAction = async () => {
    await rejectDoctorApplication(navigation, applicationId);
    navigation.navigate('DoctorVerificationList')
  }

  const approvalAction = async () => {
    await approveDoctorApplication(navigation, applicationId);
    navigation.navigate('DoctorVerificationList')
  }

  useEffect(() => {
    // --- FIX #2: Add a guard clause to prevent running without necessary data ---
    if (!applicationId) {
      setError("Application ID is missing.");
      setIsLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        // Pass the token to your service function
        console.log(applicationId);
        const data = await getDoctorApplicationDetails(navigation, applicationId); 
        setDetails(data);

        const tokenVal = await getCurrentAccessToken();
        setToken(tokenVal);
        
      } catch (err) {
        setError(err.message || 'Failed to load details.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [applicationId]); // Add token as a dependency

  const handleApprove = () => {
    Alert.alert("Approve Application?", `Are you sure you want to approve Dr. ${details.fullName}?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Approve", onPress: async () => {
        await approvalAction();
      } }
    ]);
  };

  const handleReject = () => {
    Alert.alert("Reject Application?", `Are you sure you want to reject Dr. ${details.fullName}?`, [
      { text: "Cancel" },
      { text: "Reject", style: "destructive", onPress: async () => {
        await rejectionAction();
      } }
    ]);
  };

  // --- FIX #3: Correct the loading state's JSX ---
  // It was returning an invalid JSX structure. It should return a single component.
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  if (error) {
    return (
    <View style={styles.centerContainer}>
      <Text style={styles.errorText}>{error}</Text>
    </View>
    );
  }

  if (!details) {
    return <View style={styles.centerContainer}><Text style={styles.errorText}>Application details not found.</Text></View>;
  }

  // --- FIX #4: Correctly construct the authenticated image source ---
  // Your API requires an authenticated endpoint for images.
  const imageSource = {
    // uri: details.photoUrl    
    uri: `${BASE_URL}/common/get_image/${details.photoRef}`, // Use photoRef from details
    headers: { Authorization: `Bearer ${token}` },
  };

  return (
    <LinearGradient colors={['#1C1E26', '#2A2D3A']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="light-content" />
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          
          <View style={styles.headerSection}>
            <Image source={imageSource} style={styles.profileImage} onError={(e) => console.log('Image Load Error:', e.nativeEvent.error)} />
            <Text style={styles.fullName}>{details.fullName}</Text>
            <Text style={styles.qualification}>{details.qualification}</Text>
          </View>

          <View style={styles.detailsSection}>
            <DetailRow icon="account-outline" label="Gender" value={details.gender} />
            <DetailRow icon="calendar" label="Date of Birth" value={details.dob} />
            <DetailRow icon="email-outline" label="Email Address" value={details.email} />
            <DetailRow icon="phone-outline" label="Phone Number" value={details.phone} />
            <DetailRow icon="license" label="License Number" value={details.licenseNumber} />
            <DetailRow icon="star-outline" label="Specialization" value={details.specializationName} />
            <DetailRow icon="briefcase-outline" label="Experience" value={`${details.experienceYears} years`} />
            <DetailRow icon="hospital-building" label="Hospital" value={details.hospitalName} />
          </View>

          <View style={styles.actionSection}>
            <TouchableOpacity style={[styles.actionButton, styles.rejectButton]} onPress={handleReject}>
              <Text style={[styles.actionButtonText, styles.rejectButtonText]}>REJECT</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.approveButton]} onPress={handleApprove}>
              <Text style={[styles.actionButtonText, styles.approveButtonText]}>APPROVE</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// --- Your styles are good, no changes needed here ---
const styles = StyleSheet.create({
    container: { flex: 1 },
    centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1C1E26' },
    errorText: { color: '#E63946', fontSize: 18 },
    scrollContainer: { paddingBottom: 40 },
    headerSection: {
        alignItems: 'center',
        paddingVertical: 30,
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    profileImage: {
        width: 150,
        height: 150,
        borderRadius: 75,
        borderWidth: 4,
        borderColor: '#5E5CE6',
        marginBottom: 15,
    },
    fullName: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    qualification: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.7)',
        marginTop: 5,
    },
    detailsSection: {
        paddingHorizontal: 20,
        marginTop: 20,
    },
    actionSection: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 40,
        paddingHorizontal: 20,
    },
    actionButton: {
        flex: 1,
        height: 55,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    approveButton: {
        backgroundColor: '#4CAF50', // Green for approve
        marginLeft: 10,
    },
    rejectButton: {
        backgroundColor: '#E63946',
        marginRight: 10,
    },
    actionButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    approveButtonText: {
        color: '#FFFFFF',
    },
    rejectButtonText: {
        color: '#FFFFFF',
    },
});