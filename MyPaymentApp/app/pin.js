// import React, { useState, useEffect } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router, useLocalSearchParams } from 'expo-router';
// import { useUserStore } from '../store/useUserStore';
// import useAudioFeedback from '../hooks/useAudioFeedback';
// import { useAuth } from '../context/AuthContext';
// import * as LocalAuthentication from 'expo-local-authentication';

// const PIN_LENGTH = 6;

// export default function PinScreen() {
//     const [pin, setPin] = useState('');
//     const params = useLocalSearchParams();
//     const { login } = useAuth();
//     const { addTransaction } = useUserStore();
//     const { playClickSound, playErrorSound, playSuccessSound } = useAudioFeedback();

//     const executeAction = () => {
//         playSuccessSound();
//         if (params.action === 'login') {
//             login(params.userId);
//         } else if (params.action === 'transfer') {
//             const transactionId = `txn_${Date.now()}`;
//             const isMerchantPayment = params.isMerchant === 'true';

//             const newTransaction = {
//                 id: transactionId,
//                 type: 'sent',
//                 contactId: params.contactId,
//                 amount: parseFloat(params.amount),
//                 note: params.note || (isMerchantPayment ? 'Store Payment' : 'Verified Transfer'),
//                 // HANYA SET KATEGORI JIKA BUKAN MERCHANT
//                 ...(!isMerchantPayment && { category: 'Transfer' })
//             };

//             addTransaction(newTransaction);
            
//             router.replace({ 
//                 pathname: '/(transaction)/receipt', 
//                 params: { 
//                     transactionId, 
//                     // KIRIM FLAG UNTUK MENAMPILKAN TOMBOL KATEGORI
//                     showCategorize: isMerchantPayment ? 'true' : 'false'
//                 }
//             });
//         } else if (params.action === 'top-up') {
//             // ... logika top-up tidak berubah
//             const transactionId = `txn_${Date.now()}`;
//             const newTransaction = {
//                 id: transactionId, type: 'top-up', contactId: 'system_topup',
//                 amount: parseFloat(params.amount), note: params.note || 'Top up from card', category: 'Top Up'
//             };
//             addTransaction(newTransaction);
//             router.replace({ pathname: '/top-up-receipt', params: { amount: params.amount, transactionId }});
//         }
//     };
    
//     // ... (sisa fungsi handleBiometric, useEffect, handlePinComplete, dll tidak berubah)
//     const handleBiometricAuth = async () => { /* ... */ };
//     useEffect(() => { handleBiometricAuth(); }, []);
//     useEffect(() => { if (pin.length === PIN_LENGTH) { handlePinComplete(pin); } }, [pin]);
//     const handlePinComplete = (enteredPin) => { if (enteredPin === '123456') { executeAction(); } else { playErrorSound(); Alert.alert('PIN Incorrect', 'Please try again.'); setPin(''); } };
//     const handleKeyPress = (digit) => { playClickSound(); if (pin.length < PIN_LENGTH) setPin(pin + digit); };
//     const handleBackspace = () => { playClickSound(); setPin(pin.slice(0, -1)); };

//     return (
//         <SafeAreaView style={styles.container}>
//             {/* ... (JSX tidak berubah) ... */}
//             <View style={styles.header}>
//                 <Text style={styles.title}>Enter your PIN</Text>
//                 <View style={styles.pinIndicatorContainer}>
//                     {Array.from({ length: PIN_LENGTH }).map((_, index) => (
//                         <View key={index} style={[styles.pinDot, index < pin.length && styles.pinDotFilled]} />
//                     ))}
//                 </View>
//             </View>
//             <View style={styles.keypadContainer}>
//                 {[ '1', '2', '3', '4', '5', '6', '7', '8', '9' ].map((key) => (
//                     <TouchableOpacity key={key} style={styles.keypadButtonWrapper} onPress={() => handleKeyPress(key)}>
//                         <View style={styles.keypadButton}><Text style={styles.keypadButtonText}>{key}</Text></View>
//                     </TouchableOpacity>
//                 ))}
//                 <TouchableOpacity style={styles.keypadButtonWrapper} onPress={handleBiometricAuth}>
//                     <Ionicons name="finger-print-outline" size={36} color={Colors.primary} />
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.keypadButtonWrapper} onPress={() => handleKeyPress('0')}>
//                     <View style={styles.keypadButton}><Text style={styles.keypadButtonText}>0</Text></View>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.keypadButtonWrapper} onPress={handleBackspace}>
//                     <Ionicons name="backspace-outline" size={32} color={Colors.primary} />
//                 </TouchableOpacity>
//             </View>
//             <TouchableOpacity onPress={() => { playClickSound(); Alert.alert("Forgot PIN", "Please contact support to reset your PIN."); }}>
//                 <Text style={styles.forgotText}>Forgot your PIN?</Text>
//             </TouchableOpacity>
//         </SafeAreaView>
//     );
// }

