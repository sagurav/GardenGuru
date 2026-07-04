import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://192.168.1.111:3000/api'; // Replace <YOUR_LOCAL_IP> with your actual IP address

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Interceptor to add the token to the headers for every request
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token'); // Retrieve token from AsyncStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`; // Attach token to Authorization header
  } else {
    console.warn('No token found, API call may fail.');
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// API to handle user signup
export const signup = async (username, password) => {
  try {
    const response = await api.post('/auth/signup', { username, password });
    console.log('Signup successful:', response.data);
    return response.data;
  } catch (error) {
    console.error('Signup Error:', error.response?.data || error.message);
    throw error;
  }
};

// API to handle user login and store the token
export const login = async (username, password) => {
  try {
    const response = await api.post('/auth/login', { username, password });

    // Log the full response to verify the token is received
    console.log('Login response:', response);

    // Check if the response has the token and store it
    if (response.data && response.data.token) {
      const token = response.data.token;
      await AsyncStorage.setItem('token', token);  // Store the token in AsyncStorage
      console.log('Token stored successfully:', token);
      return response.data;
    } else {
      throw new Error('Token not found in login response');
    }
  } catch (error) {
    console.error('Login Error:', error.response?.data || error.message);
    throw error;
  }
};

// API to get tasks (requires authentication)
export const getTasks = async () => {
  try {
    const response = await api.get('/tasks');
    console.log('Tasks fetched:', response.data);
    return response.data;
  } catch (error) {
    console.error('Fetch Tasks Error:', error.response?.data || error.message);
    throw error;
  }
};

// API to add a new task (requires authentication)
export const addTask = async (title, description, due_date) => {
  try {
    // Ensure the due_date is in ISO 8601 or YYYY-MM-DD format
    const formattedDate = due_date instanceof Date ? due_date.toISOString().split('T')[0] : due_date;

    console.log('Creating task with formatted data:', { title, description, due_date: formattedDate });

    const response = await api.post('/tasks', { title, description, due_date: formattedDate });

    // Log success
    console.log('Task created successfully:', response.data);
    
    return response.data;
  } catch (error) {
    // Log the full error response
    console.error('Error creating task:', error.response?.data || error.message);
    throw error;
  }
};

// API to update a task (requires authentication)
export const updateTask = async (id, title, description, due_date) => {
  try {
    const formattedDate = due_date instanceof Date ? due_date.toISOString().split('T')[0] : due_date;
    
    const response = await api.put(`/tasks/${id}`, { title, description, due_date: formattedDate });
    console.log('Task updated successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error updating task:', error.response?.data || error.message);
    throw error;
  }
};

// API to delete a task (requires authentication)
export const deleteTask = async (id) => {
  try {
    const response = await api.delete(`/tasks/${id}`);
    console.log('Task deleted successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error deleting task:', error.response?.data || error.message);
    throw error;
  }
};

export default api;
