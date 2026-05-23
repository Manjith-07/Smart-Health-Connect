import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. Define the types for your state and the actions
interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  role: 'patient' | 'doctor' | 'admin' | 'worker' | null;
  username: string | null;
  tokenType: string | null;
  id: string | null;
  userId: number | null;
  isLoading: boolean; // To track initial hydration
  actions: {
    login: (tokens: {
      username: string | null | undefined;
      tokenType: string | null | undefined;
      id: string | null | undefined;
      accessToken: string; 
      refreshToken: string; 
      role: string; 
      userId: number;
}) => void;
    logout: () => void;
    setTokens: (tokens: { accessToken: string; refreshToken: string }) => void;
    finishInitialLoading: () => void;
  };
}

// 2. Create the store using the `persist` middleware
export const useAuthStore = create<AuthState>()(
  persist(
    // The `set` function is how you update the state
    (set) => ({
      // --- STATE ---
      accessToken: null,
      refreshToken: null,
      role: null,
      username: null,
      tokenType: null,
      id: null,
      isLoading: true, // Start in a loading state until hydrated
      userId: null,

      // --- ACTIONS ---
      actions: {
        login: (sessionData) => {
          console.log("Storing new session:", sessionData);
          set({
            accessToken: sessionData.accessToken,
            refreshToken: sessionData.refreshToken,
            role: sessionData.role as AuthState['role'],
            username: sessionData.username,
            tokenType: sessionData.tokenType,
            id: sessionData.id,
            userId: sessionData.userId
          });
        },
        logout: () => {
          console.log("Clearing session from store.");
          set({
            accessToken: null,
            refreshToken: null,
            role: null,
            username: null,
            tokenType: null,
            id: null,
            userId: null,
          });
          // Note: The persist middleware will automatically clear AsyncStorage
        },
        setTokens: (tokens) => {
          // Used for token refresh
          set({
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
          });
        },
        finishInitialLoading: () => {
            set({ isLoading: false });
        }
      },
    }),
    {
      // --- PERSISTENCE CONFIGURATION ---
      name: 'auth-session-storage', // The key used in AsyncStorage
      storage: createJSONStorage(() => AsyncStorage), // Specify AsyncStorage as the storage medium
      
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        role: state.role,
        username: state.username,
        id: state.id,
        tokenType: state.tokenType,
        userId: state.userId
      }),

      // This function runs after the state has been hydrated from AsyncStorage
      onRehydrateStorage: (state) => {
        console.log("Hydration finished.");
        state.isLoading = false;
      },
    }
  )
);

// --- Custom Hooks for easier access ---
// This pattern prevents re-renders on components that only use actions
export const useAuthToken = () => useAuthStore((state) => state.accessToken);
export const useAuthRole = () => useAuthStore((state) => state.role);
export const useAuthId = () => useAuthStore((state) => state.id);
export const useUserSession = () => useAuthStore((state) => ({
  accessToken: state.accessToken,
  refreshToken: state.refreshToken,
  id: state.id,
  username: state.username,
  role: state.role,
  tokenType: state.tokenType,
  userId: state.userId
}));
export const useIsAuthLoading = () => useAuthStore((state) => state.isLoading);
export const useAuthActions = () => useAuthStore((state) => state.actions);