import React, { useState, useEffect, useContext } from 'react';
import { View, Text, Alert, FlatList, TextInput, TouchableOpacity, ScrollView, Image, Dimensions, RefreshControl, Button } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { format, isBefore, startOfDay, differenceInDays, addDays } from 'date-fns';
import { getTasks, addTask, updateTask, deleteTask } from '../utils/api';
import AccessibilityContext from '../context/AccessibilityContext';
import RefreshContext from '../context/RefreshContext';
import styles from '../styles/TaskScreenStyles';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import AsyncStorage from '@react-native-async-storage/async-storage';

const screenHeight = Dimensions.get('window').height;

export default function TaskScreen() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const { fontSize, backgroundColor } = useContext(AccessibilityContext);
  const { refreshing, triggerRefresh } = useContext(RefreshContext);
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

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await getTasks();
        // Ensure response structure is correct before accessing tasks
        if (response && response.tasks) {
          setTasks(response.tasks);
          setFilteredTasks(response.tasks);
        } else {
          throw new Error('Invalid response format');
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to load tasks');
        console.error('Failed to load tasks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  useEffect(() => {
    filterTasks();
  }, [selectedDate, tasks]);

  const handleAddTask = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Validation Error', 'Task Title and Task Description cannot be empty.');
      return;
    }

    if (!dueDate) {
      Alert.alert('Validation Error', 'Please select a due date for the task.');
      return;
    }

    if (isBefore(startOfDay(dueDate), startOfDay(new Date()))) {
      Alert.alert('Validation Error', 'The due date cannot be in the past.');
      return;
    }

    try {
      const formattedDueDate = dueDate.toISOString().split('T')[0];
      if (editingTask) {
        await updateTask(editingTask.id, title, description, formattedDueDate);
        Alert.alert('Success', 'Task updated successfully');
      } else {
        await addTask(title, description, formattedDueDate);
        Alert.alert('Success', 'Task added successfully');
      }
      setTitle('');
      setDescription('');
      setDueDate(null);
      setEditingTask(null);

      const response = await getTasks();
      if (response && response.tasks) {
        setTasks(response.tasks);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to add/update task');
      console.error('Failed to add/update task:', error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      Alert.alert('Success', 'Task deleted successfully');
      const response = await getTasks();
      if (response && response.tasks) {
        setTasks(response.tasks);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to delete task');
      console.error('Failed to delete task:', error);
    }
  };

  const handleEditTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setDueDate(new Date(task.due_date));
    setEditingTask(task);
  };

  const filterTasks = () => {
    const filtered = tasks.filter(task => {
      const taskDate = startOfDay(new Date(task.due_date));
      const filterDate = startOfDay(new Date(selectedDate));
      return taskDate.getTime() === filterDate.getTime();
    });
    setFilteredTasks(filtered);
  };

  const renderDateButton = (date, label) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayName = format(date, 'EEE');
    const isToday = label === 'Today';
    return (
      <TouchableOpacity
        key={dateStr}
        style={[styles.dateButton, selectedDate === dateStr && styles.selectedDateButton]}
        onPress={() => setSelectedDate(dateStr)}
      >
        <Text style={styles.dateLabel}>{isToday ? 'Today' : format(date, 'dd MMM')}</Text>
        <Text style={styles.dateNumber}>{dayName}</Text>
      </TouchableOpacity>
    );
  };

  const fontSizeStyles = {
    small: styles.smallFont,
    medium: styles.mediumFont,
    large: styles.largeFont,
  };

  const getPriorityStyles = (dueDate) => {
    const daysLeft = differenceInDays(new Date(dueDate), new Date());
    if (daysLeft <= 1) {
      return { borderColor: 'red', label: 'High Priority', labelColor: 'red' };
    } else if (daysLeft <= 2) {
      return { borderColor: 'orange', label: 'Medium Priority', labelColor: 'orange' };
    } else if (daysLeft <= 5) {
      return { borderColor: 'yellow', label: 'Low Priority', labelColor: 'yellow' };
    } else {
      return { borderColor: 'green', label: 'No Priority', labelColor: 'green' };
    }
  };

  const renderItem = ({ item }) => {
    const priorityStyles = getPriorityStyles(item.due_date);
    return (
      <View style={[styles.taskItem, { borderLeftColor: priorityStyles.borderColor }]}>
        <TouchableOpacity onPress={() => setSelectedTask(selectedTask === item.id ? null : item.id)}>
          <View style={styles.taskInfo}>
            <Text style={[styles.taskTitle, fontSizeStyles[fontSize]]}>{item.title}</Text>
            <Text style={[styles.taskDescription, fontSizeStyles[fontSize]]}>{item.description}</Text>
            <Text style={[styles.taskDueDate, fontSizeStyles[fontSize]]}>Due: {format(new Date(item.due_date), 'dd-MM-yyyy')}</Text>
            <Text style={[styles.priorityLabel, { color: priorityStyles.labelColor }]}>{priorityStyles.label}</Text>
          </View>
          {selectedTask === item.id && (
            <View style={styles.taskActions}>
              <TouchableOpacity style={styles.editButton} onPress={() => handleEditTask(item)}>
                <Text style={[styles.editButtonText, fontSizeStyles[fontSize]]}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteTask(item.id)}>
                <Text style={[styles.deleteButtonText, fontSizeStyles[fontSize]]}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor }]}>
        <Text>Loading tasks...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Image source={require('../assets/taskimage.png')} style={styles.headerImage} />
      <Text style={styles.addTaskText}>Add Task</Text>
      <TextInput
        style={[styles.input, fontSizeStyles[fontSize]]}
        placeholder="Task Title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={[styles.input, fontSizeStyles[fontSize]]}
        placeholder="Task Description"
        value={description}
        onChangeText={setDescription}
      />
      <TouchableOpacity style={styles.horizontalButton} onPress={() => setShowDatePicker(true)}>
        <Text style={[styles.dateButtonText, fontSizeStyles[fontSize]]}>
          {dueDate ? format(dueDate, 'dd-MM-yyyy') : 'Select task date'}
        </Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={dueDate || new Date()}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) {
              setDueDate(selectedDate);
            }
          }}
        />
      )}
      <TouchableOpacity style={styles.button} onPress={handleAddTask}>
        <Text style={[styles.buttonText, fontSizeStyles[fontSize]]}>{editingTask ? "Update Task" : "Add Task"}</Text>
      </TouchableOpacity>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScrollContainer}>
        {renderDateButton(new Date(), 'Today')}
        {[...Array(10).keys()].map(i => renderDateButton(addDays(new Date(), i + 1), format(addDays(new Date(), i + 1), 'dd MMM')))}
      </ScrollView>
      {filteredTasks.length > 0 ? (
        <FlatList
          contentContainerStyle={styles.flatListContainer}
          data={filteredTasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={triggerRefresh} />
          }
        />
      ) : (
        <View style={styles.noTasksContainer}>
          <Text style={styles.noTasksText}>No tasks for this date.</Text>
        </View>
      )}
    </View>
  );
}
