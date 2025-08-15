import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AuthScreen from './src/screens/AuthScreen';
import ProfileSetupScreen from './src/screens/ProfileSetupScreen';
import HomeScreen from './src/screens/HomeScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axiosClient from './src/api/axiosClient';
import Sample from './src/screens/Sample';

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [token, setToken] = useState<string | null>(null);
  const [isProfileComplete, setIsProfileComplete] = useState<boolean>(false);

  useEffect(() => {
    const loadAppState = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('token');
        if (storedToken) {
          axiosClient.defaults.headers.common['x-auth-token'] = storedToken;
          setToken(storedToken);

          // We need to fetch user data to check for profile completion.
          // This is a placeholder for a real API call to check if the user profile is complete.
          // You would need to implement this endpoint on your backend.
          const profileData = await axiosClient.get('/user/profile');
          if (profileData.data.isProfileComplete) {
            setIsProfileComplete(true);
          }
        }
      } catch (error) {
        console.error('Failed to load app state:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadAppState();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (token) {
    if (isProfileComplete) {
      return <HomeScreen onLogout={() => setToken(null)} />;
    } else {
      return <ProfileSetupScreen onProfileComplete={() => setIsProfileComplete(true)} />;
    }
  }

  return <AuthScreen onLogin={setToken} />;
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
