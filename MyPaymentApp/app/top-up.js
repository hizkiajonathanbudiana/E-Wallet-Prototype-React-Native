import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, ActivityIndicator, Platform, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { useAuth } from '../context/AuthContext';

export default function TopUpScreen() {
    const { user } = useAuth();
    const { playClickSound } = useAudioFeedback();
    const [amount, setAmount] = useState('0');
    const cursorOpacity = useRef(new Animated.Value(1)).current;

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
        // Allow up to 7 digits before the decimal point
        const [integerPart] = amount.split('.');
        if (integerPart.length >= 7 && digit !== '.' && !amount.includes('.')) return;

        if (amount === '0' && digit !== '.') {
            setAmount(digit);
        } else if (digit === '.' && amount.includes('.')) {
            return;
        } else {
            setAmount(amount + digit);
        }
    };
    
    const handleBackspace = () => {
        playClickSound();
        const newAmount = amount.slice(0, -1);
        setAmount(newAmount === '' ? '0' : newAmount);
    };

    const numericAmount = parseFloat(amount) || 0;

    const handleProceed = () => {
        playClickSound();
        if (numericAmount <= 0) {
            Alert.alert("Invalid Amount", "Please enter an amount greater than zero.");
            return;
        }
        router.push({ pathname: '/select-card', params: { amount }});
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
                <Text style={styles.title}>Top Up from Card</Text>
                <View style={[styles.amountContainer, styles.shadow]}>
                    <Text style={styles.label}>Enter amount to top up</Text>
                    <View style={styles.amountInputRow}>
                        <Text style={styles.amountText} numberOfLines={1} adjustsFontSizeToFit>{amount}</Text>
                        <Animated.Text style={[styles.cursor, { opacity: cursorOpacity }]}>|</Animated.Text>
                        <Text style={styles.currencyText}>NTD$</Text>
                    </View>
                    <Text style={styles.balanceText}>Current balance: {user.balance.toLocaleString()} NTD$</Text>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity 
                    style={[styles.proceedButton, numericAmount <= 0 && styles.disabledButton, styles.shadow]} 
                    onPress={handleProceed}
                    disabled={numericAmount <= 0}
                >
                    <Text style={[styles.proceedButtonText, numericAmount <= 0 && styles.disabledButtonText]}>Proceed</Text>
                </TouchableOpacity>

                <View style={styles.keypadContainer}>
                    {[ '1', '2', '3', '4', '5', '6', '7', '8', '9' ].map((key) => (
                        <TouchableOpacity key={key} style={styles.keypadButtonWrapper} onPress={() => handleKeyPress(key)}>
                            <View style={styles.keypadButton}><Text style={styles.keypadButtonText}>{key}</Text></View>
                        </TouchableOpacity>
                    ))}
                    <TouchableOpacity style={styles.keypadButtonWrapper} onPress={() => handleKeyPress('.')}>
                           <Text style={[styles.keypadButtonText, {color: Colors.primary}]}>.</Text>
                    </TouchableOpacity>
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
    balanceText: { fontFamily: 'Inter_500Medium', fontSize: 20, color: Colors.text_on_dark, opacity: 0.9, marginTop: 8 },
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