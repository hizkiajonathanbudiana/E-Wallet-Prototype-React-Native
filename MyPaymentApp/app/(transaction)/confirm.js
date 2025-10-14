import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { useLocalSearchParams, router } from 'expo-router';
import { useUserStore } from '../../store/useUserStore';
import { Ionicons } from '@expo/vector-icons';
import useAudioFeedback from '../../hooks/useAudioFeedback';
import { Image } from 'expo-image';
import { useAuth } from '../../context/AuthContext';

export default function FinalConfirmationScreen() {
    const params = useLocalSearchParams();
    const { user } = useAuth();
    const { playClickSound } = useAudioFeedback();

    const { getContactById } = useUserStore.getState();
    const users = useUserStore(state => state.users);
    const isInitialized = useUserStore(state => state.isInitialized);

    const contact = useMemo(() => {
        if (!isInitialized || !params.contactId) return null;
        return getContactById(params.contactId);
    }, [isInitialized, users, params.contactId]);

    if (!isInitialized || !user || !contact) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    const amount = parseFloat(params.amount);

    const handleConfirm = () => {
        playClickSound();
        if (contact.isVerified) {
            router.push({
                pathname: '/pin',
                params: { ...params, action: 'transfer' }
            });
        } else {
            router.push({
                pathname: '/(verify)',
                params: { ...params }
            });
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={40} color={Colors.text_on_dark} />
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Confirmation</Text>
                <Text style={styles.headerAmount}>{amount.toLocaleString()} <Text style={styles.headerCurrency}>NTD$</Text></Text>
            </View>

            <ScrollView style={styles.card} contentContainerStyle={styles.cardContent}>
                <View style={styles.transferPath}>
                    <View style={styles.partyInfo}>
                        <Image source={user.profilePicture} placeholder={user.name.charAt(0)} style={styles.avatar} contentFit="cover" />
                        <Text style={styles.partyName}>{user.name}</Text>
                        <Text style={styles.partyHandle}>@{user.id}</Text>
                    </View>
                    <Ionicons name="arrow-forward" size={32} color={Colors.text_secondary} />
                    <View style={styles.partyInfo}>
                        <Image source={contact.profilePicture} placeholder={contact.initials} style={styles.avatar} contentFit="cover" />
                        <Text style={styles.partyName}>{contact.name}</Text>
                        <Text style={styles.partyHandle}>@{contact.id}</Text>
                    </View>
                </View>
                {contact.isVerified ?
                    <View style={styles.verificationBadge}>
                        <Ionicons name="shield-checkmark" size={20} color={Colors.green} />
                        <Text style={styles.verifiedText}>Verified Contact</Text>
                    </View>
                    :
                    <View style={[styles.verificationBadge, { backgroundColor: '#FFFBEB' }]}>
                        <Ionicons name="shield-outline" size={20} color={'#F59E0B'} />
                        <Text style={[styles.verifiedText, { color: '#F59E0B' }]}>Unverified Contact</Text>
                    </View>
                }

                <View style={[styles.summaryContainer, styles.shadow]}>
                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Transfer amount</Text>
                        <Text style={styles.detailValue}>{amount.toLocaleString()} NTD$</Text>
                    </View>
                    <View style={[styles.detailRow, { borderBottomWidth: 0 }]}>
                        <Text style={styles.detailLabel}>Transaction fee</Text>
                        <Text style={styles.detailValue}>Free</Text>
                    </View>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>{amount.toLocaleString()} <Text style={{ fontSize: 22 }}>NTD$</Text></Text>
                    </View>
                </View>

            </ScrollView>
            <View style={styles.footer}>
                <TouchableOpacity style={[styles.confirmButton, styles.shadow]} onPress={handleConfirm}>
                    <Text style={styles.confirmButtonText}>Confirm & Proceed</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.primary },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
    header: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        paddingTop: 20,
        alignItems: 'center'
    },
    backButton: {
        position: 'absolute',
        top: 20,
        left: 10,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 8
    },
    backButtonText: {
        color: Colors.text_on_dark,
        fontSize: 22,
        fontFamily: 'Inter_500Medium',
        marginLeft: -5
    },
    headerTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_on_dark, opacity: 0.8, marginBottom: 8 },
    headerAmount: { fontFamily: 'Inter_700Bold', fontSize: 48, color: Colors.text_on_dark },
    headerCurrency: { fontSize: 28 },
    card: { flex: 1, backgroundColor: Colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
    cardContent: { padding: 20 },
    transferPath: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginTop: 20 },
    partyInfo: { alignItems: 'center', width: '40%' },
    avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.card_bg, justifyContent: 'center', alignItems: 'center', marginBottom: 8, borderWidth: 1, borderColor: '#E5E7EB' },
    partyName: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_primary, textAlign: 'center' },
    partyHandle: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_secondary },
    verificationBadge: { flexDirection: 'row', alignSelf: 'center', alignItems: 'center', marginTop: 24, marginBottom: 24, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 12, backgroundColor: '#F0FDF4' },
    verifiedText: { fontFamily: 'Inter_600SemiBold', color: Colors.green, fontSize: 16, marginLeft: 8 },
    summaryContainer: {
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 20, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#E5E7EB', backgroundColor: Colors.card_bg },
    detailLabel: { fontFamily: 'Inter_500Medium', fontSize: 20, color: Colors.text_secondary },
    detailValue: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_primary },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 20, backgroundColor: Colors.highlight },
    totalLabel: { fontFamily: 'Inter_700Bold', fontSize: 24, color: Colors.text_primary },
    totalValue: { fontFamily: 'Inter_700Bold', fontSize: 36, color: Colors.text_primary },
    footer: {
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: Platform.OS === 'ios' ? 34 : 12,
        backgroundColor: Colors.background,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB'
    },
    confirmButton: { backgroundColor: Colors.primary, padding: 18, borderRadius: 16, alignItems: 'center' },
    confirmButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.text_on_dark },
    shadow: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
});