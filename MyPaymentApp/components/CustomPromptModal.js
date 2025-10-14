// FILE: components/CustomPromptModal.js
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, TextInput } from 'react-native';
import { BlurView } from 'expo-blur';
import { Colors } from '../constants/Colors';

export default function CustomPromptModal({ visible, title, message, initialValue = '', onSubmit, onClose }) {
  const [inputValue, setInputValue] = useState(initialValue);
  useEffect(() => { if (visible) { setInputValue(initialValue); } }, [visible, initialValue]);

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <BlurView intensity={20} tint="dark" style={styles.blurContainer}>
        <View style={styles.promptBox}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <TextInput
            style={styles.input}
            value={inputValue}
            onChangeText={setInputValue}
            placeholder="Enter nickname..."
            placeholderTextColor={Colors.text_secondary}
          />
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={() => onSubmit(inputValue)}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </BlurView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  blurContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  promptBox: { width: '85%', backgroundColor: 'white', borderRadius: 20, padding: 24, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 22, color: Colors.text_primary, marginBottom: 8, textAlign: 'center' },
  message: { fontFamily: 'Inter_400Regular', fontSize: 18, color: Colors.text_secondary, textAlign: 'center', lineHeight: 26, marginBottom: 20 },
  input: { width: '100%', borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#F9FAFB', borderRadius: 12, padding: 14, fontSize: 18, fontFamily: 'Inter_500Medium', marginBottom: 24 },
  buttonContainer: { flexDirection: 'row', width: '100%' },
  button: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginHorizontal: 5 },
  cancelButton: { backgroundColor: '#F3F4F6' },
  cancelButtonText: { color: Colors.text_primary, fontFamily: 'Inter_600SemiBold', fontSize: 16 },
  saveButton: { backgroundColor: Colors.primary },
  saveButtonText: { color: 'white', fontFamily: 'Inter_600SemiBold', fontSize: 16 },
});