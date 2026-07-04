import { StyleSheet, Dimensions } from 'react-native';
import CommonStyles from './CommonStyles';

const screenHeight = Dimensions.get('window').height;

const TaskScreenStyles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    padding: 16,
  },
  innerContainer: {
    flex: 1,
  },
  container: {
    ...CommonStyles.container,
  },
  headerImage: {
    width: '100%',
    height: screenHeight * 0.145, // 14.5% of the screen height
    resizeMode: 'cover',
    marginBottom: 10,
  },
  addTaskText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  input: {
    ...CommonStyles.input,
    borderWidth: 1,
    borderColor: '#007bff',
    marginBottom: 12,
  },
  dateScrollContainer: {
    marginVertical: 10,
  },
  dateButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
    width: 80, // Fixed width
    height: 80, // Fixed height
    justifyContent: 'center', // Center text vertically
  },
  selectedDateButton: {
    backgroundColor: '#0056b3',
  },
  dateButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  dateLabel: {
    color: '#fff',
    fontSize: 16, // Adjusted font size for label
    fontWeight: 'bold',
  },
  dateNumber: {
    color: '#fff',
    fontSize: 14, // Adjusted font size for number
  },
  horizontalButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 4,
    alignItems: 'center',
    marginBottom: 8, // Reduced margin bottom to reduce space
  },
  button: {
    ...CommonStyles.button,
    marginTop: 5, // Reduced margin top to reduce space
  },
  buttonText: {
    ...CommonStyles.buttonText,
  },
  flatListContainer: {
    flexGrow: 1,
    marginTop: 0, // Ensure no top margin
    paddingTop: 0, // Ensure no top padding
  },
  taskItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#000099',
    marginBottom: 8,
    borderRadius: 10, // More curvy corners
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 5, // Vertical line indicating priority
  },
  taskInfo: {
    flex: 3,
  },
  taskActions: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  taskDescription: {
    fontSize: 14,
    color: '#fff',
  },
  taskDueDate: {
    fontSize: 14,
    color: '#fff',
  },
  priorityLabel: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  editButton: {
    backgroundColor: '#28a745',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 4,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 14,
  },
  deleteButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 4,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 14,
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
  noTasksContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  noTasksText: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TaskScreenStyles;
