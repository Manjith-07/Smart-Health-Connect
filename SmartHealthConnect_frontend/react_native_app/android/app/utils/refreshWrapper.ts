import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BASE_URL } from '../api/apiconfig';
import { useAuthToken, useAuthActions, useUserSession } from '../stores/useAuthStore';
import { useAuthStore } from '../stores/useAuthStore';
const { logout, login } = useAuthStore.getState().actions;

export function getCurrentAccessToken() {
    // const sessionStr = await AsyncStorage.getItem('userSession');
    const token = useAuthStore.getState().accessToken;
    return token;
}

export function getUserId() {
    // const sessionStr = await AsyncStorage.getItem('userSession');
    const userId = useAuthStore.getState().userId;
    return userId;
}

export function getCurrentRole() {
    const role = useAuthStore.getState().role;
    return role;
}

export function getCurrentSession() {
    const { accessToken, refreshToken, role, username, id, token_type } = useAuthStore.getState();
    
    if (!accessToken) {
        return null;
    }
    
    return { accessToken, refreshToken, role, username, id, token_type };
}

export function getActorId() {
    const { id } = useAuthStore.getState();
    return id;
}

export async function refreshToken(session: any): Promise<boolean> {
    try {
        const current_refresh_token = session.refresh_token;

        if (!current_refresh_token) {
            console.warn("No refresh token available");
            return false;
        }

        const refresh_data = {
            refresh_token: current_refresh_token
        }

        const res = await axios.post(`${BASE_URL}/auth/refresh`, refresh_data, {
            headers: { "Content-Type": "application/json" }
        });

        if (res.status !== 200) {
            //throw new Error('Failed to refresh token');
            console.error('Failed to refresh token', res.statusText);
            return false;
        }

        const data = await res.data;
        
        session.access_token = data.access_token;
        session.refresh_token = data.refresh_token;

        //await AsyncStorage.setItem('userSession', JSON.stringify(session));
        //useUserStore.getState().setUser(session);
        login(session);
        return true;
    } catch (err) {
        console.error("Auto refresh failed", err);
        return false;
        // Optional: logout or show error
    }
}

export async function apiWithRefresh<T>(
  apiCall: () => Promise<T>,
  refreshToken: (session: any) => Promise<boolean>,
  navigation: any
): Promise<T> {
  try {
    return await apiCall();
  } catch (err: any) {
    if (err.response && err.response.status === 401) {
        //const session = await AsyncStorage.getItem('userSession');
        const session = getCurrentSession();
        if (!session) {
            navigation.replace('Login');
            return Promise.reject(new Error('No user session found'));
        }

        const success = await refreshToken(session);
        if (!success) {
            if (session.role) { // role will be present only if user is logged in
                logout();
                if (session.role === 'patient') {
                    navigation.replace('Login');
                }
            }
            return Promise.reject(new Error('Failed to refresh token'));
        }
      
      await new Promise(res => setTimeout(res, 200));
      return await apiCall();
    }
    throw err;
  }
}