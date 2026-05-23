import axios from "axios";
import { Alert } from "react-native";
import { BASE_URL } from "../api/apiconfig";
import { apiWithRefresh, getCurrentAccessToken, refreshToken } from "../utils/refreshWrapper";
import { handleError } from "../utils/handleError";

export const registrationService = async (registrationData: any) => {
    try {
        console.log('Sending data to server:', registrationData);

        const response = await axios.post(
        `${BASE_URL}/auth/register`, 
        registrationData,
        {
            headers: {
            'Content-Type': 'application/json'
            }
        }
        );

        console.log('Server responded successfully:', response.data);
        Alert.alert('Success', 'Patient registered successfully!');
        
        return {'success': true}
    } catch (error: any) {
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

        return {'success': false}; 
    }
};

export const loginService = async (username: string, password: string) => {
    try {
        const body = new URLSearchParams();
        body.append('username', username.trim());
        body.append('password', password.trim());
        body.append('grant_type', 'password');
        const response = await axios.post(`${BASE_URL}/auth/token`, body.toString(), {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });

        return {'success': true, 'data': response.data}
    } catch (error) {
        if (
            typeof error === 'object' &&
            error !== null &&
            'message' in error &&
            (error as any).message === 'Network Error'
        ) {
            throw new Error('No internet connection');
        }
        throw new Error((error as any)?.response?.data?.message || 'Login failed');
    }
};

export const getDataService = async (navigation, entity) => {
    try {
        const response = await apiWithRefresh(
            async () => {
                const access_token = await getCurrentAccessToken();
                if (!access_token) {
                    throw new Error('No access token available');
                }
                
                return axios.get(`${BASE_URL}/auth/get_${entity}_data`, {
                    headers: {
                        Authorization: `Bearer ${access_token}` 
                    }
                });
            }, 
            refreshToken,
            navigation
        );
        
        return response.data;
    } catch (error: any) {
        handleError(error);
    }
};