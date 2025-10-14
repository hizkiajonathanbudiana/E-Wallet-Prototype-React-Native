import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

const PIN_LENGTH = 6;

export default function PinInputModal({ visible, onClose, onPinComplete }) {
  const [pin, setPin] = useState('');

  useEffect(() => {
    if (visible) {
      setPin('');
    }
  }, [visible]);

  useEffect(() => {
    if (pin.length === PIN_LENGTH) {
      onPinComplete(pin);
    }
  }, [pin]);

  const handleKeyPress = (digit) => {
    if (pin.length < PIN_LENGTH) {
      setPin(pin + digit);
    }
  };

  const handleBackspace = () => {
    setPin(pin.slice(0, -1));
  };
  
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.header}>
            <Text style={styles.title}>Enter your code</Text>
            <Text style={styles.subtitle}>Confirm that it's you.</Text>
          </View>
          <View style={styles.pinIndicatorContainer}>
            {Array.from({ length: PIN_LENGTH }).map((_, index) => (
              <View key={index} style={[styles.pinDot, index < pin.length && styles.pinDotFilled ]} />
            ))}
          </View>
          <View style={styles.keypadContainer}>
            {[ '1', '2', '3', '4', '5', '6', '7', '8', '9' ].map((key) => (
                <TouchableOpacity key={key} style={styles.keypadButtonWrapper} onPress={() => handleKeyPress(key)}>
                    <View style={styles.keypadButton}><Text style={styles.keypadButtonText}>{key}</Text></View>
                </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.keypadButtonWrapper} onPress={onClose}>
                <Ionicons name="close-outline" size={36} color={Colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.keypadButtonWrapper} onPress={() => handleKeyPress('0')}>
                <View style={styles.keypadButton}><Text style={styles.keypadButtonText}>0</Text></View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.keypadButtonWrapper} onPress={handleBackspace}>
                <Ionicons name="backspace-outline" size={32} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    modalContainer: { backgroundColor: Colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20 },
    header: { alignItems: 'center', marginBottom: 24 },
    title: { fontFamily: 'Inter_600SemiBold', fontSize: 24, color: Colors.primary },
    subtitle: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_secondary, marginTop: 4 },
    pinIndicatorContainer: { flexDirection: 'row', justifyContent: 'center' },
    pinDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.card_bg, borderWidth: 1, borderColor: '#EEE', marginHorizontal: 12 },
    pinDotFilled: { backgroundColor: Colors.primary },
    keypadContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: 20, paddingTop: 20 },
    keypadButtonWrapper: { width: '33.33%', height: 80, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
    keypadButton: { width: 70, height: 70, borderRadius: 35, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
    keypadButtonText: { fontFamily: 'Inter_400Regular', fontSize: 32, color: Colors.text_on_dark },
});