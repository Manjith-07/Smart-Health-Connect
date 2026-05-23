import { Alert } from "react-native";

export const handleError = (error) => {
	if (error.response) {
		console.error('Data:', error.response.data);
		console.error('Status:', error.response.status);
		console.error('Headers:', error.response.headers);
		Alert.alert(
			`Error: ${error.response.status}`,
			`Something went wrong on the server. ${error.response.data?.message || ''}`
		);
	} else if (error.request) {
		console.error('Request Error:', error.request);
		Alert.alert('Network Error', 'Could not connect to the server. Please check your internet connection.');
	} else {
		console.error('Error:', error.message);
		Alert.alert('Error', 'An unexpected error occurred.');
	}
	return null;
}