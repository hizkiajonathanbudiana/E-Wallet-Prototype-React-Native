import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/Colors';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import useAudioFeedback from '../../hooks/useAudioFeedback';

export default function VerifySuccessScreen() {
    const params = useLocalSearchParams();
    const { playClickSound } = useAudioFeedback();

    const handleNext = () => {
        playClickSound();
        router.replace({
            pathname: '/pin',
            params: { ...params, action: 'transfer' }
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="shield-checkmark" size={80} color={Colors.text_on_dark} />
                </View>
                <Text style={styles.title}>Verification Complete</Text>
                <Text style={styles.subtitle}>Thank you for confirming. You can now proceed to the final step.</Text>
            </View>
            <View style={styles.footer}>
                <TouchableOpacity style={[styles.button, styles.shadow]} onPress={handleNext}>
                    <Text style={styles.buttonText}>Continue Transaction</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primary,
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
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
    },
    title: {
        fontFamily: 'Inter_700Bold',
        fontSize: 32,
        textAlign: 'center',
        color: Colors.text_on_dark,
        marginBottom: 12
    },
    subtitle: {
        fontFamily: 'Inter_500Medium',
        fontSize: 20,
        textAlign: 'center',
        color: Colors.text_on_dark,
        lineHeight: 30,
        marginHorizontal: 20,
        opacity: 0.9,
    },
    footer: {
        padding: 20,
        paddingBottom: 40,
    },
    button: {
        backgroundColor: Colors.highlight,
        padding: 18,
        borderRadius: 16,
        alignItems: 'center'
    },
    buttonText: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 22,
        color: Colors.primary
    },
    shadow: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
});