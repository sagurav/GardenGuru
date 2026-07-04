// styles/SplashScreenStyles.js
import { StyleSheet } from 'react-native';
import CommonStyles from './CommonStyles';

const SplashScreenStyles = StyleSheet.create({
  container: {
    ...CommonStyles.container,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffe6',
  },
  logoContainer: {
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 20, // Adjust the margin as needed
},
logo: {
  width: 200,  // Adjust width
  height: 400, // Adjust height
  resizeMode: 'contain', // Ensure the image is scaled properly
},
  image: {
    width: 200,
    height: 200,
  },
  text: {
    ...CommonStyles.text,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
  },
});

export default SplashScreenStyles;
