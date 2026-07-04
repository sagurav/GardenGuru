import React, { useContext, useState } from 'react';
import { View, Text, Button, TouchableOpacity, Alert } from 'react-native';
import AccessibilityContext from '../context/AccessibilityContext';
import styles from '../styles/SettingsScreenStyles';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import AsyncStorage from '@react-native-async-storage/async-storage';

const SettingsScreen = () => {
  const { fontSize, saveFontSize, backgroundColor, saveBackgroundColor, textContrast, saveTextContrast } = useContext(AccessibilityContext);
  const [showFontOptions, setShowFontOptions] = useState(false);
  const [showColorOptions, setShowColorOptions] = useState(false);
  const [showContrastOptions, setShowContrastOptions] = useState(false);
  
  const navigation = useNavigation(); // Use navigation for Logout

  // Set the logout button in the header
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button
          onPress={() => {
            // Add logout functionality here
            AsyncStorage.removeItem('username');  // Clear any stored user data
            navigation.replace('Login'); // Navigate to Login screen
          }}
          title="Logout"
          color="#ff0000" // You can adjust the color
        />
      ),
    });
  }, [navigation]);

  const fontSizeStyles = {
    small: styles.smallFont,
    medium: styles.mediumFont,
    large: styles.largeFont,
  };

  const handleFontSizeChange = (size) => {
    Alert.alert(
      'Confirm Change',
      `Do you want to change the font size to ${size}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'OK', onPress: () => {
            saveFontSize(size);
            Alert.alert('Font Size Changed', `Font size changed to ${size}`);
          }
        },
      ],
      { cancelable: true }
    );
  };

  const handleColorChange = (color, name) => {
    Alert.alert(
      'Confirm Change',
      `Do you want to change the background color to ${name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'OK', onPress: () => {
            saveBackgroundColor(color);
            Alert.alert('Background Color Changed', `Background color changed to ${name}`);
          }
        },
      ],
      { cancelable: true }
    );
  };

  const handleContrastChange = (contrast) => {
    Alert.alert(
      'Confirm Change',
      `Do you want to change the text contrast to ${contrast}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'OK', onPress: () => {
            saveTextContrast(contrast);
            Alert.alert('Text Contrast Changed', `Text contrast changed to ${contrast}`);
          }
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.section}>
        <TouchableOpacity onPress={() => setShowFontOptions(!showFontOptions)}>
          <Text style={[styles.title, styles.blueText, fontSizeStyles[fontSize]]}>Font Size</Text>
        </TouchableOpacity>
        {showFontOptions && (
          <View style={styles.optionsContainer}>
            <Button title="Small" onPress={() => handleFontSizeChange('small')} />
            <Button title="Medium" onPress={() => handleFontSizeChange('medium')} />
            <Button title="Large" onPress={() => handleFontSizeChange('large')} />
          </View>
        )}
      </View>

      <View style={styles.section}>
        <TouchableOpacity onPress={() => setShowColorOptions(!showColorOptions)}>
          <Text style={[styles.title, styles.blueText, fontSizeStyles[fontSize]]}>Background Color</Text>
        </TouchableOpacity>
        {showColorOptions && (
          <View style={styles.optionsContainer}>
            <TouchableOpacity
              style={[styles.colorButton, { backgroundColor: '#f8f9fa' }]}
              onPress={() => handleColorChange('#f8f9fa', 'Light Gray')}
            >
              <Text style={styles.colorButtonText}>Light Gray</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.colorButton, { backgroundColor: '#ffffe6' }]}
              onPress={() => handleColorChange('#ffffe6', 'Cream')}
            >
              <Text style={styles.colorButtonText}>Cream</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.colorButton, { backgroundColor: '#66e0ff' }]}
              onPress={() => handleColorChange('#66e0ff', 'Light Blue')}
            >
              <Text style={styles.colorButtonText}>Light Blue</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <TouchableOpacity onPress={() => setShowContrastOptions(!showContrastOptions)}>
          <Text style={[styles.title, styles.blueText, fontSizeStyles[fontSize]]}>Text Contrast</Text>
        </TouchableOpacity>
        {showContrastOptions && (
          <View style={styles.optionsContainer}>
            <Button title="Normal" onPress={() => handleContrastChange('normal')} />
            <Button title="High" onPress={() => handleContrastChange('high')} />
            <Button title="Low" onPress={() => handleContrastChange('low')} />
          </View>
        )}
      </View>
    </View>
  );
};

export default SettingsScreen;
