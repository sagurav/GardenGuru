// components/navigation/TabBarIcon.js
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function TabBarIcon(props) {
  return (
    <Ionicons
      name={props.name}
      size={props.size || 26}
      style={{ marginBottom: -3 }}
      color={props.color || "black"}
    />
  );
}
