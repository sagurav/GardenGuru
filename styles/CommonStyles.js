// CommonStyles.js
import { StyleSheet } from 'react-native';
import AccessibilityContext from '../context/AccessibilityContext';

const CommonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ({backgroundColor}) => backgroundColor, // Dynamic background color
    padding: 16,
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    height: 40,
    borderColor: '#ced4da',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 4,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    marginBottom: 12,
  },
});

export default CommonStyles;
