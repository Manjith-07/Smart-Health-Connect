import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { cancelAppointmentService, getUpcomingAppointments } from '../../services/patientService';
import AppointmentCard from '../../components/appointments/AppointmentCard';
import { getCurrentSession } from '../../utils/refreshWrapper';

const UpcomingAppointmentsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const session = getCurrentSession();
      if (!session) {
        Alert.alert("Error", "No user session found. Please log in again.");
        navigation.replace('Login');
        return;
      }
      const patientId = session.id;

      const data = await getUpcomingAppointments(navigation, patientId);
      setAppointments(data);
    } catch (error) {
      Alert.alert("Error", "Could not fetch upcoming appointments.");
    } finally {
      setIsLoading(false);
    }
  };
  
  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [])
  );

  if (isLoading) {
    return <View style={styles.centerContainer}><ActivityIndicator color="#FFFFFF" /></View>;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AppointmentCard
            appointment={item}
            onCancel={(id) =>
              Alert.alert(
                "Cancel Appointment", 
                `Are you sure you want to cancel this appointment?`,
                [
                  {
                    text: "Go Back",
                    onPress: () => console.log("User dismissed the cancellation alert."),
                    style: "cancel", 
                  },
                  {
                    text: "Cancel",
                    onPress: async () => {
                      await cancelAppointmentService(navigation, id);
                      Alert.alert("Success", "Appointment cancelled successfully.");
                      await fetchData();
                    },
                    style: "destructive", 
                  },
                ],
                { cancelable: true } 
              )
            }
            onReschedule={(id) => {
              navigation.navigate("RescheduleScreen", { appointmentId: id });
            }}
            onJoin={(id) => {
              navigation.navigate("VideoCallScreen", { appointmentId: id, recipientName: item.doctorName || 'Doctor', role: 'patient' });
            }}
          />
        )}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={styles.emptyText}>You have no upcoming appointments.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1C1E26' },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1C1E26' },
  emptyText: { color: 'rgba(255, 255, 255, 0.7)', textAlign: 'center', marginTop: 50, fontSize: 16 },
});

export default UpcomingAppointmentsScreen;