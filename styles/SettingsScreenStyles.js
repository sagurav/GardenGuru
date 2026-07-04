import { StyleSheet } from 'react-native';
import CommonStyles from './CommonStyles';

const SettingsScreenStyles = StyleSheet.create({
  container: {
    ...CommonStyles.container,
  },
  section: {
    marginVertical: 20,
    width: '100%',
  },
  title: {
    ...CommonStyles.title,
    marginBottom: 10,
  },
  blueText: {
    color: '#000099',
  },
  optionsContainer: {
    marginTop: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
  },
  colorButton: {
    width: '100%',
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 5,
  },
  colorButtonText: {
    color: '#000',
    fontSize: 16,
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

export default SettingsScreenStyles;
