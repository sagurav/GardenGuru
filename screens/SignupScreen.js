import React, { useState, useContext } from 'react';
import { View, TextInput, Button, Text, Alert, TouchableOpacity, ScrollView, RefreshControl, Image } from 'react-native';
import { signup } from '../utils/api';
import { useNavigation } from '@react-navigation/native';
import AccessibilityContext from '../context/AccessibilityContext';
import RefreshContext from '../context/RefreshContext';
import styles from '../styles/SignupScreenStyles';

export default function SignupScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigation = useNavigation();
  const { fontSize, backgroundColor } = useContext(AccessibilityContext);
  const { refreshing, triggerRefresh } = useContext(RefreshContext);

  const handleSignup = async () => {
    if (!username.trim() || !password.trim()) {
      // Show an error alert if username or password is empty
      Alert.alert('Validation Error', 'Please enter both username and password.');
      return;
    }

    try {
      await signup(username, password);
      Alert.alert('Signup successful', 'You can now log in.', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Login'),
        },
      ]);
    } catch (error) {
      setError('Signup failed');
      Alert.alert(
        'Signup failed',
        error.response?.data?.message || 'Network request failed'
      );
      console.error('Signup error:', error);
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
        <Image source={require('../assets/GardenGuruGif.gif')} style={styles.logo} />
      </View>

      <Text style={[styles.title, { textAlign: 'center' }]}>GardenGuru</Text>
      <Text style={[styles.subtitle, fontSizeStyles[fontSize], { textAlign: 'center' }]}>Sign Up</Text>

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
      <Button title="Sign Up" onPress={handleSignup} />

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={[styles.signupText, fontSizeStyles[fontSize], { textAlign: 'center' }]}>
          Already have an account? Log in
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
