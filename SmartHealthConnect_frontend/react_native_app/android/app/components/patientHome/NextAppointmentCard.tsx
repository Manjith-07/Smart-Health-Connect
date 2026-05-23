import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { format } from 'date-fns';

interface AppointmentCardProps {
  appointment: any; // You can create a more specific type
  onBook: () => void;
  onJoin: () => void;
}

const NextAppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, onBook, onJoin }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Next Appointment</Text>
      {appointment ? (
        <>
          <Text style={styles.date}>{format(new Date(appointment.currentDate), 'EEE, MMM d')}</Text>
          <Text style={styles.time}>{format(new Date(appointment.currentDate), 'h:mm a')}</Text>
          <View style={styles.doctorRow}>
            <Text style={styles.doctorName}>{appointment.doctorName}</Text>
            {appointment.isConfirmed && (
              <Icon name="check-circle" size={18} color="#10B981" />
            )}
          </View>
          <Text style={styles.hospital}>{appointment.hospitalName}</Text>
        </>
      ) : (
        <Text style={styles.noAppointmentText}>No upcoming appointments</Text>
      )}
      {appointment && appointment.isJoinable ? (
        <TouchableOpacity style={styles.button} onPress={onJoin}>
          <Text style={styles.buttonText}>Join Appointment</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.button} onPress={onBook}>
          <Text style={styles.buttonText}>Book Appointment</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        marginBottom: 16, // Use marginBottom for vertical stacking
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    title: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 16 },
    date: { fontSize: 16, fontWeight: '600', color: '#374151' },
    time: { fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 8 },
    doctorRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    doctorName: { fontSize: 16, color: '#111827', marginRight: 6 },
    hospital: { fontSize: 14, color: '#6B7280', marginBottom: 16 },
    noAppointmentText: { flex: 1, fontSize: 16, color: '#6B7280', marginVertical: 20, textAlign: 'center' },
    button: {
        backgroundColor: '#5E5CE6',
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 'auto', // Pushes button to the bottom if there's extra space
    },
    buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});

export default NextAppointmentCard;