// SplashScreen.js
import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import styles from '../styles/SplashScreenStyles';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('Login');
    }, 3000); // 3 seconds delay
  }, [navigation]);

  return (
    <View style={styles.container}>
<Image source={require('../assets/GardenGuruPNG.png')} style={styles.logo} />
 
    </View>
  );
}
