import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const DebugNavigation = ({ navigation }) => {
  const testNavigation = (routeName) => {
    console.log('Testing navigation to:', routeName);
    try {
      navigation.navigate(routeName);
      console.log('Navigation successful to:', routeName);
    } catch (error) {
      console.error('Navigation failed to:', routeName, error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Debug Navigation</Text>
      
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => testNavigation('AdminStack')}
      >
        <Text style={styles.buttonText}>Test Admin Navigation</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => testNavigation('DoctorTabNavigator')}
      >
        <Text style={styles.buttonText}>Test Doctor Navigation</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => testNavigation('PatientTabNavigator')}
      >
        <Text style={styles.buttonText}>Test Patient Navigation</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#1C1E26',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#5E5CE6',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    width: 250,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DebugNavigation;

