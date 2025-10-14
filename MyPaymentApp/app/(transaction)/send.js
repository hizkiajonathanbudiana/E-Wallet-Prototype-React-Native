import React, { useState, useEffect, useRef, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, ActivityIndicator, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { useLocalSearchParams, router } from 'expo-router';
import { useUserStore } from '../../store/useUserStore';
import useAudioFeedback from '../../hooks/useAudioFeedback';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';

export default function SendScreen() {
const params = useLocalSearchParams();
const { user } = useAuth();
const insets = useSafeAreaInsets();
const { playClickSound } = useAudioFeedback();

const { getTodaySpending, isInitialized, getContactById } = useUserStore.getState();
const users = useUserStore(state => state.users);

const [amount, setAmount] = useState('0');
const cursorOpacity = useRef(new Animated.Value(1)).current;

const contact = useMemo(() => {
if (!isInitialized || !params.contactId) return null;
return getContactById(params.contactId);
}, [isInitialized, users, params.contactId]);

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

if (!isInitialized || !user || !contact) {
return <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View>;
}

const { balance, dailyLimit } = user;

const handleKeyPress = (digit) => {
playClickSound();
const [integerPart] = amount.split('.');
if (integerPart.length >= 7 && digit !== '.' && !amount.includes('.')) return;
if (amount === '0' && digit !== '.') setAmount(digit);
else if (digit === '.' && amount.includes('.')) return;
else setAmount(amount + digit);
};

const handleBackspace = () => {
playClickSound();
const newAmount = amount.slice(0, -1);
setAmount(newAmount === '' ? '0' : newAmount);
};

const numericAmount = parseFloat(amount) || 0;
const todaySpending = getTodaySpending();
const isOverLimit = numericAmount + todaySpending > dailyLimit;

const handleProceed = () => {
playClickSound();
if (numericAmount <= 0) { Alert.alert("Invalid Amount", "Please enter an amount greater than zero."); return; }
if (numericAmount > balance) { Alert.alert("Insufficient Balance", "You don't have enough funds for this transaction."); return; }
if (isOverLimit) { Alert.alert("Daily Limit Exceeded", `You can only spend ${(dailyLimit - todaySpending).toLocaleString()} NTD$ more today.`); return; }

router.push({
pathname: '/(transaction)/confirm',
params: { ...params, contactId: contact.id, amount }
});
};

const Avatar = ({ source, initials, style, textStyle }) => (
<View style={[style, { overflow: 'hidden' }]}>
{source ? (
<Image source={source} style={{width: '100%', height: '100%'}} contentFit="cover" />
) : (
<Text style={textStyle}>{initials}</Text>
)}
</View>
);

return (
<View style={[styles.container, { paddingTop: insets.top }]}>
<View style={styles.header}>
<TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
<Ionicons name="chevron-back" size={40} color={Colors.primary} />
<Text style={styles.backButtonText}>Back</Text>
</TouchableOpacity>
</View>

<ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
<Text style={styles.title}>{params.isMerchant === 'true' ? 'Pay Merchant' : 'Transfer'}</Text>
<View style={styles.transferPath}>
<View style={styles.partyInfo}>
<Avatar source={user.profilePicture} initials={user.name.charAt(0)} style={[styles.avatar, {backgroundColor: Colors.secondary}]} textStyle={styles.avatarText} />
<Text style={styles.partyName} numberOfLines={1}>You</Text>
</View>
<Ionicons name="arrow-forward" size={32} color={Colors.text_secondary} />
<View style={styles.partyInfo}>
<Avatar source={contact.profilePicture} initials={contact.initials} style={[styles.avatar, {backgroundColor: contact.color}]} textStyle={[styles.avatarText, {color: contact.textColor}]} />
<Text style={styles.partyName} numberOfLines={2}>{contact.name}</Text>
</View>
</View>

<View style={[styles.amountContainer, styles.shadow]}>
<View style={styles.amountInputRow}>
<Text style={styles.amountText} numberOfLines={1} adjustsFontSizeToFit>{amount}</Text>
<Animated.Text style={[styles.cursor, { opacity: cursorOpacity }]}>|</Animated.Text>
<Text style={styles.currencyText}>NTD$</Text>
</View>
<Text style={styles.balanceText}>Current balance: {balance.toLocaleString()} NTD$</Text>
{isOverLimit && <Text style={styles.limitText}>Daily transaction limit will be exceeded.</Text>}
</View>
</ScrollView>

<View style={styles.footer}>
<TouchableOpacity
style={[styles.proceedButton, (isOverLimit || numericAmount <= 0) && styles.disabledButton, styles.shadow]}
onPress={handleProceed}
disabled={isOverLimit || numericAmount <= 0}
>
<Text style={[styles.proceedButtonText, (isOverLimit || numericAmount <= 0) && styles.disabledButtonText]}>Proceed</Text>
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
</View>
);
}

const styles = StyleSheet.create({
loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
container: { flex: 1, backgroundColor: Colors.background },
header: { paddingHorizontal: 10, paddingVertical: 12, alignSelf: 'flex-start' },
backButton: { flexDirection: 'row', alignItems: 'center' },
backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
scrollContent: { paddingHorizontal: 20, paddingBottom: 20 },
title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, textAlign: 'center', marginBottom: 20 },
transferPath: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginBottom: 30 },
partyInfo: { alignItems: 'center', width: '40%' },
avatar: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
avatarText: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.text_on_dark },
partyName: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary, textAlign: 'center' },

amountContainer: { backgroundColor: Colors.primary, borderRadius: 24, padding: 24, alignItems: 'center', marginBottom: 20 },
amountInputRow: { flexDirection: 'row', alignItems: 'center', paddingBottom: 8, width: '100%', justifyContent: 'center' },
amountText: { fontFamily: 'Inter_700Bold', fontSize: 64, color: Colors.text_on_dark, flexShrink: 1 },
cursor: { fontFamily: 'Inter_700Bold', fontSize: 60, color: Colors.text_on_dark, marginLeft: 2, marginRight: 4 },
currencyText: { fontFamily: 'Inter_500Medium', fontSize: 28, color: Colors.text_on_dark, opacity: 0.8, marginLeft: 8, alignSelf: 'flex-end', paddingBottom: 10},
balanceText: { fontFamily: 'Inter_500Medium', fontSize: 18, color: Colors.text_on_dark, opacity: 0.9, marginTop: 8 },
limitText: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.highlight, marginTop: 4, fontStyle: 'italic' },

footer: { backgroundColor: Colors.background, paddingHorizontal: 20, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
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