import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function FormInput({ label, ...props }) {
  return (
    <View style={styles.container}>
      {/* The label is now styled for the dark theme */}
      <Text style={styles.label}>{label}</Text>
      {/* The input field is also restyled */}
      <TextInput
        style={styles.input}
        placeholderTextColor="rgba(255, 255, 255, 0.5)" // Softer placeholder color
        {...props}
      />
    </View>
  );
}

// --- Styles updated for the new dark theme ---
const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    width: '100%',
  },
  label: {
    marginBottom: 8,
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)', // White but slightly transparent
    fontWeight: '500',
  },
  input: {
    width: '100%',
    backgroundColor: '#3A3D4B', // Dark input background
    borderRadius: 15,
    height: 55,
    paddingHorizontal: 20,
    color: '#FFFFFF', // White text color
    fontSize: 16,
  },
});