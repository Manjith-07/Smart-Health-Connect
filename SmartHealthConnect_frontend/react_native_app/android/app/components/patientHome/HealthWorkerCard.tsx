// components/HealthWorkerCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { BASE_URL } from '../../api/apiconfig';
import { format } from 'date-fns';

// --- Type Definitions ---
// Define the possible statuses for a visit
type VisitStatus = 'pending' | 'time_proposed' | 'scheduled' | 'reschedule_requested';

// Define the shape of a visit object
interface ActiveVisit {
  visitId: string;
  reason: string;
  workerName: string;
  status: VisitStatus;
  date: string; // The scheduled or proposed date
  workerGender: string;
}

interface HealthWorkerCardProps {
  activeVisits: ActiveVisit[]; 
  onVisitPress: (visitId: string) => void;
  token: string | null;
}

// --- NEW: Reusable Sub-component for the Status Badge ---
const StatusBadge: React.FC<{ status: VisitStatus }> = ({ status }) => {
    const getStatusStyle = () => {
        switch (status) {
            case 'pending':
                return { text: 'Pending', color: '#6B7280', icon: 'account-clock-outline' };
            case 'time_proposed':
                return { text: 'Confirmation Required', color: '#F59E0B', icon: 'alert-circle-outline' };
            case 'scheduled':
                return { text: 'Scheduled', color: '#3B82F6', icon: 'calendar-check' };
           case 'reschedule_requested':
                 return { text: 'Reschedule Requested', color: '#8B5CF6', icon: 'calendar-sync' };
            default:
                return { text: 'Unknown', color: '#6B7280', icon: 'help-circle' };
        }
    };
    const style = getStatusStyle();

    return (
        <View style={[styles.badge, { backgroundColor: `${style.color}20` }]}>
            <Icon name={style.icon} size={14} color={style.color} />
            <Text style={[styles.badgeText, { color: style.color }]}>{style.text}</Text>
        </View>
    );
};


// --- UPDATED: Reusable Sub-component for each visit item ---
const VisitItem: React.FC<{ item: ActiveVisit; onPress: () => void }> = ({ item, onPress }) => (
    <TouchableOpacity style={styles.visitItem} onPress={onPress}>
        <View style={styles.visitDetails}>
            <Text style={styles.visitReason} numberOfLines={1}>{item.reason}</Text>
            <Text style={styles.visitDate}>
                {format(new Date(item.date), "EEEE, dd MMM")} • by {item.workerGender === 'M' ? 'Mr.' : 'Ms.'} {item.workerName}
            </Text>
        </View>
        <StatusBadge status={item.status} />
    </TouchableOpacity>
);


// --- Main Card Component ---
const HealthWorkerCard: React.FC<HealthWorkerCardProps> = ({ activeVisits, onVisitPress, token}) => {
  const workerInfo = activeVisits.length > 0 ? activeVisits[0] : null;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>My Field Visits</Text>
      </View>
      
      {activeVisits.length > 0 ? (
        <FlatList
            data={activeVisits}
            keyExtractor={(item) => item.visitId}
            renderItem={({ item }) => (
                <VisitItem item={item} onPress={() => onVisitPress(item.visitId)} />
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            scrollEnabled={false} // Disable scroll if the list is short and inside another ScrollView
        />
      ) : (
        <View style={styles.emptyStateContainer}>
            <Icon name="calendar-month-outline" size={32} color="#6B7280" />
            <Text style={styles.emptyStateTitle}>No Active Visits</Text>
            <Text style={styles.emptyStateSubtitle}>Your scheduled and pending visits will appear here.</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingTop: 20,
        paddingHorizontal: 20,
        paddingBottom: 8, // Less bottom padding as items have their own
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 5,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: 12,
        marginBottom: 8,
    },
    title: { 
        fontSize: 18, 
        fontWeight: 'bold', 
        color: '#111827',
    },
    avatar: { 
        width: 40, 
        height: 40, 
        borderRadius: 20,
        backgroundColor: '#E5E7EB',
    },
    visitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
    },
    visitDetails: {
        flex: 1,
        marginRight: 8,
    },
    visitReason: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
    },
    visitDate: {
        fontSize: 13,
        color: '#6B7280',
        marginTop: 4,
    },
    separator: {
        height: 1,
        backgroundColor: '#F3F4F6',
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 12,
    },
    badgeText: {
        marginLeft: 4,
        fontSize: 12,
        fontWeight: 'bold',
    },
    emptyStateContainer: {
        alignItems: 'center',
        paddingVertical: 24,
    },
    emptyStateTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
        marginTop: 12,
    },
    emptyStateSubtitle: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 4,
        textAlign: 'center',
    },
});

export default HealthWorkerCard;