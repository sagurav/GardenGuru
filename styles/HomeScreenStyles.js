import { StyleSheet, Platform, StatusBar } from 'react-native';
import CommonStyles from './CommonStyles';

const HomeScreenStyles = StyleSheet.create({
  container: {
    ...CommonStyles.container,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 20,
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '55%', // Set the height to 55% of the home page
  },
  image: {
    width: '100%', // Make sure the image covers the full width
    height: '100%', // Make sure the image covers the full height
    resizeMode: 'cover', // Cover the entire container
  },
  welcomeContainer: {
    alignItems: 'center',
    marginVertical: 20, // Adjusted margin to space out elements nicely
  },
  welcomeText: {
    fontSize: 28, // Made the font size larger for more emphasis
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  manageText: {
    fontSize: 18, // Slightly larger font size for better readability
    color: '#666',
    marginTop: 10,
    textAlign: 'center',
  },
  textContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  subtitle: {
    ...CommonStyles.subtitle,
    marginBottom: 20,
  },
  taskItemContainer: {
    marginBottom: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  taskItem: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    padding: 15,
    backgroundColor: '#000099',
    borderRadius: 10,
    marginVertical: 5, // Added margin to separate the tasks
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  taskDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    marginTop: 5, // Added margin to separate from title
  },
  taskDueDate: {
    fontSize: 14,
    color: '#FFFFFF',
    marginTop: 5, // Added margin to separate from description
  },
  noTasks: {
    textAlign: 'center',
    marginTop: 20,
    color: '#666',
    fontSize: 16,
    fontWeight: 'bold',
  },
  smallFont: {
    fontSize: 12,
  },
  mediumFont: {
    fontSize: 16,
  },
  largeFont: {
    fontSize: 20,
  },
});

export default HomeScreenStyles;
