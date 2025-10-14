// // // FILE: app/settings.js
// // import React from 'react';
// // import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, Keyboard, ActivityIndicator } from 'react-native';
// // import { SafeAreaView } from 'react-native-safe-area-context';
// // import { Colors } from '../constants/Colors';
// // import { Ionicons } from '@expo/vector-icons';
// // import { router } from 'expo-router';
// // import { useUserStore } from '../store/useUserStore';
// // import useAudioFeedback from '../hooks/useAudioFeedback';
// // import { useAuth } from '../context/AuthContext';

// // export default function SettingsScreen() {
// //     const { user } = useAuth();
// //     const { setDailyLimit } = useUserStore();
// //     const { playClickSound } = useAudioFeedback();
  
// //     if (!user) {
// //         return (
// //             <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
// //                 <ActivityIndicator size="large" color={Colors.primary} />
// //             </View>
// //         );
// //     }

// //     const [limit, setLimit] = React.useState(user.dailyLimit.toString());

// //     const handleSave = () => {
// //         playClickSound();
// //         const newLimit = parseFloat(limit);
// //         if (isNaN(newLimit) || newLimit <= 0) {
// //             Alert.alert("Invalid Amount", "Please enter a valid number greater than zero for the limit.");
// //             return;
// //         }
// //         setDailyLimit(newLimit);
// //         Keyboard.dismiss();
// //         Alert.alert("Settings Saved", `Your daily transaction limit has been updated to ${newLimit.toLocaleString()} NTD$.`, [
// //             { text: "OK", onPress: () => router.back() }
// //         ]);
// //     };

// //     return (
// //         <SafeAreaView style={styles.container}>
// //             <View style={styles.header}>
// //                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }}>
// //                     <Ionicons name="chevron-back" size={28} color={Colors.text_primary} />
// //                 </TouchableOpacity>
// //                 <Text style={styles.headerTitle}>Settings</Text>
// //                 <View style={{ width: 28 }} />
// //             </View>
// //             <View style={styles.content}>
// //                 <View style={styles.settingItem}>
// //                     <View style={styles.settingTextContainer}>
// //                         <Ionicons name="shield-checkmark-outline" size={24} color={Colors.text_secondary} />
// //                         <Text style={styles.settingLabel}>Daily Transaction Limit</Text>
// //                     </View>
// //                     <View style={styles.inputContainer}>
// //                         <TextInput
// //                             style={styles.input}
// //                             value={limit}
// //                             onChangeText={setLimit}
// //                             keyboardType="numeric"
// //                             placeholder="Enter amount"
// //                         />
// //                         <Text style={styles.currency}>NTD$</Text>
// //                     </View>
// //                 </View>
// //             </View>
// //             <View style={styles.footer}>
// //                 <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
// //                     <Text style={styles.saveButtonText}>Save Changes</Text>
// //                 </TouchableOpacity>
// //             </View>
// //         </SafeAreaView>
// //     );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: Colors.background },
// //   header: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     justifyContent: 'space-between',
// //     padding: 16,
// //     borderBottomWidth: 1,
// //     borderBottomColor: '#E5E7EB',
// //   },
// //   headerTitle: {
// //     fontFamily: 'Inter_600SemiBold',
// //     fontSize: 18,
// //     color: Colors.text_primary,
// //   },
// //   content: {
// //     flex: 1,
// //     padding: 20,
// //   },
// //   settingItem: {
// //     backgroundColor: Colors.card_bg,
// //     borderRadius: 16,
// //     padding: 20,
// //     borderWidth: 1,
// //     borderColor: '#E5E7EB',
// //   },
// //   settingTextContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     marginBottom: 16,
// //   },
// //   settingLabel: {
// //     fontFamily: 'Inter_600SemiBold',
// //     fontSize: 18,
// //     color: Colors.text_primary,
// //     marginLeft: 12,
// //   },
// //   inputContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: Colors.background,
// //     borderRadius: 12,
// //     borderWidth: 1,
// //     borderColor: '#E5E7EB',
// //     padding: 12,
// //   },
// //   input: {
// //     flex: 1,
// //     fontFamily: 'Inter_500Medium',
// //     fontSize: 24,
// //     color: Colors.text_primary,
// //   },
// //   currency: {
// //     fontFamily: 'Inter_500Medium',
// //     fontSize: 20,
// //     color: Colors.text_secondary,
// //     marginLeft: 8,
// //   },
// //   footer: {
// //       padding: 20,
// //       borderTopWidth: 1,
// //       borderTopColor: '#E5E7EB',
// //   },
// //   saveButton: {
// //       backgroundColor: Colors.primary,
// //       padding: 18,
// //       borderRadius: 16,
// //       alignItems: 'center',
// //   },
// //   saveButtonText: {
// //       fontFamily: 'Inter_600SemiBold',
// //       fontSize: 18,
// //       color: Colors.text_on_dark,
// //   }
// // });

// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, Keyboard, ActivityIndicator } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useUserStore } from '../store/useUserStore';
// import useAudioFeedback from '../hooks/useAudioFeedback';
// import { useAuth } from '../context/AuthContext';

// export default function SettingsScreen() {
//  const { user } = useAuth();
//  const { setDailyLimit } = useUserStore();
//  const { playClickSound } = useAudioFeedback();
 
//  if (!user) {
//  return (
//  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//  <ActivityIndicator size="large" color={Colors.primary} />
//  </View>
//  );
//  }

//  const [limit, setLimit] = React.useState(user.dailyLimit.toString());

//  const handleSave = () => {
//  playClickSound();
//  const newLimit = parseFloat(limit);
//  if (isNaN(newLimit) || newLimit <= 0) {
//  Alert.alert("Invalid Amount", "Please enter a valid number greater than zero for the limit.");
//  return;
//  }
//  setDailyLimit(newLimit);
//  Keyboard.dismiss();
//  Alert.alert("Settings Saved", `Your daily transaction limit has been updated to ${newLimit.toLocaleString()} NTD$.`, [
//  { text: "OK", onPress: () => router.back() }
//  ]);
//  };

//  return (
//  <SafeAreaView style={styles.container} edges={['top']}>
//  <View style={styles.header}>
//  <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//  <Ionicons name="chevron-back" size={40} color={Colors.primary} />
//  <Text style={styles.backButtonText}>Back</Text>
//  </TouchableOpacity>
//  </View>
//  <View style={styles.content}>
//  <Text style={styles.title}>Settings</Text>
//  <View style={styles.settingItem}>
//  <View style={styles.settingTextContainer}>
//  <Ionicons name="shield-checkmark-outline" size={24} color={Colors.text_secondary} />
//  <Text style={styles.settingLabel}>Daily Transaction Limit</Text>
//  </View>
//  <View style={styles.inputContainer}>
//  <TextInput
//  style={styles.input}
//  value={limit}
//  onChangeText={setLimit}
//  keyboardType="numeric"
//  placeholder="Enter amount"
//  />
//  <Text style={styles.currency}>NTD$</Text>
//  </View>
//  </View>
//  </View>
//  <View style={styles.footer}>
//  <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
//  <Text style={styles.saveButtonText}>Save Changes</Text>
//  </TouchableOpacity>
//  </View>
//  </SafeAreaView>
//  );
// }

// const styles = StyleSheet.create({
//  container: { flex: 1, backgroundColor: Colors.background },
//  header: {
//  paddingHorizontal: 10,
//  paddingVertical: 12,
//  alignSelf: 'flex-start',
//  },
//  backButton: {
//  flexDirection: 'row',
//  alignItems: 'center'
//  },
//  backButtonText: {
//  color: Colors.primary,
//  fontSize: 22,
//  fontFamily: 'Inter_500Medium',
//  marginLeft: -5
//  },
//  title: {
//  fontFamily: 'Inter_700Bold',
//  fontSize: 32,
//  color: Colors.primary,
//  textAlign: 'center',
//  marginBottom: 20,
//  },
//  content: {
//  flex: 1,
//  paddingHorizontal: 20,
//  },
//  settingItem: {
//  backgroundColor: Colors.card_bg,
//  borderRadius: 16,
//  padding: 20,
//  borderWidth: 1,
//  borderColor: '#E5E7EB',
//  },
//  settingTextContainer: {
//  flexDirection: 'row',
//  alignItems: 'center',
//  marginBottom: 16,
//  },
//  settingLabel: {
//  fontFamily: 'Inter_600SemiBold',
//  fontSize: 20,
//  color: Colors.text_primary,
//  marginLeft: 12,
//  },
//  inputContainer: {
//  flexDirection: 'row',
//  alignItems: 'center',
//  backgroundColor: Colors.background,
//  borderRadius: 12,
//  borderWidth: 1,
//  borderColor: '#E5E7EB',
//  padding: 12,
//  },
//  input: {
//  flex: 1,
//  fontFamily: 'Inter_500Medium',
//  fontSize: 24,
//  color: Colors.text_primary,
//  },
//  currency: {
//  fontFamily: 'Inter_500Medium',
//  fontSize: 20,
//  color: Colors.text_secondary,
//  marginLeft: 8,
//  },
//  footer: {
//  padding: 20,
//  borderTopWidth: 1,
//  borderTopColor: '#E5E7EB',
//  },
//  saveButton: {
//  backgroundColor: Colors.primary,
//  padding: 18,
//  borderRadius: 16,
//  alignItems: 'center',
//  },
//  saveButtonText: {
//  fontFamily: 'Inter_600SemiBold',
//  fontSize: 20,
//  color: Colors.text_on_dark,
//  }
// });

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, ActivityIndicator, Platform, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { useAuth } from '../context/AuthContext';
import { useUserStore } from '../store/useUserStore';

