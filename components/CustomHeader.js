import React, { useState, useContext } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, Modal, Button } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AccessibilityContext from '../context/AccessibilityContext';
import styles from '../styles/CustomHeaderStyles';

const CustomHeader = ({ title }) => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const { fontSize } = useContext(AccessibilityContext);

  const handleLogout = () => {
    setModalVisible(false);
    navigation.navigate('Login');
  };

  const fontSizeStyles = {
    small: styles.smallFont,
    medium: styles.mediumFont,
    large: styles.largeFont,
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={[styles.headerText, fontSizeStyles[fontSize]]}>{title}</Text>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Ionicons name="person-circle-outline" size={30} color="#333" />
        </TouchableOpacity>
      </View>
      <Modal
        transparent={true}
        animationType="slide"
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={[styles.modalTitle, fontSizeStyles[fontSize]]}>Logout</Text>
            <Button title="Logout" onPress={handleLogout} />
            <Button title="Cancel" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default CustomHeader;
