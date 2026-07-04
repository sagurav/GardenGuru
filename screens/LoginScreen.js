import React, { useState, useContext } from 'react';
import { View, TextInput, Button, Text, Alert, TouchableOpacity, ScrollView, RefreshControl, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login } from '../utils/api';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/LoginScreenStyles';
import AccessibilityContext from '../context/AccessibilityContext';
import RefreshContext from '../context/RefreshContext';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigation = useNavigation();
  const { fontSize, backgroundColor } = useContext(AccessibilityContext);
  const { refreshing, triggerRefresh } = useContext(RefreshContext);

  // Handle login validation
  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      // Show an error alert if username or password is empty
      Alert.alert('Validation Error', 'Please enter both username and password.');
      return;
    }

    try {
      const response = await login(username, password);

      if (response.token) {
        await AsyncStorage.setItem('token', response.token);
        Alert.alert('Login successful', 'Welcome!', [
          { text: 'OK', onPress: () => navigation.navigate('Main') }
        ]);
      } else {
        throw new Error('Token not found in login response');
      }
    } catch (error) {
      setError('Login failed');
      Alert.alert('Login failed', error.response?.data?.message || 'Network request failed');
      console.error('Login error:', error);
    }
  };

  const handleRefresh = () => {
    setUsername('');
    setPassword('');
    setError('');
    triggerRefresh();
  };

  const fontSizeStyles = {
    small: styles.smallFont,
    medium: styles.mediumFont,
    large: styles.largeFont,
  };

  return (
    <ScrollView
      contentContainerStyle={[styles.container, { backgroundColor }]}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
    >
      <View style={styles.logoContainer}>
        <Image source={require('../assets/GardenGuruPNG.png')} style={styles.logo} />
      </View>

      <Text style={[styles.title, { textAlign: 'center' }]}>GardenGuru</Text>
      <Text style={[styles.subtitle, fontSizeStyles[fontSize], { textAlign: 'center' }]}>Login</Text>

      <TextInput
        style={[styles.input, fontSizeStyles[fontSize]]}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={[styles.input, fontSizeStyles[fontSize]]}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error ? <Text style={[styles.error, fontSizeStyles[fontSize]]}>{error}</Text> : null}
      <Button title="Login" onPress={handleLogin} />

      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={[styles.signupText, fontSizeStyles[fontSize], { textAlign: 'center' }]}>
          Don't have an account? Sign up
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
