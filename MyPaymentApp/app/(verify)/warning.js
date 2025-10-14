import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/Colors';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import useAudioFeedback from '../../hooks/useAudioFeedback';

export default function WarningScreen() {
    const params = useLocalSearchParams();
    const { playClickSound } = useAudioFeedback();

    const handleContinue = () => {
        playClickSound();
        router.push({ pathname: '/(verify)/success', params });
    };

    const handleCancel = () => {
        playClickSound();
        router.replace('/');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="alert-circle-outline" size={80} color={Colors.red} />
                </View>
                <Text style={styles.title}>Are you sure?</Text>
                <Text style={styles.subtitle}>Based on your answers, this user may not be the person you're looking for. Would you still like to continue this transaction?</Text>
            </View>
            <View style={styles.footer}>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={[styles.button, styles.noButton]} onPress={handleCancel}>
                        <Text style={styles.noButtonText}>No, Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, styles.yesButton]} onPress={handleContinue}>
                        <Text style={styles.yesButtonText}>Yes, Continue</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FEF2F2', // Light red background for warning
        justifyContent: 'space-between'
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    iconContainer: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: '#FEE2E2',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
    },
    title: {
        fontFamily: 'Inter_700Bold',
        fontSize: 32,
        textAlign: 'center',
        color: '#B91C1C', // Darker red for text
        marginBottom: 16
    },
    subtitle: {
        fontFamily: 'Inter_500Medium',
        fontSize: 20,
        textAlign: 'center',
        color: Colors.text_secondary,
        lineHeight: 30,
        marginHorizontal: 20
    },
    footer: {
        padding: 20,
        paddingBottom: 40,
        backgroundColor: '#FEF2F2'
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    button: {
        flex: 1,
        padding: 18,
        borderRadius: 16,
        alignItems: 'center',
        marginHorizontal: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    yesButton: {
        backgroundColor: Colors.red
    },
    noButton: {
        backgroundColor: Colors.card_bg,
        borderWidth: 1,
        borderColor: '#E5E7EB'
    },
    yesButtonText: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 18,
        color: Colors.text_on_dark
    },
    noButtonText: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 18,
        color: Colors.text_primary
    },
});