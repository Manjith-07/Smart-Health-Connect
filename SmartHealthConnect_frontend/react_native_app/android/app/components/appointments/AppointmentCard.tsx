import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { format } from 'date-fns';

interface AppointmentCardProps {
  appointment: any; // You can create a more specific Appointment type
  onCancel: (id: string) => void;
  onReschedule: (id: string) => void;
  onJoin: (id: string) => void;
}

const statusColors = {
  booked: '#5E5CE6',    // Purple
  completed: '#10B981', // Green
  missed: '#EF4444',     // Red
};

const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, onCancel, onReschedule, onJoin }) => {
  const isUpcoming = appointment.status === 'booked';
  const statusColor = statusColors[appointment.status] || '#6B7280';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.dateContainer}>
          <Text style={styles.dateDay}>{format(new Date(appointment.currentDate), 'd')}</Text>
          <Text style={styles.dateMonth}>{format(new Date(appointment.currentDate), 'MMM')}</Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.doctorName}>{appointment.doctorName}</Text>
          <Text style={styles.specialization}>{appointment.specializationName}</Text>
          <Text style={styles.hospitalName}>{appointment.hospitalName}</Text>
          <Text style={styles.time}>{format(new Date(appointment.currentDate), "EEEE 'at' h:mm a")}</Text>
        </View>
        <View style={[styles.statusIndicator, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{appointment.status}</Text>
        </View>
      </View>

      {/* Action buttons only show for upcoming appointments */}
      {isUpcoming && (
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionButton} onPress={() => onCancel(appointment.id)}>
            <Text style={styles.actionText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => onReschedule(appointment.id)}>
            <Text style={styles.actionText}>Reschedule</Text>
          </TouchableOpacity>
          {appointment.isJoinable && (
            <TouchableOpacity style={[styles.actionButton, styles.joinButton]} onPress={() => onJoin(appointment.id)}>
              <Icon name="video" size={16} color="#FFFFFF" />
              <Text style={[styles.actionText, styles.joinText]}>Join Call</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#3A3D4B', borderRadius: 16, padding: 16, marginBottom: 16 },
  header: { flexDirection: 'row', alignItems: 'center' },
  dateContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
    marginRight: 16,
    minWidth: 60,
  },
  dateDay: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF' },
  dateMonth: { fontSize: 14, color: 'rgba(255, 255, 255, 0.8)' },
  infoContainer: { flex: 1 },
  doctorName: { fontSize: 18, fontWeight: '600', color: '#FFFFFF' },
  specialization: { fontSize: 14, color: 'rgba(255, 255, 255, 0.7)', marginVertical: 4 },
  hospitalName: { fontSize: 14, color: '#FFFFFF' },
  time: { fontSize: 14, color: '#FFFFFF' },
  statusIndicator: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start' },
  statusText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' },
  actionsContainer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    marginTop: 16,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: { paddingHorizontal: 12, paddingVertical: 8, marginLeft: 10, borderRadius: 8 },
  actionText: { color: '#82E9AB', fontSize: 14, fontWeight: '500' },
  joinButton: { backgroundColor: '#4CAF50', flexDirection: 'row', alignItems: 'center' },
  joinText: { color: '#FFFFFF', marginLeft: 6 },
});

export default AppointmentCard;