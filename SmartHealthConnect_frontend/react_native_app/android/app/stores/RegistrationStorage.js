import AsyncStorage from '@react-native-async-storage/async-storage';

const REGISTRATION_DATA_KEY = '@registrationFormData';

// Saves the form data to storage
export const saveRegistrationData = async (data) => {
  try {
    const currentData = await loadRegistrationData();
    const newData = { ...currentData, ...data };
    const jsonValue = JSON.stringify(newData);
    await AsyncStorage.setItem(REGISTRATION_DATA_KEY, jsonValue);
  } catch (e) {
    console.error("Failed to save registration data", e);
  }
};

// Loads the form data from storage
export const loadRegistrationData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(REGISTRATION_DATA_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : {};
  } catch (e) {
    console.error("Failed to load registration data", e);
    return {};
  }
};

// Clears all registration data from storage
export const clearRegistrationData = async () => {
  try {
    await AsyncStorage.removeItem(REGISTRATION_DATA_KEY);
  } catch (e) {
    console.error("Failed to clear registration data", e);
  }
};