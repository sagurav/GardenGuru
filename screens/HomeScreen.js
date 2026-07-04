import React, { useState, useEffect, useContext, useRef } from 'react';
import { SafeAreaView, View, Text, Image, FlatList, TouchableOpacity, Animated, RefreshControl, Button } from 'react-native';
import { getTasks } from '../utils/api';
import { format, isToday } from 'date-fns';
import AccessibilityContext from '../context/AccessibilityContext';
import RefreshContext from '../context/RefreshContext';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from '../styles/HomeScreenStyles';

const HomeScreen = () => {
  const [tasks, setTasks] = useState([]);
  const { fontSize, backgroundColor } = useContext(AccessibilityContext);
  const { refreshing, triggerRefresh } = useContext(RefreshContext);
  const [username, setUsername] = useState('');
  const opacity = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation(); // Use navigation for Logout

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await getTasks();
        
        // Check if the response and the tasks exist
        if (response && response.tasks) {
          const todayTasks = response.tasks.filter(task => isToday(new Date(task.due_date)));
          setTasks(todayTasks);
        } else {
          throw new Error('Invalid response structure');
        }
      } catch (error) {
        console.error('Failed to load tasks:', error);
      }
    };

    fetchTasks();

    // Fade in the image using Animated API
    Animated.timing(opacity, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [refreshing]); // Triggers when refreshing state changes

  useEffect(() => {
    const getUsername = async () => {
      try {
        const storedUsername = await AsyncStorage.getItem('username');
        if (storedUsername) {
          setUsername(storedUsername);
        }
      } catch (error) {
        console.error('Failed to load username:', error);
      }
    };

    getUsername();
  }, []);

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

  const renderItem = ({ item }) => (
    <View style={styles.taskItemContainer}>
      <TouchableOpacity style={styles.taskItem} onPress={() => handleTaskPress(item)}>
        <Text style={[styles.taskTitle, fontSizeStyles[fontSize]]}>{item.title}</Text>
        <Text style={[styles.taskDescription, fontSizeStyles[fontSize]]}>{item.description}</Text>
        <Text style={[styles.taskDueDate, fontSizeStyles[fontSize]]}>Due: {format(new Date(item.due_date), 'dd-MM-yyyy')}</Text>
      </TouchableOpacity>
    </View>
  );

  const handleTaskPress = (task) => {
    console.log('Task pressed:', task);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <Animated.View style={{ ...styles.imageContainer, opacity }}>
        <Image source={require('../assets/home-page3.png')} style={styles.image} />
      </Animated.View>
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>
          Hi Welcome {username}
        </Text>
        <Text style={styles.manageText}>Manage your Task and Ideas quickly</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.subtitle}>Today's Pending Tasks</Text>
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          ListEmptyComponent={<Text style={styles.noTasks}>Great! No pending tasks for today, add some and manage your time!</Text>}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={triggerRefresh} />
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
