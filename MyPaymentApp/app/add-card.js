import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Keyboard, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import useAudioFeedback from '../hooks/useAudioFeedback';
import CustomAlertModal from '../components/CustomAlertModal';

export default function AddCardScreen() {
    const { playClickSound, playErrorSound } = useAudioFeedback();
    const [cardNumber, setCardNumber] = useState('');
    const [cardName, setCardName] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');

    const [errors, setErrors] = useState({});
    const [isModalVisible, setModalVisible] = useState(false);
    const [modalMessage, setModalMessage] = useState('');

    const formatCardNumber = (text) => {
        const cleaned = text.replace(/\D/g, '');
        const chunks = cleaned.match(/.{1,4}/g);
        return chunks ? chunks.join(' ') : '';
    };

    const formatExpiry = (text) => {
        const cleaned = text.replace(/\D/g, '');
        if (cleaned.length >= 2 && !text.includes('/')) {
            return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
        }
        return text;
    };

    const handleSave = () => {
        playClickSound();
        const newErrors = {};
        const errorMessages = [];

        if (cardNumber.length < 19) {
            newErrors.cardNumber = true;
            errorMessages.push('• Card Number must be 16 digits.');
        }
        if (cardName.trim() === '') {
            newErrors.cardName = true;
            errorMessages.push('• Name on Card cannot be empty.');
        }
        if (expiry.length < 5) {
            newErrors.expiry = true;
            errorMessages.push('• Expiry Date must be in MM/YY format.');
        }
        if (cvc.length < 3) {
            newErrors.cvc = true;
            errorMessages.push('• CVC must be 3 digits.');
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            playErrorSound();
            setModalMessage('Please fix the following issues:\n\n' + errorMessages.join('\n'));
            setModalVisible(true);
            return;
        }

        Keyboard.dismiss();
        router.push({
            pathname: '/verify-otp',
            params: {
                action: 'add-card',
                cardNumber: cardNumber.replace(/\s/g, ''),
                cardName,
                expiry
            }
        });
    };

    const clearError = (fieldName) => {
        if (errors[fieldName]) {
            setErrors(prev => ({ ...prev, [fieldName]: false }));
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <CustomAlertModal
                visible={isModalVisible}
                title="Incomplete Form"
                message={modalMessage}
                buttons={[{ text: "OK", onPress: () => setModalVisible(false) }]}
                onClose={() => setModalVisible(false)}
            />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={40} color={Colors.primary} />
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
            </View>
            <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
                <Text style={styles.title}>Add New Card</Text>
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Card Number</Text>
                    <TextInput
                        style={[styles.input, errors.cardNumber && styles.inputError]}
                        value={formatCardNumber(cardNumber)}
                        onChangeText={(text) => { setCardNumber(text); clearError('cardNumber'); }}
                        keyboardType="numeric"
                        placeholder="0000 0000 0000 0000"
                        placeholderTextColor={Colors.text_secondary}
                        maxLength={19}
                    />
                </View>
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Name on Card</Text>
                    <TextInput
                        style={[styles.input, errors.cardName && styles.inputError]}
                        value={cardName}
                        onChangeText={(text) => { setCardName(text); clearError('cardName'); }}
                        placeholder="e.g. Mrs. Chen"
                        placeholderTextColor={Colors.text_secondary}
                    />
                </View>
                <View style={styles.row}>
                    <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                        <Text style={styles.label}>Expiry Date</Text>
                        <TextInput
                            style={[styles.input, errors.expiry && styles.inputError]}
                            value={formatExpiry(expiry)}
                            onChangeText={(text) => { setExpiry(text); clearError('expiry'); }}
                            keyboardType="numeric"
                            placeholder="MM/YY"
                            placeholderTextColor={Colors.text_secondary}
                            maxLength={5}
                        />
                    </View>
                    <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
                        <Text style={styles.label}>CVC</Text>
                        <TextInput
                            style={[styles.input, errors.cvc && styles.inputError]}
                            value={cvc}
                            onChangeText={(text) => { setCvc(text); clearError('cvc'); }}
                            keyboardType="numeric"
                            placeholder="123"
                            placeholderTextColor={Colors.text_secondary}
                            maxLength={3}
                            secureTextEntry
                        />
                    </View>
                </View>
            </ScrollView>
            <View style={styles.footer}>
                <TouchableOpacity style={[styles.saveButton, styles.shadow]} onPress={handleSave}>
                    <Text style={styles.saveButtonText}>Continue</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: {
        paddingHorizontal: 10,
        paddingVertical: 12,
        alignSelf: 'flex-start'
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    backButtonText: {
        color: Colors.primary,
        fontSize: 22,
        fontFamily: 'Inter_500Medium',
        marginLeft: -5
    },
    title: {
        fontFamily: 'Inter_700Bold',
        fontSize: 32,
        color: Colors.primary,
        textAlign: 'center',
        marginBottom: 32,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    inputGroup: {
        marginBottom: 24,
    },
    label: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 20,
        color: Colors.text_secondary,
        marginBottom: 12,
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 2,
        borderColor: '#D1D5DB',
        borderRadius: 16,
        padding: 18,
        fontFamily: 'Inter_500Medium',
        fontSize: 22,
        color: Colors.text_primary,
    },
    inputError: {
        borderColor: Colors.red,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    footer: {
        padding: 20,
        paddingBottom: 40,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },
    saveButton: {
        backgroundColor: Colors.primary,
        padding: 18,
        borderRadius: 16,
        alignItems: 'center',
    },
    saveButtonText: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 22,
        color: Colors.text_on_dark,
    },
    shadow: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
        elevation: 4,
    },
});