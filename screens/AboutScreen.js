import React, { useState, useContext } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Button } from 'react-native';
import styles from '../styles/AboutScreenStyles';
import AccessibilityContext from '../context/AccessibilityContext';
import licenses from '../licenses.json'; // Adjust the path as necessary
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import AsyncStorage from '@react-native-async-storage/async-storage';

const AboutScreen = () => {
  const { fontSize, backgroundColor } = useContext(AccessibilityContext);
  const [showLicenses, setShowLicenses] = useState(false);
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

  const handleToggleLicenses = () => {
    setShowLicenses(!showLicenses);
  };

  return (
    <ScrollView contentContainerStyle={[styles.scrollContainer, { backgroundColor }]}>
      <View style={[styles.innerContainer, { backgroundColor }]}>
        <View style={styles.headerContainer}>
          <Icon name="information-circle-outline" size={24} color="#000099" />
          <Text style={[styles.title, fontSizeStyles[fontSize], { color: '#000099' }]}>About this App</Text>
        </View>
        <Text style={[styles.description, fontSizeStyles[fontSize]]}>
          This application is designed to help users manage their tasks efficiently. 
          It includes features like task creation, editing, deletion, and viewing tasks by due dates.
        </Text>

        <View style={styles.headerContainer}>
          <Icon name="bulb-outline" size={24} color="#000099" />
          <Text style={[styles.sectionTitle, fontSizeStyles[fontSize], { color: '#000099' }]}>Purpose</Text>
        </View>
        <Text style={[styles.text, fontSizeStyles[fontSize]]}>
          The primary purpose of this application is to provide users with a simple and effective way 
          to manage their daily tasks. Whether it's a personal to-do list or professional task management, 
          this app aims to help users stay organized and productive.
        </Text>

        <View style={styles.headerContainer}>
          <Icon name="list-outline" size={24} color="#000099" />
          <Text style={[styles.sectionTitle, fontSizeStyles[fontSize], { color: '#000099' }]}>Features</Text>
        </View>
        <View>
          <Text style={[styles.text, fontSizeStyles[fontSize]]}>
            <Text style={[styles.boldText, fontSizeStyles[fontSize]]}>1. Task Creation:</Text> Easily create tasks with titles, descriptions, and due dates.
          </Text>
          <Text style={[styles.text, fontSizeStyles[fontSize]]}>
            <Text style={[styles.boldText, fontSizeStyles[fontSize]]}>2. Task Editing:</Text> Edit existing tasks to update their details.
          </Text>
          <Text style={[styles.text, fontSizeStyles[fontSize]]}>
            <Text style={[styles.boldText, fontSizeStyles[fontSize]]}>3. Task Deletion:</Text> Remove tasks that are no longer needed.
          </Text>
          <Text style={[styles.text, fontSizeStyles[fontSize]]}>
            <Text style={[styles.boldText, fontSizeStyles[fontSize]]}>4. Due Date Management:</Text> View tasks by their due dates to prioritize effectively.
          </Text>
        </View>

        <TouchableOpacity onPress={handleToggleLicenses}>
          <View style={styles.headerContainer}>
            <Icon name="book-outline" size={24} color="#000099" />
            <Text style={[styles.sectionTitle, fontSizeStyles[fontSize], { color: '#000099' }]}>
              {showLicenses ? "Hide Open Source Licenses" : "Show Open Source Licenses"}
            </Text>
          </View>
        </TouchableOpacity>
        
        {showLicenses && (
          <View>
            {Object.keys(licenses).map((key) => (
              <View key={key} style={styles.licenseContainer}>
                <Text style={[styles.licenseName, fontSizeStyles[fontSize]]}>{key}</Text>
                <Text style={[styles.licenseText, fontSizeStyles[fontSize]]}>{licenses[key].licenses}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default AboutScreen;