export default function SettingsScreen() {
    const { user } = useAuth();
    const { setDailyLimit } = useUserStore();
    const { playClickSound } = useAudioFeedback();
    const [limit, setLimit] = useState('0');
    const cursorOpacity = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        if (user) {
            setLimit(user.dailyLimit.toString());
        }
    }, [user]);

    useEffect(() => {
        const animation = Animated.loop(
            Animated.sequence([
                Animated.timing(cursorOpacity, { toValue: 0, duration: 500, useNativeDriver: true }),
                Animated.timing(cursorOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
            ])
        );
        animation.start();
        return () => animation.stop();
    }, [cursorOpacity]);

    if (!user) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    const handleKeyPress = (digit) => {
        playClickSound();
        const [integerPart] = limit.split('.');
        if (integerPart.length >= 7) return;
        if (limit === '0') {
            setLimit(digit);
        } else {
            setLimit(limit + digit);
        }
    };
    
    const handleBackspace = () => {
        playClickSound();
        const newlimit = limit.slice(0, -1);
        setLimit(newlimit === '' ? '0' : newlimit);
    };

    const numericLimit = parseFloat(limit) || 0;

    const handleDone = () => {
        playClickSound();
        if (numericLimit <= 0) {
            Alert.alert("Invalid Amount", "Please enter an amount greater than zero.");
            return;
        }
        setDailyLimit(numericLimit);
        Alert.alert("Settings Saved", `Your daily transaction limit has been updated to ${numericLimit.toLocaleString()} NTD$.`, [
            { text: "OK", onPress: () => router.back() }
        ]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={40} color={Colors.primary} />
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
            </View>
            
            <ScrollView contentContainerStyle={styles.contentContainer} keyboardShouldPersistTaps="handled">
                <Text style={styles.title}>Daily Limit Setting</Text>
                <View style={[styles.amountContainer, styles.shadow]}>
                    <Text style={styles.label}>Set your daily transaction limit</Text>
                    <View style={styles.amountInputRow}>
                        <Text style={styles.amountText} numberOfLines={1} adjustsFontSizeToFit>{limit}</Text>
                        <Animated.Text style={[styles.cursor, { opacity: cursorOpacity }]}>|</Animated.Text>
                        <Text style={styles.currencyText}>NTD$</Text>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity 
                    style={[styles.proceedButton, numericLimit <= 0 && styles.disabledButton, styles.shadow]} 
                    onPress={handleDone}
                    disabled={numericLimit <= 0}
                >
                    <Text style={[styles.proceedButtonText, numericLimit <= 0 && styles.disabledButtonText]}>Done</Text>
                </TouchableOpacity>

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
    header: { paddingHorizontal: 10, paddingVertical: 12 },
    backButton: { flexDirection: 'row', alignItems: 'center' },
    backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
    contentContainer: { flexGrow: 1, paddingHorizontal: 20, justifyContent: 'center' },
    title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, textAlign: 'center', marginBottom: 20 },
    amountContainer: { backgroundColor: Colors.primary, borderRadius: 24, padding: 24, alignItems: 'center', marginBottom: 20 },
    label: { fontFamily: 'Inter_600SemiBold', fontSize: 24, color: Colors.text_on_dark, opacity: 0.8, marginBottom: 8 },
    amountInputRow: { flexDirection: 'row', alignItems: 'center', paddingBottom: 8, width: '100%', justifyContent: 'center' },
    amountText: { fontFamily: 'Inter_700Bold', fontSize: 64, color: Colors.text_on_dark, flexShrink: 1 },
    cursor: { fontFamily: 'Inter_700Bold', fontSize: 60, color: Colors.text_on_dark, marginLeft: 2, marginRight: 4 },
    currencyText: { fontFamily: 'Inter_500Medium', fontSize: 28, color: Colors.text_on_dark, opacity: 0.8, marginLeft: 8, alignSelf: 'flex-end', paddingBottom: 10},
    footer: { backgroundColor: Colors.background, paddingHorizontal: 20, paddingTop: 10 },
    proceedButton: { backgroundColor: Colors.highlight, padding: 18, borderRadius: 16, alignItems: 'center', marginBottom: 16 },
    disabledButton: { backgroundColor: '#E5E7EB' },
    proceedButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.text_primary },
    disabledButtonText: { color: Colors.text_secondary },
    keypadContainer: { flexDirection: 'row', flexWrap: 'wrap', paddingBottom: 10, justifyContent: 'center' },
    keypadButtonWrapper: { width: '33.33%', height: 90, justifyContent: 'center', alignItems: 'center' },
    keypadButton: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary },
    keypadButtonText: { fontFamily: 'Inter_400Regular', fontSize: 36, color: Colors.text_on_dark },
    shadow: { 
        shadowColor: "#000", 
        shadowOffset: { width: 0, height: 2 }, 
        shadowOpacity: 0.23, 
        shadowRadius: 2.62, 
        elevation: 4, 
    },
});