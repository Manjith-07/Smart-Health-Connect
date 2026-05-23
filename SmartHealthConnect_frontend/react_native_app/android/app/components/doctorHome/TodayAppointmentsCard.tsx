import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface TodayAppointmentsCardProps {
  appointments: {
    total: number;
    completed: number;
    pending: number;
    nextAppointment: {
      patientName: string;
      startTime: string;
      type: string;
      appointmentId: number;
    };
  };
  onViewAll: () => void;
  onJoinConsultation: (appointmentId: number) => void;
}

const TodayAppointmentsCard: React.FC<TodayAppointmentsCardProps> = ({
  appointments,
  onViewAll,
  onJoinConsultation,
}) => {
  const progressPercentage = appointments.total > 0 ? (appointments.completed / appointments.total) * 100 : 0;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Icon name="calendar-today" size={20} color="#5E5CE6" />
          <Text style={styles.title}>Today's Appointments</Text>
        </View>
        <TouchableOpacity onPress={onViewAll} style={styles.viewAllButton}>
          <Text style={styles.viewAllText}>View All</Text>
          <Icon name="chevron-right" size={16} color="#5E5CE6" />
        </TouchableOpacity>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{appointments.total}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: '#10B981' }]}>{appointments.completed}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: '#F59E0B' }]}>{appointments.pending}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressBar, { width: `${progressPercentage}%` }]} />
        </View>
        <Text style={styles.progressText}>{Math.round(progressPercentage)}% Complete</Text>
      </View>

      {appointments.nextAppointment && (
        <View style={styles.nextAppointmentContainer}>
          <View style={styles.nextAppointmentHeader}>
            <Icon name="clock-outline" size={16} color="#6B7280" />
            <Text style={styles.nextAppointmentLabel}>Next Appointment</Text>
          </View>
          <View style={styles.nextAppointmentDetails}>
            <Text style={styles.patientName}>{appointments.nextAppointment.patientName}</Text>
            <View style={styles.timeTypeContainer}>
              {/* <Text style={styles.appointmentTime}>{appointments.nextAppointment.startTime}</Text> */}
              <Text style={styles.appointmentTime}>
                {new Date(appointments.nextAppointment.startTime).toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: true
                })}
              </Text>
              <View style={styles.typeBadge}>
                <Text style={styles.typeText}>{appointments.nextAppointment.type}</Text>
              </View>
            </View>
            {appointments.nextAppointment.type === 'Teleconsultation' && (
              <TouchableOpacity 
                style={styles.joinButton}
                onPress={() => onJoinConsultation(appointments.nextAppointment.appointmentId)}
              >
                <Icon name="video" size={16} color="#FFFFFF" />
                <Text style={styles.joinButtonText}>Join</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 8,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#5E5CE6',
    marginRight: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E5E7EB',
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressTrack: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#5E5CE6',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  nextAppointmentContainer: {
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  nextAppointmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  nextAppointmentLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginLeft: 6,
  },
  nextAppointmentDetails: {
    marginLeft: 22,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  timeTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  appointmentTime: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  typeBadge: {
    backgroundColor: '#5E5CE6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  typeText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  joinButton: {
    backgroundColor: '#10B981',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  joinButtonText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
    marginLeft: 4,
  },
});

export default TodayAppointmentsCard;
