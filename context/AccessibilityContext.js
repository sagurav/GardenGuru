import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AccessibilityContext = createContext();

export const AccessibilityProvider = ({ children }) => {
  const [fontSize, setFontSize] = useState('medium'); // Default font size
  const [backgroundColor, setBackgroundColor] = useState('#f8f9fa'); // Default background color
  const [textContrast, setTextContrast] = useState('normal'); // Default text contrast

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedFontSize = await AsyncStorage.getItem('fontSize');
        const savedBackgroundColor = await AsyncStorage.getItem('backgroundColor');
        const savedTextContrast = await AsyncStorage.getItem('textContrast');
        if (savedFontSize) setFontSize(savedFontSize);
        if (savedBackgroundColor) setBackgroundColor(savedBackgroundColor);
        if (savedTextContrast) setTextContrast(savedTextContrast);
      } catch (error) {
        console.error('Failed to load accessibility settings.', error);
      }
    };

    loadSettings();
  }, []);

  const saveFontSize = async (size) => {
    try {
      await AsyncStorage.setItem('fontSize', size);
      setFontSize(size);
    } catch (error) {
      console.error('Failed to save font size.', error);
    }
  };

  const saveBackgroundColor = async (color) => {
    try {
      await AsyncStorage.setItem('backgroundColor', color);
      setBackgroundColor(color);
    } catch (error) {
      console.error('Failed to save background color.', error);
    }
  };

  const saveTextContrast = async (contrast) => {
    try {
      await AsyncStorage.setItem('textContrast', contrast);
      setTextContrast(contrast);
    } catch (error) {
      console.error('Failed to save text contrast.', error);
    }
  };

  return (
    <AccessibilityContext.Provider value={{ fontSize, saveFontSize, backgroundColor, saveBackgroundColor, textContrast, saveTextContrast }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export default AccessibilityContext;
