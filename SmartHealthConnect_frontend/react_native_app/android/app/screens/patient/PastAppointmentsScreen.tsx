import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getActorId } from '../../utils/refreshWrapper';
import { getPastAppointments } from '../../services/patientService';
import AppointmentCard from '../../components/appointments/AppointmentCard';

const PastAppointmentsScreen: React.FC = ({ navigation }) => {
  // const { token } = useAuth();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const patientId = getActorId();

  if (!patientId) {
    Alert.alert("Error", "No patient ID found.");
    return;
  }

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        // if (!token) return;
        setIsLoading(true);
        try {
          const data = await getPastAppointments(navigation, patientId);
          setAppointments(data);
        } catch (error) {
          Alert.alert("Error", "Could not fetch upcoming appointments.");
        } finally {
          setIsLoading(false);
        }
      };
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
            onCancel={(id) => Alert.alert("Cancel", `Cancel appointment ${id}?`)}
            onReschedule={(id) => Alert.alert("Reschedule", `Reschedule appointment ${id}?`)}
            onJoin={(id) => Alert.alert("Join Call", `Joining call for appointment ${id}...`)}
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

export default PastAppointmentsScreen;