import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

// Import the list screens
import UpcomingAppointmentsScreen from '../patient/UpcomingAppointmentsScreen';
import PastAppointmentsScreen from '../patient/PastAppointmentsScreen';

const TopTab = createMaterialTopTabNavigator();

const AppointmentsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  return (
    <LinearGradient colors={['#1C1E26', '#2A2D3A']} style={{ flex: 1 }}>
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {/* <Text style={styles.headerTitle}>My Appointments</Text> */}
      </View>
      <TopTab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#FFFFFF',
          tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.6)',
          tabBarStyle: {
            backgroundColor: '#1C1E26',
          },
          tabBarIndicatorStyle: {
            backgroundColor: '#5E5CE6',
            height: 3,
          },
          tabBarLabelStyle: {
            textTransform: 'capitalize',
            fontWeight: '600',
            fontSize: 16,
          },
        }}
      >
        <TopTab.Screen name="Upcoming" component={UpcomingAppointmentsScreen} initialParams={{ navigation }}/>
        <TopTab.Screen name="Past" component={PastAppointmentsScreen} initialParams={{ navigation }}/>
      </TopTab.Navigator>

      {/* Floating Action Button (FAB) */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('BookAppointmentScreen')} // Navigate to booking screen
      >
        <Icon name="plus" size={30} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 20, paddingTop: 10, backgroundColor: '#1C1E26'},
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#5E5CE6',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
});

export default AppointmentsScreen;