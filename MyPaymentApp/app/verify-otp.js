// import React, { useState, useEffect } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router, useLocalSearchParams } from 'expo-router';
// import { useUserStore } from '../store/useUserStore';
// import useAudioFeedback from '../hooks/useAudioFeedback';

// const OTP_LENGTH = 6;

// export default function VerifyOtpScreen() {
//     const { addCard, addTransaction } = useUserStore();
//     const { playClickSound, playSuccessSound } = useAudioFeedback();
//     const params = useLocalSearchParams();
//     const [otp, setOtp] = useState('');

//     const isTopUpAction = params.action === 'top-up';

//     useEffect(() => {
//         if (otp.length === OTP_LENGTH) {
//             const timer = setTimeout(() => handleVerify(), 300);
//             return () => clearTimeout(timer);
//         }
//     }, [otp]);

//     const handleKeyPress = (digit) => {
//         playClickSound();
//         if (otp.length < OTP_LENGTH) {
//             setOtp(otp + digit);
//         }
//     };
    
//     const handleBackspace = () => {
//         playClickSound();
//         setOtp(otp.slice(0, -1));
//     };

//     const handleVerify = () => {
//         playSuccessSound();

//         if (isTopUpAction) {
//             const newTransaction = {
//                 type: 'top-up',
//                 contactId: 'system_topup',
//                 amount: parseFloat(params.amount),
//                 note: params.note,
//                 category: 'Top Up'
//             };
//             addTransaction(newTransaction);
//             router.replace({ pathname: '/top-up-receipt', params: { amount: params.amount } });

//         } else {
//             const newCard = {
//                 id: `card_${Date.now()}`,
//                 number: `**** ${params.cardNumber.slice(-4)}`,
//             };
//             addCard(newCard);
//             Alert.alert("Card Added", "Your new card has been successfully verified and added.", [
//                 { text: "OK", onPress: () => {
//                     // Kembali dua kali untuk menutup modal OTP dan modal Add Card
//                     router.back();
//                     setTimeout(() => router.back(), 50); // Jeda kecil untuk memastikan transisi mulus
//                 }}
//             ]);
//         }
//     };

//     return (
//         <SafeAreaView style={styles.container}>
//             <View style={styles.header}>
//                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//                     <Ionicons name="chevron-back" size={40} color={Colors.primary} />
//                     <Text style={styles.backButtonText}>Back</Text>
//                 </TouchableOpacity>
//             </View>
            
//             <View style={styles.content}>
//                 <Ionicons name="shield-checkmark-outline" size={80} color={Colors.primary} style={{marginBottom: 20}} />
//                 <Text style={styles.title}>{isTopUpAction ? 'Verify Payment' : 'Verify Card'}</Text>
//                 <Text style={styles.subtitle}>A 6-digit code has been sent via SMS for verification.</Text>

//                 <View style={styles.otpIndicatorContainer}>
//                     {Array.from({ length: OTP_LENGTH }).map((_, index) => (
//                         <View key={index} style={[styles.otpDot, index < otp.length && styles.otpDotFilled]} />
//                     ))}
//                 </View>
//             </View>

//             <View style={styles.footer}>
//                 <View style={styles.keypadContainer}>
//                     {[ '1', '2', '3', '4', '5', '6', '7', '8', '9' ].map((key) => (
//                         <TouchableOpacity key={key} style={styles.keypadButtonWrapper} onPress={() => handleKeyPress(key)}>
//                             <View style={styles.keypadButton}><Text style={styles.keypadButtonText}>{key}</Text></View>
//                         </TouchableOpacity>
//                     ))}
//                     <View style={styles.keypadButtonWrapper} />
//                     <TouchableOpacity style={styles.keypadButtonWrapper} onPress={() => handleKeyPress('0')}>
//                         <View style={styles.keypadButton}><Text style={styles.keypadButtonText}>0</Text></View>
//                     </TouchableOpacity>
//                     <TouchableOpacity style={styles.keypadButtonWrapper} onPress={handleBackspace}>
//                         <Ionicons name="backspace-outline" size={36} color={Colors.primary} />
//                     </TouchableOpacity>
//                 </View>
//             </View>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: Colors.background },
//   header: { paddingHorizontal: 10, paddingVertical: 12, alignSelf: 'flex-start' },
//   backButton: { flexDirection: 'row', alignItems: 'center' },
//   backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
//   content: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center', paddingBottom: 0 },
//   title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 8, textAlign: 'center' },
//   subtitle: { fontFamily: 'Inter_500Medium', fontSize: 18, color: Colors.text_secondary, textAlign: 'center', marginBottom: 40, lineHeight: 28 },
//   otpIndicatorContainer: { flexDirection: 'row', justifyContent: 'center', height: 40 },
//   otpDot: { width: 16, height: 16, borderRadius: 8, backgroundColor: '#E5E7EB', marginHorizontal: 10 },
//   otpDotFilled: { backgroundColor: Colors.primary },
//   footer: { 
//     paddingHorizontal: 20, 
//     paddingTop: 10, 
//     paddingBottom: Platform.OS === 'ios' ? 0 : 20
//   },
//   keypadContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
//   keypadButtonWrapper: { width: '33.33%', height: 90, justifyContent: 'center', alignItems: 'center' },
//   keypadButton: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary },
//   keypadButtonText: { fontFamily: 'Inter_400Regular', fontSize: 36, color: Colors.text_on_dark },
// });

