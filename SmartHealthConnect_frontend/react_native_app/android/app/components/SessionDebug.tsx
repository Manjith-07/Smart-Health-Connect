import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SessionDebug = ({ navigation }) => {
  const [sessionData, setSessionData] = useState({});

  const checkAllStorage = async () => {
    try {
      const keys = ['userSession', 'access_token', 'refresh_token', 'user_role', 'user_data'];
      const data = {};
      
      for (const key of keys) {
        const value = await AsyncStorage.getItem(key);
        data[key] = value;
      }
      
      setSessionData(data);
      console.log('Session data:', data);
    } catch (error) {
      console.error('Error checking storage:', error);
    }
  };

  const clearAllStorage = async () => {
    try {
      await AsyncStorage.multiRemove(['userSession', 'access_token', 'refresh_token', 'user_role', 'user_data']);
      setSessionData({});
      console.log('All storage cleared');
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  };

  useEffect(() => {
    checkAllStorage();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Session Debug</Text>
      
      <ScrollView style={styles.scrollView}>
        {Object.entries(sessionData).map(([key, value]) => (
          <View key={key} style={styles.dataItem}>
            <Text style={styles.keyText}>{key}:</Text>
            <Text style={styles.valueText}>
              {value ? (value.length > 100 ? value.substring(0, 100) + '...' : value) : 'null'}
            </Text>
          </View>
        ))}
      </ScrollView>
      
      <TouchableOpacity style={styles.button} onPress={checkAllStorage}>
        <Text style={styles.buttonText}>Refresh Data</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button, { backgroundColor: '#EF4444' }]} onPress={clearAllStorage}>
        <Text style={styles.buttonText}>Clear All Storage</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.button, { backgroundColor: '#6B7280' }]} 
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1E26',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    marginBottom: 20,
  },
  dataItem: {
    backgroundColor: '#3A3D4B',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  keyText: {
    color: '#5E5CE6',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  valueText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'monospace',
  },
  button: {
    backgroundColor: '#5E5CE6',
    padding: 15,
    borderRadius: 10,
    marginVertical: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SessionDebug;


