import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// --- MODIFICATION: Import worker-specific services ---
import { 
  getWorkerApplicationDetails, 
  approveWorkerApplication, 
  rejectWorkerApplication 
} from '../../services/adminService';
import DetailRow from '../../components/DetailRow';
import { BASE_URL } from '../../api/apiconfig';
import { getCurrentAccessToken } from '../../utils/refreshWrapper';

export default function WorkerApplicationDetailsScreen({ route, navigation }) {
  const { applicationId } = route.params;

  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState(false); // For approve/reject buttons
  const [error, setError] = useState(null);
  const [token, setToken] = useState(null);

  const rejectionAction = async () => {
    await rejectWorkerApplication(navigation, applicationId);
    navigation.navigate('WorkerVerificationList')
  }
  
  const approvalAction = async () => {
    await approveWorkerApplication(navigation, applicationId);
    navigation.navigate('WorkerVerificationList')
  }

  useEffect(() => {
    if (!applicationId) {
      setError("Application ID is missing.");
      setIsLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const tokenVal = await getCurrentAccessToken();
        setToken(tokenVal);
        
        // --- MODIFICATION: Call the worker details service ---
        const data = await getWorkerApplicationDetails(navigation, applicationId);
        setDetails(data);
      } catch (err) {
        setError(err.message || 'Failed to load details.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [applicationId]);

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

  const imageSource = {
    uri: `${BASE_URL}/common/get_image/${details.photoRef}`,
    headers: { Authorization: `Bearer ${token}` },
  };

  return (
    <LinearGradient colors={['#1C1E26', '#2A2D3A']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="light-content" />
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          
          <View style={styles.headerSection}>
            <Image source={imageSource} style={styles.profileImage} />
            <Text style={styles.fullName}>{details.fullName}</Text>
            {/* --- MODIFICATION: Display experience instead of qualification --- */}
            <Text style={styles.subtitle}>
              {details.fieldExperienceYears} years of field experience
            </Text>
          </View>

          {/* --- MODIFICATION: Update DetailRows for worker fields --- */}
          <View style={styles.detailsSection}>
            <DetailRow icon="account-outline" label="Gender" value={details.gender} />
            <DetailRow icon="calendar" label="Date of Birth" value={details.dob} />
            <DetailRow icon="email-outline" label="Email Address" value={details.email} />
            <DetailRow icon="phone-outline" label="Phone Number" value={details.phone} />
            <DetailRow icon="card-account-details-outline" label="Government ID" value={details.governmentIdNumber} />
            <DetailRow icon="map-marker-radius-outline" label="District" value={details.districtName} />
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

// Styles are largely the same, with minor text changes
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
    subtitle: { // Was 'qualification'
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
        backgroundColor: '#4CAF50',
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