import { StyleSheet } from 'react-native';
import CommonStyles from './CommonStyles';

const SignupScreenStyles = StyleSheet.create({
  container: {
    ...CommonStyles.container,
    justifyContent: 'center',
  },
logoContainer: {
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 20, // Adjust the margin as needed
},
logo: {
  width: 150,  // Adjust width
  height: 150, // Adjust height
  resizeMode: 'contain', // Ensure the image is scaled properly
},

  title: {
    fontSize: 50, // Larger font size for the title
    fontWeight: 'bold', // Bold font
    textAlign: 'center',
    color: '#000099', // Color similar to Facebook
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 32, // Larger font size for the subtitle
    fontWeight: 'bold', // Bold font
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    ...CommonStyles.input,
  },
  button: {
    ...CommonStyles.button,
    marginTop: 10,
  },
  buttonText: {
    ...CommonStyles.buttonText,
  },
  error: {
    ...CommonStyles.error,
  },
  signupText: {
    color: 'blue',
    marginTop: 12,
    textAlign: 'center',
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

export default SignupScreenStyles;
