// screens/records/HealthAnalyticsScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// --- Type Definitions ---
interface DashboardCardProps {
  title: string;
  icon: string;
  onActionPress?: () => void;
  children: React.ReactNode;
}

interface TimelineItemProps {
  icon: string;
  title: string;
  date: string;
  color: string;
  isLast?: boolean; // To know if we should draw the line past this item
}

// --- Sub-components with typed props ---
const DashboardCard: React.FC<DashboardCardProps> = ({ title, children, icon, onActionPress }) => (
    <View style={styles.card}>
        <View style={styles.cardHeader}>
            <Icon name={icon} size={22} color="#6D28D9" />
            <Text style={styles.cardTitle}>{title}</Text>
            {onActionPress && (
                <TouchableOpacity onPress={onActionPress}>
                    <Text style={styles.cardActionText}>View Details</Text>
                </TouchableOpacity>
            )}
        </View>
        <View style={styles.cardContent}>
            {children}
        </View>
    </View>
);

const TimelineItem: React.FC<TimelineItemProps> = ({ icon, title, date, color }) => (
    <View style={styles.timelineItem}>
        {/* This view is the circular icon on the timeline */}
        <View style={[styles.timelineIconContainer, { backgroundColor: color }]}>
            <Icon name={icon} size={20} color="#FFFFFF" />
        </View>
        {/* This view contains the text content */}
        <View style={styles.timelineContent}>
            <Text style={styles.timelineTitle}>{title}</Text>
            <Text style={styles.timelineDate}>{date}</Text>
        </View>
    </View>
);

// --- Main Screen Component ---
const HealthAnalyticsScreen: React.FC = () => {
  const timelineData: Omit<TimelineItemProps, 'isLast'>[] = [
    { icon: "calendar-check", title: "Appointment with Dr. Kumar", date: "Oct 15, 2023", color: "#3B82F6" },
    { icon: "file-chart", title: "Uploaded Blood Report", date: "Oct 12, 2023", color: "#10B981" },
    { icon: "camera", title: "Uploaded X-Ray Scan", date: "Sep 28, 2023", color: "#EF4444" },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Health Summary</Text>
        <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Last 6 Months</Text>
            <Icon name="chevron-down" size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>
      
      <DashboardCard title="Appointment Trends" icon="chart-bar" onActionPress={() => console.log('View Appointment Analytics')}>
          <View style={styles.chartPlaceholder}>
            <Icon name="chart-line" size={60} color="#E5E7EB" />
          </View>
          <Text style={styles.chartSubtext}>You had 3 appointments in the last 6 months.</Text>
      </DashboardCard>

      <DashboardCard title="Document Overview" icon="file-multiple-outline" onActionPress={() => console.log('View Document Analytics')}>
        <View style={styles.chartPlaceholder}>
            <Icon name="chart-pie" size={60} color="#E5E7EB" />
        </View>
        <Text style={styles.chartSubtext}>4 Prescriptions, 2 Reports, 1 Scan</Text>
      </DashboardCard>

      <DashboardCard title="Health Timeline" icon="timeline-text-outline">
        {/* The container for the timeline needs relative positioning for the line */}
        <View style={{ position: 'relative' }}>
          {/* The vertical line */}
          <View style={styles.timelineLine} />
          {timelineData.map((item, index) => (
            <TimelineItem 
              key={index} 
              {...item} 
              isLast={index === timelineData.length - 1} 
            />
          ))}
        </View>
      </DashboardCard>

    </ScrollView>
  );
};

// --- STYLES ---
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F9FAFB' 
  },
  scrollContent: { 
    padding: 16, 
    paddingBottom: 32 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 16 
  },
  headerTitle: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#1F2937' 
  },
  filterButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFFFFF', 
    paddingVertical: 8, 
    paddingHorizontal: 12, 
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB'
  },
  filterText: { 
    marginRight: 4, 
    color: '#4B5563', 
    fontWeight: '500' 
  },
  card: { 
    backgroundColor: '#FFFFFF', 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 16, 
    borderWidth: 1,
    borderColor: '#F3F4F6',
    elevation: 2, 
    shadowColor: '#374151', 
    shadowOpacity: 0.05, 
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 }
  },
  cardHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    borderBottomColor: '#F3F4F6', 
    paddingBottom: 12, 
    marginBottom: 12 
  },
  cardTitle: { 
    flex: 1,
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#1F2937', 
    marginLeft: 10 
  },
  cardActionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6D28D9',
  },
  cardContent: {},
  chartPlaceholder: { 
    height: 150, 
    backgroundColor: '#F9FAFB', 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  chartSubtext: { 
    textAlign: 'center', 
    color: '#6B7280', 
    fontSize: 12, 
    marginTop: 4 
  },
  timelineLine: {
    position: 'absolute',
    left: 19, // Center of the 40px icon container
    top: 10,  // Start below the first icon's top
    bottom: 10, // End above the last icon's bottom
    width: 2,
    backgroundColor: '#E5E7EB',
  },
  timelineItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 20 // Increased spacing
  },
  timelineIconContainer: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    justifyContent: 'center', 
    alignItems: 'center', 
    zIndex: 1, // Ensure icon is above the line
    backgroundColor: '#FFFFFF', // To punch a hole in the line
    borderWidth: 2,
    borderColor: '#E5E7EB'
  },
  timelineContent: {
    marginLeft: 16,
  },
  timelineTitle: { 
    fontSize: 15, 
    fontWeight: '600', 
    color: '#374151' 
  },
  timelineDate: { 
    fontSize: 13, 
    color: '#6B7280',
    marginTop: 2
  },
});

export default HealthAnalyticsScreen;