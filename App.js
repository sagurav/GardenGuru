import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigation/AppNavigator';
import * as Notifications from 'expo-notifications';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { RefreshProvider } from './context/RefreshContext';
import { Platform } from 'react-native';

export default function App() {
  useEffect(() => {
    // Request notification permissions when the app starts
    const requestPermissions = async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('You need to enable notifications for this app to work properly.');
      }
    };

    requestPermissions();
  }, []);

  // Handle foreground notifications
  useEffect(() => {
    const subscription = Notifications.addNotificationReceivedListener(notification => {
      console.log("Notification received while app is running:", notification);
    });

    return () => subscription.remove();
  }, []);

  return (
    <RefreshProvider>
      <AccessibilityProvider>
        <AppNavigator />
      </AccessibilityProvider>
    </RefreshProvider>
  );
}
