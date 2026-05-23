import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  TouchableOpacity,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NavigationProp, useRoute } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Appointment } from '../doctor/DoctorAppointmentsScreen';

// interface TeleconsultationScreenProps {
//   navigation: NavigationProp<any>;
//   //appointment: Appointment;
// }



const TeleconsultationScreen: React.FC = () => {
  const route = useRoute();
  const { navigation, appointment } = route.params as { navigation: NavigationProp<any>; appointment: Appointment };

  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  const handleEndCall = () => {
    Alert.alert(
      'End Consultation',
      'Are you sure you want to end this consultation?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'End Call',
          style: 'destructive',
          onPress: () => {
            setIsConnected(false);
            navigation.navigate('ConsultationSummary', { appointmentId });
          },
        },
      ]
    );
  };

  const handleJoinCall = () => {
    setIsConnected(true);
  };

  return (
    <LinearGradient colors={['#1F2937', '#111827']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {!isConnected ? (
          <View style={styles.preCallContainer}>
            <View style={styles.preCallContent}>
              <MaterialCommunityIcons name="video" size={80} color="#5E5CE6" />
              <Text style={styles.preCallTitle}>Teleconsultation</Text>
              <Text style={styles.preCallSubtitle}>
                Appointment #{appointment.appointmentId}
              </Text>
              <Text style={styles.preCallDescription}>
                You are about to join a video consultation with your patient. 
                Please ensure you have a stable internet connection.
              </Text>
              
              <View style={styles.patientInfo}>
                <Text style={styles.patientName}>{appointment.patient.fullName}</Text>
                {/* <Text style={styles.patientDetails}>{appointment.patient.age} years • {appointment.patient.gender == 'M' ? 'Male' : 'Female'}</Text> */}
                <Text style={styles.appointmentTime}>{new Date(appointment.startTime).toLocaleDateString('en-US', {
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                        hour12: false
                                                      })}</Text>
              </View>

              <TouchableOpacity style={styles.joinButton} onPress={handleJoinCall}>
                <MaterialCommunityIcons name="video" size={24} color="#FFFFFF" />
                <Text style={styles.joinButtonText}>Join Consultation</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.callContainer}>
            <View style={styles.callHeader}>
              <Text style={styles.callTitle}>Consultation in Progress</Text>
              <Text style={styles.callTime}>00:15:30</Text>
            </View>

            <View style={styles.videoContainer}>
              <View style={styles.videoPlaceholder}>
                <MaterialCommunityIcons name="account" size={60} color="#6B7280" />
                <Text style={styles.videoText}>Patient Video</Text>
              </View>
            </View>

            <View style={styles.controlsContainer}>
              <TouchableOpacity
                style={[styles.controlButton, isMuted && styles.controlButtonActive]}
                onPress={() => setIsMuted(!isMuted)}
              >
                <MaterialCommunityIcons
                  name={isMuted ? "microphone-off" : "microphone"}
                  size={24}
                  color={isMuted ? "#FFFFFF" : "#111827"}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.controlButton, isVideoOff && styles.controlButtonActive]}
                onPress={() => setIsVideoOff(!isVideoOff)}
              >
                <MaterialCommunityIcons
                  name={isVideoOff ? "video-off" : "video"}
                  size={24}
                  color={isVideoOff ? "#FFFFFF" : "#111827"}
                />
              </TouchableOpacity>

              <TouchableOpacity style={styles.endCallButton} onPress={handleEndCall}>
                <MaterialCommunityIcons name="phone-hangup" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.quickActions}>
              <TouchableOpacity style={styles.actionButton}>
                <MaterialCommunityIcons name="file-document" size={20} color="#5E5CE6" />
                <Text style={styles.actionText}>View Records</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('PrescribeMedication', { prescribedBy: 13 ,appointmentId: appointment.appointmentId })}>
                <MaterialCommunityIcons name="pill" size={20} color="#5E5CE6" />
                <Text style={styles.actionText}>Prescribe</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <MaterialCommunityIcons name="note-text" size={20} color="#5E5CE6" />
                <Text style={styles.actionText}>Notes</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  preCallContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  preCallContent: {
    alignItems: 'center',
    maxWidth: 300,
  },
  preCallTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 16,
    marginBottom: 8,
  },
  preCallSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 16,
  },
  preCallDescription: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  patientInfo: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
    width: '100%',
  },
  patientName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  patientDetails: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  appointmentTime: {
    fontSize: 14,
    color: '#5E5CE6',
    fontWeight: '500',
  },
  joinButton: {
    backgroundColor: '#5E5CE6',
    borderRadius: 12,
    paddingHorizontal: 32,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  joinButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  callContainer: {
    flex: 1,
  },
  callHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  callTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  callTime: {
    fontSize: 14,
    color: '#6B7280',
  },
  videoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  videoPlaceholder: {
    backgroundColor: '#374151',
    borderRadius: 12,
    width: '100%',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoText: {
    color: '#6B7280',
    marginTop: 8,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 24,
    gap: 16,
  },
  controlButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButtonActive: {
    backgroundColor: '#EF4444',
  },
  endCallButton: {
    backgroundColor: '#EF4444',
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  actionButton: {
    alignItems: 'center',
    padding: 12,
  },
  actionText: {
    fontSize: 12,
    color: '#5E5CE6',
    marginTop: 4,
  },
});

export default TeleconsultationScreen;


