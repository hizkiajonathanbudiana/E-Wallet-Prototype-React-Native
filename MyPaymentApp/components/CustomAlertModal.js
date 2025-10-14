// FILE: components/CustomAlertModal.js
import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { Colors } from '../constants/Colors';

export default function CustomAlertModal({ visible, title, message, buttons, onClose }) {
  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <BlurView intensity={20} tint="dark" style={styles.blurContainer}>
        <View style={styles.alertBox}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.buttonContainer}>
            {buttons.map((btn, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.button, btn.style === 'destructive' ? styles.destructiveButton : styles.defaultButton]}
                onPress={btn.onPress}
              >
                <Text style={[styles.buttonText, btn.style === 'destructive' ? styles.destructiveButtonText : styles.defaultButtonText]}>
                  {btn.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </BlurView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  blurContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  alertBox: { width: '85%', backgroundColor: 'white', borderRadius: 20, padding: 24, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 22, color: Colors.text_primary, marginBottom: 8, textAlign: 'center' },
  message: { fontFamily: 'Inter_400Regular', fontSize: 18, color: Colors.text_secondary, textAlign: 'center', lineHeight: 26, marginBottom: 24 },
  buttonContainer: { flexDirection: 'row', width: '100%' },
  button: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginHorizontal: 5 },
  defaultButton: { backgroundColor: '#F3F4F6' },
  defaultButtonText: { color: Colors.text_primary, fontFamily: 'Inter_600SemiBold', fontSize: 16 },
  destructiveButton: { backgroundColor: Colors.red },
  destructiveButtonText: { color: 'white', fontFamily: 'Inter_600SemiBold', fontSize: 16 },
});