// FILE: app/verify-otp.js
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useUserStore } from '../store/useUserStore';
import useAudioFeedback from '../hooks/useAudioFeedback';

const OTP_LENGTH = 6;

export default function VerifyOtpScreen() {
    const { addCard, addTransaction } = useUserStore();
    const { playClickSound, playSuccessSound } = useAudioFeedback();
    const params = useLocalSearchParams();
    const [otp, setOtp] = useState('');

    const isTopUpAction = params.action === 'top-up';

    useEffect(() => {
        if (otp.length === OTP_LENGTH) {
            const timer = setTimeout(() => handleVerify(), 300);
            return () => clearTimeout(timer);
        }
    }, [otp]);

    const handleKeyPress = (digit) => {
        playClickSound();
        if (otp.length < OTP_LENGTH) {
            setOtp(otp + digit);
        }
    };
    
    const handleBackspace = () => {
        playClickSound();
        setOtp(otp.slice(0, -1));
    };

    const handleVerify = () => {
        playSuccessSound();

        if (isTopUpAction) {
            const newTransaction = {
                type: 'top-up',
                contactId: 'system_topup',
                amount: parseFloat(params.amount),
                note: params.note,
                category: 'Top Up'
            };
            addTransaction(newTransaction);
            router.replace({ pathname: '/top-up-receipt', params: { amount: params.amount } });

        } else {
            const newCard = {
                id: `card_${Date.now()}`,
                number: `**** ${params.cardNumber.slice(-4)}`,
            };
            addCard(newCard);
            Alert.alert("Card Added", "Your new card has been successfully verified and added.", [
                { text: "OK", onPress: () => {
                    router.back();
                    setTimeout(() => router.back(), 50);
                }}
            ]);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={40} color={Colors.primary} />
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
            </View>
            
            <View style={styles.content}>
                <Ionicons name="shield-checkmark-outline" size={80} color={Colors.primary} style={{marginBottom: 20}} />
                <Text style={styles.title}>{isTopUpAction ? 'Verify Payment' : 'Verify Card'}</Text>
                <Text style={styles.subtitle}>A 6-digit code has been sent via SMS for verification.</Text>

                <View style={styles.otpIndicatorContainer}>
                    {Array.from({ length: OTP_LENGTH }).map((_, index) => (
                        <View key={index} style={[styles.otpDot, index < otp.length && styles.otpDotFilled]} />
                    ))}
                </View>
            </View>

            <View style={styles.footer}>
                <View style={styles.keypadContainer}>
                    {[ '1', '2', '3', '4', '5', '6', '7', '8', '9' ].map((key) => (
                        <TouchableOpacity key={key} style={styles.keypadButtonWrapper} onPress={() => handleKeyPress(key)}>
                            <View style={styles.keypadButton}><Text style={styles.keypadButtonText}>{key}</Text></View>
                        </TouchableOpacity>
                    ))}
                    <View style={styles.keypadButtonWrapper} />
                    <TouchableOpacity style={styles.keypadButtonWrapper} onPress={() => handleKeyPress('0')}>
                        <View style={styles.keypadButton}><Text style={styles.keypadButtonText}>0</Text></View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.keypadButtonWrapper} onPress={handleBackspace}>
                        <Ionicons name="backspace-outline" size={36} color={Colors.primary} />
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 10, paddingVertical: 12, alignSelf: 'flex-start' },
  backButton: { flexDirection: 'row', alignItems: 'center' },
  backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
  content: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center', paddingBottom: 0 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 8, textAlign: 'center' },
  subtitle: { fontFamily: 'Inter_500Medium', fontSize: 18, color: Colors.text_secondary, textAlign: 'center', marginBottom: 40, lineHeight: 28 },
  otpIndicatorContainer: { flexDirection: 'row', justifyContent: 'center', height: 40 },
  otpDot: { width: 16, height: 16, borderRadius: 8, backgroundColor: '#E5E7EB', marginHorizontal: 10 },
  otpDotFilled: { backgroundColor: Colors.primary },
  footer: { 
    paddingHorizontal: 20, 
    paddingTop: 10, 
    paddingBottom: Platform.OS === 'ios' ? 0 : 20
  },
  keypadContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  keypadButtonWrapper: { width: '33.33%', height: 90, justifyContent: 'center', alignItems: 'center' },
  keypadButton: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary },
  keypadButtonText: { fontFamily: 'Inter_400Regular', fontSize: 36, color: Colors.text_on_dark },
});