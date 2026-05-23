import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { hardcodedLoginService } from '../services/hardcodedAuthService';

const TestAuth = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [result, setResult] = useState('');

  const testLogin = async () => {
    try {
      setResult('Testing login...');
      const response = await hardcodedLoginService(username, password);
      setResult(`Login successful! Role: ${response.data.user.role}`);
      console.log('Test login response:', response);
    } catch (error) {
      setResult(`Login failed: ${error.message}`);
      console.error('Test login error:', error);
    }
  };

  const testAllUsers = async () => {
    const users = [
      { username: 'admin', password: 'admin123' },
      { username: 'doctor_sarah', password: 'doctor123' },
      { username: 'patient_john', password: 'patient123' },
      { username: 'worker_mike', password: 'worker123' }
    ];

    for (const user of users) {
      try {
        const response = await hardcodedLoginService(user.username, user.password);
        console.log(`✅ ${user.username} login successful:`, response.data.user.role);
      } catch (error) {
        console.log(`❌ ${user.username} login failed:`, error.message);
      }
    }
    setResult('Check console for all test results');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Authentication Test</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        placeholderTextColor="#666"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholderTextColor="#666"
      />
      
      <TouchableOpacity style={styles.button} onPress={testLogin}>
        <Text style={styles.buttonText}>Test Login</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.button} onPress={testAllUsers}>
        <Text style={styles.buttonText}>Test All Users</Text>
      </TouchableOpacity>
      
      <Text style={styles.result}>{result}</Text>
      
      <TouchableOpacity 
        style={styles.button} 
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
  input: {
    width: 250,
    height: 50,
    backgroundColor: '#3A3D4B',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    color: '#FFFFFF',
    fontSize: 16,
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
  result: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 20,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});

export default TestAuth;


