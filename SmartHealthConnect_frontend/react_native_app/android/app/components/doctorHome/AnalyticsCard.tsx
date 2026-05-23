import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface AnalyticsCardProps {
  analytics: {
    weeklyPatients: number;
    avgConsultationTime: number;
    satisfactionRate: number;
  };
  onViewDetails: () => void;
}

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({
  analytics,
  onViewDetails,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Icon name="chart-line" size={20} color="#5E5CE6" />
          <Text style={styles.title}>This Week's Analytics</Text>
        </View>
        <TouchableOpacity onPress={onViewDetails} style={styles.viewDetailsButton}>
          <Text style={styles.viewDetailsText}>Details</Text>
          <Icon name="chevron-right" size={16} color="#5E5CE6" />
        </TouchableOpacity>
      </View>

      <View style={styles.analyticsContainer}>
        <View style={styles.analyticsRow}>
          <View style={styles.analyticsItem}>
            <View style={[styles.iconContainer, { backgroundColor: '#DBEAFE' }]}>
              <Icon name="account-group" size={20} color="#2563EB" />
            </View>
            <View style={styles.analyticsTextContainer}>
              <Text style={styles.analyticsNumber}>{analytics.weeklyPatients}</Text>
              <Text style={styles.analyticsLabel}>Patients Seen</Text>
            </View>
          </View>
          
          <View style={styles.analyticsItem}>
            <View style={[styles.iconContainer, { backgroundColor: '#FEF3C7' }]}>
              <Icon name="clock-outline" size={20} color="#D97706" />
            </View>
            <View style={styles.analyticsTextContainer}>
              <Text style={styles.analyticsNumber}>{analytics.avgConsultationTime}m</Text>
              <Text style={styles.analyticsLabel}>Avg. Time</Text>
            </View>
          </View>
        </View>

        <View style={styles.satisfactionContainer}>
          <View style={styles.satisfactionHeader}>
            <Icon name="star" size={16} color="#F59E0B" />
            <Text style={styles.satisfactionLabel}>Patient Satisfaction</Text>
          </View>
          <View style={styles.satisfactionRating}>
            <Text style={styles.satisfactionNumber}>{analytics.satisfactionRate}</Text>
            <Text style={styles.satisfactionMax}>/5.0</Text>
          </View>
          <View style={styles.starsContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Icon
                key={star}
                name={star <= Math.floor(analytics.satisfactionRate) ? "star" : "star-outline"}
                size={16}
                color="#F59E0B"
                style={styles.star}
              />
            ))}
          </View>
        </View>
      </View>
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
  viewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewDetailsText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#5E5CE6',
    marginRight: 4,
  },
  analyticsContainer: {
    gap: 16,
  },
  analyticsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  analyticsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  analyticsTextContainer: {
    flex: 1,
  },
  analyticsNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  analyticsLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  satisfactionContainer: {
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    alignItems: 'center',
  },
  satisfactionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  satisfactionLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginLeft: 6,
  },
  satisfactionRating: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  satisfactionNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  satisfactionMax: {
    fontSize: 16,
    color: '#6B7280',
    marginLeft: 4,
  },
  starsContainer: {
    flexDirection: 'row',
  },
  star: {
    marginHorizontal: 2,
  },
});

export default AnalyticsCard;

