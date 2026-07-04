import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, Image } from 'react-native';
import { Camera, CameraType } from 'expo-camera/legacy';
import * as MediaLibrary from 'expo-media-library';
import { addTask } from '../utils/api'; // Import your addTask function from the API

const ARScreen = () => {
  const [hasPermission, setHasPermission] = useState(null);
  const [cameraRef, setCameraRef] = useState(null);
  const [type, setType] = useState(CameraType.back);
  const [detectedObject, setDetectedObject] = useState(null); // Placeholder for detected object
  const [isProcessing, setIsProcessing] = useState(false); // Simulate AI processing
  const [taskSuggestion, setTaskSuggestion] = useState(null); // Store the suggested task
  const [capturedImage, setCapturedImage] = useState(null); // Store the captured image URI
  const [additionalInfo, setAdditionalInfo] = useState(null); // Additional info about soil/plant
  const [isTimeout, setIsTimeout] = useState(false); // Handle 5-second timeout

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleCapture = async () => {
    if (cameraRef) {
      try {
        const photo = await cameraRef.takePictureAsync();
        await MediaLibrary.saveToLibraryAsync(photo.uri); // Save the picture locally
        setCapturedImage(photo.uri); // Store the image URI to display it

        // Simulate "AI Processing" by setting isProcessing to true
        setIsProcessing(true);
        setIsTimeout(false);

        const timeoutId = setTimeout(() => {
          setIsTimeout(true);
          setIsProcessing(false); // Stop processing after 5 seconds timeout
        }, 5000); // Timeout after 5 seconds

        setTimeout(() => {
          // Simulate detection of soil or plant based on the captured image after processing
          const detectedObject = detectGardenObject(photo.uri); // Simulate detection
          setDetectedObject(detectedObject);
          suggestTaskBasedOnDetection(detectedObject); // Suggest a task based on detection
          clearTimeout(timeoutId); // Clear the timeout once we get a result
        }, 3000); // Simulate a 3-second delay for AI processing

      } catch (error) {
        console.error('Error capturing image or creating task:', error);
        alert('An error occurred. Please try again.');
      }
    }
  };

  // Simulate detection of garden objects (plants, soil)
  const detectGardenObject = (imageUri) => {
    const validGardenObjects = ['soil', 'plant']; // Valid objects related to garden
    const objects = ['soil', 'plant', 'car', 'dog', 'nothing']; // Simulate detection of other objects
    const randomIndex = Math.floor(Math.random() * objects.length);
    const detected = objects[randomIndex];

    if (!validGardenObjects.includes(detected)) {
      Alert.alert(
        'Invalid Image', 
        'This does not appear to be a garden-related image. Please try again.', 
        [{ text: 'OK', onPress: clearSuggestions }] // Reset state and allow the user to retake the picture
      );
      return 'invalid'; // Return invalid if not garden related
    }

    return detected; // Return soil, plant, or invalid
  };

  // Suggest task based on detected object after "AI processing"
  const suggestTaskBasedOnDetection = (detectedObject) => {
    if (detectedObject === 'invalid') {
      setTaskSuggestion(null); // Reset task suggestion if it's invalid
      return;
    }

    let taskTitle, taskDescription, info;

    if (detectedObject === 'soil') {
      taskTitle = 'Water the soil';
      taskDescription = 'The soil needs improvement. Water it!';
      info = 'This soil is perfect for growing vegetables and other plants that require well-drained, rich soil.';
    } else if (detectedObject === 'plant') {
      taskTitle = 'Prune the plant';
      taskDescription = 'Pruning is required for better growth.';
      info = 'This plant is healthy but requires occasional pruning to improve growth.';
    }

    if (taskTitle && taskDescription) {
      setTaskSuggestion({ taskTitle, taskDescription });
    } else {
      setTaskSuggestion(null);
    }

    setAdditionalInfo(info); // Set additional information based on detection
    setIsProcessing(false); // Stop processing
  };

  // Confirm the task creation by the user
  const confirmTaskCreation = async () => {
    if (taskSuggestion) {
      const dueDate = new Date(); // Current date
      try {
        const response = await addTask(taskSuggestion.taskTitle, taskSuggestion.taskDescription, dueDate);
        if (response) {
          Alert.alert('Task Created', `Task created: ${taskSuggestion.taskTitle}`);
          clearSuggestions(); // Clear previous suggestions and image after task creation
        } else {
          alert('Task creation failed. Please check the API.');
        }
      } catch (error) {
        console.error('Error creating task:', error);
      }
    }
  };

  // Clear task suggestions and captured image
  const clearSuggestions = () => {
    setCapturedImage(null);
    setTaskSuggestion(null);
    setDetectedObject(null);
    setAdditionalInfo(null);
    setIsTimeout(false);
    setIsProcessing(false); // Reset the processing state
  };

  if (hasPermission === null) {
    return <View style={styles.container}><Text>Requesting permission...</Text></View>;
  }
  if (hasPermission === false) {
    return <View style={styles.container}><Text>No access to camera</Text></View>;
  }

  return (
    <View style={styles.container}>
      <Camera style={styles.camera} type={type} ref={ref => setCameraRef(ref)} />
      <Button
        title="Flip Camera"
        onPress={() => {
          setType(type === CameraType.back ? CameraType.front : CameraType.back);
        }}
      />

      {/* Capture Button */}
      <TouchableOpacity style={styles.captureButton} onPress={handleCapture}>
        <Text style={styles.captureText}>Capture</Text>
      </TouchableOpacity>

      {/* Display processing spinner while image is being analyzed */}
      {isProcessing && (
        <View style={styles.processingContainer}>
          <ActivityIndicator size="large" color="tomato" />
          <Text>Processing the captured image...</Text>
        </View>
      )}

      {/* Display captured image */}
      {capturedImage && (
        <Image source={{ uri: capturedImage }} style={styles.capturedImage} />
      )}

      {/* Display task suggestion and additional info after AI processing */}
      {taskSuggestion && !isProcessing && (
        <View style={styles.taskSuggestionContainer}>
          <Text style={styles.taskSuggestionText}>
            {`Detected: ${detectedObject}`}
          </Text>
          <Text style={styles.taskSuggestionText}>
            {`Suggested Task: ${taskSuggestion.taskTitle}`}
          </Text>
          <Text style={styles.taskSuggestionText}>
            {`${taskSuggestion.taskDescription}`}
          </Text>

          {/* Additional Information about soil/plant */}
          <Text style={styles.additionalInfo}>
            {additionalInfo}
          </Text>

          {/* Confirm Task Creation */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.confirmButton} onPress={confirmTaskCreation}>
              <Text style={styles.confirmText}>Create Task</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={clearSuggestions}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* If no object detected, display option to retake */}
      {!taskSuggestion && !isProcessing && detectedObject === 'invalid' && (
        <View style={styles.noObjectContainer}>
          <Text>No recognizable garden object detected. Please retake the picture.</Text>
          <TouchableOpacity style={styles.retakeButton} onPress={clearSuggestions}>
            <Text style={styles.retakeText}>Retake Picture</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* After timeout, give the user the option to cancel and retake the picture */}
      {isTimeout && !isProcessing && !taskSuggestion && (
        <View style={styles.timeoutContainer}>
          <Text>Processing took too long. Please retake the picture.</Text>
          <TouchableOpacity style={styles.retakeButton} onPress={clearSuggestions}>
            <Text style={styles.retakeText}>Retake Picture</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
  captureButton: {
    position: 'absolute',
    bottom: 30,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'tomato',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureText: {
    color: 'white',
    fontSize: 18,
  },
  processingContainer: {
    position: 'absolute',
    top: '50%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskSuggestionContainer: {
    position: 'absolute',
    bottom: 100,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskSuggestionText: {
    fontSize: 16,
    marginVertical: 5,
  },
  additionalInfo: {
    fontSize: 14,
    color: 'gray',
    marginVertical: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  confirmButton: {
    backgroundColor: 'tomato',
    padding: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  cancelButton: {
    backgroundColor: 'gray',
    padding: 10,
    borderRadius: 5,
  },
  confirmText: {
    color: 'white',
    fontSize: 16,
  },
  cancelText: {
    color: 'white',
    fontSize: 16,
  },
  capturedImage: {
    width: 200,
    height: 200,
    marginVertical: 10,
    borderRadius: 10,
  },
  noObjectContainer: {
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  retakeButton: {
    backgroundColor: 'tomato',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  retakeText: {
    color: 'white',
    fontSize: 16,
  },
  timeoutContainer: {
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ARScreen;
