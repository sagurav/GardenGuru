// AboutScreenStyles.js
import { StyleSheet } from 'react-native';
import CommonStyles from './CommonStyles';

const AboutScreenStyles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    padding: 16,
  },
  innerContainer: {
    flex: 1,
  },
  container: { // Ensure this is applied to the main View in AboutScreen.js
    ...CommonStyles.container,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    ...CommonStyles.title,
    marginLeft: 10, // Adjust this value to space the text from the icon
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10, // Adjust this value to space the text from the icon
  },
  description: {
    ...CommonStyles.text,
    marginBottom: 20,
  },
  text: {
    ...CommonStyles.text,
    marginBottom: 10,
  },
  boldText: {
    fontWeight: 'bold',
  },
  licenseText: {
    ...CommonStyles.text,
  },
  licenseContainer: {
    marginBottom: 8,
  },
  licenseName: {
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

export default AboutScreenStyles;