// // ... (Styles tidak berubah, salin dari kode Anda yang sudah ada)
// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: Colors.background, justifyContent: 'center' },
//     header: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 40 },
//     title: { fontFamily: 'Inter_600SemiBold', fontSize: 24, color: Colors.primary, marginBottom: 24 },
//     pinIndicatorContainer: { flexDirection: 'row' },
//     pinDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.card_bg, borderWidth: 1, borderColor: '#EEE', marginHorizontal: 12 },
//     pinDotFilled: { backgroundColor: Colors.primary },
//     keypadContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: 20, paddingBottom: 20 },
//     keypadButtonWrapper: { width: '33.33%', height: 90, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
//     keypadButton: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
//     keypadButtonText: { fontFamily: 'Inter_400Regular', fontSize: 32, color: Colors.text_on_dark },
//     forgotText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.primary, textAlign: 'center', paddingBottom: 40 },
// });

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useUserStore } from '../store/useUserStore';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { useAuth } from '../context/AuthContext';
import * as LocalAuthentication from 'expo-local-authentication';

const PIN_LENGTH = 6;

export default function PinScreen() {
  const [pin, setPin] = useState('');
  const params = useLocalSearchParams();
  const { login } = useAuth();
  const { addTransaction } = useUserStore();
  const { playClickSound, playErrorSound, playSuccessSound } = useAudioFeedback();

  const executeAction = () => {
    playSuccessSound();
    if (params.action === 'login') {
      login(params.userId);
    } else if (params.action === 'transfer') {
      const transactionId = `txn_${Date.now()}`;
      const isMerchantPayment = params.isMerchant === 'true';

      const newTransaction = {
        id: transactionId,
        type: 'sent',
        contactId: params.contactId,
        amount: parseFloat(params.amount),
        note: params.note || (isMerchantPayment ? 'Store Payment' : 'Verified Transfer'),
      };

      addTransaction(newTransaction);
     
      router.replace({
        pathname: '/(transaction)/categorize',
        params: { transactionId }
      });
    } else if (params.action === 'top-up') {
      const transactionId = `txn_${Date.now()}`;
      const newTransaction = {
        id: transactionId, type: 'top-up', contactId: 'system_topup',
        amount: parseFloat(params.amount), note: params.note || 'Top up from card', category: 'Top Up'
      };
      addTransaction(newTransaction);
      router.replace({ pathname: '/top-up-receipt', params: { amount: params.amount, transactionId }});
    }
  };
 
  const handleBiometricAuth = async () => {
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        if (!isEnrolled) {
            return Alert.alert("Biometric not set up", "Please set up Face ID or Fingerprint on your device first.");
        }
        const result = await LocalAuthentication.authenticateAsync({
            promptMessage: "Confirm your identity",
            disableDeviceFallback: true,
        });

        if (result.success) {
            executeAction();
        }
    };
  useEffect(() => { handleBiometricAuth(); }, []);
  useEffect(() => { if (pin.length === PIN_LENGTH) { handlePinComplete(pin); } }, [pin]);
  const handlePinComplete = (enteredPin) => { if (enteredPin === '123456') { executeAction(); } else { playErrorSound(); Alert.alert('PIN Incorrect', 'Please try again.'); setPin(''); } };
  const handleKeyPress = (digit) => { playClickSound(); if (pin.length < PIN_LENGTH) setPin(pin + digit); };
  const handleBackspace = () => { playClickSound(); setPin(pin.slice(0, -1)); };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Enter your PIN</Text>
        <View style={styles.pinIndicatorContainer}>
          {Array.from({ length: PIN_LENGTH }).map((_, index) => (
            <View key={index} style={[styles.pinDot, index < pin.length && styles.pinDotFilled]} />
          ))}
        </View>
      </View>
      <View style={styles.keypadContainer}>
        {[ '1', '2', '3', '4', '5', '6', '7', '8', '9' ].map((key) => (
          <TouchableOpacity key={key} style={styles.keypadButtonWrapper} onPress={() => handleKeyPress(key)}>
            <View style={styles.keypadButton}><Text style={styles.keypadButtonText}>{key}</Text></View>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={styles.keypadButtonWrapper} onPress={handleBiometricAuth}>
          <Ionicons name="finger-print-outline" size={36} color={Colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.keypadButtonWrapper} onPress={() => handleKeyPress('0')}>
          <View style={styles.keypadButton}><Text style={styles.keypadButtonText}>0</Text></View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.keypadButtonWrapper} onPress={handleBackspace}>
          <Ionicons name="backspace-outline" size={32} color={Colors.primary} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={() => { playClickSound(); Alert.alert("Forgot PIN", "Please contact support to reset your PIN."); }}>
        <Text style={styles.forgotText}>Forgot your PIN?</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, justifyContent: 'center' },
  header: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 40 },
  title: { fontFamily: 'Inter_600SemiBold', fontSize: 24, color: Colors.primary, marginBottom: 24 },
  pinIndicatorContainer: { flexDirection: 'row' },
  pinDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.card_bg, borderWidth: 1, borderColor: '#EEE', marginHorizontal: 12 },
  pinDotFilled: { backgroundColor: Colors.primary },
  keypadContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: 20, paddingBottom: 20 },
  keypadButtonWrapper: { width: '33.33%', height: 90, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  keypadButton: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  keypadButtonText: { fontFamily: 'Inter_400Regular', fontSize: 32, color: Colors.text_on_dark },
  forgotText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.primary, textAlign: 'center', paddingBottom: 40 },
});