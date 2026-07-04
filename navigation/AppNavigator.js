import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Text } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import AboutScreen from '../screens/AboutScreen';
import SettingsScreen from '../screens/SettingsScreen';
import SplashScreen from '../screens/SplashScreen';
import TaskScreen from '../screens/TaskScreen';
import ARScreen from '../screens/ARScreen'; // AR screen
import AccessibilityContext from '../context/AccessibilityContext';
import styles from '../styles/AppNavigatorStyles';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  const { fontSize } = useContext(AccessibilityContext);

  const fontSizeStyles = {
    small: styles.smallFont,
    medium: styles.mediumFont,
    large: styles.largeFont,
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Tasks') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'Settings') {
            iconName = focused ? 'settings' : 'settings-outline';
          } else if (route.name === 'About') {
            iconName = focused ? 'information-circle' : 'information-circle-outline';
          } else if (route.name === 'AR') {  // AR tab for camera
            iconName = focused ? 'camera' : 'camera-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          display: 'flex',
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarLabel: ({ focused, color }) => (
            <Text style={[styles.tabBarLabel, fontSizeStyles[fontSize]]}>Home</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="Tasks" 
        component={TaskScreen} 
        options={{
          tabBarLabel: ({ focused, color }) => (
            <Text style={[styles.tabBarLabel, fontSizeStyles[fontSize]]}>Tasks</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="AR" 
        component={ARScreen} 
        options={{
          tabBarLabel: ({ focused, color }) => (
            <Text style={[styles.tabBarLabel, fontSizeStyles[fontSize]]}>AR</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{
          tabBarLabel: ({ focused, color }) => (
            <Text style={[styles.tabBarLabel, fontSizeStyles[fontSize]]}>Settings</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="About" 
        component={AboutScreen} 
        options={{
          tabBarLabel: ({ focused, color }) => (
            <Text style={[styles.tabBarLabel, fontSizeStyles[fontSize]]}>About</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="ARScreen" component={ARScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
