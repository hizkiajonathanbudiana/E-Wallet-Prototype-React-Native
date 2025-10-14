import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { useAuth } from '../context/AuthContext';

export default function SelectCardScreen() {
    const { user } = useAuth();
    const params = useLocalSearchParams();
    const { playClickSound } = useAudioFeedback();

    if (!user) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    const handleSelectCard = (card) => {
        playClickSound();
        const topUpNote = `Top up from ${card.bank} ${card.number}`;
        // NAVIGASI DIPERBAIKI DI SINI: Arahkan ke verify-otp dengan action 'top-up'
        router.push({ 
            pathname: '/verify-otp', 
            params: { 
                action: 'top-up',
                amount: params.amount, 
                note: topUpNote,
                cardNumber: card.number // Kirim nomor kartu untuk referensi
            }
        });
    };

    const CardItem = ({ item }) => (
        <TouchableOpacity style={[styles.cardItem, styles.shadow]} onPress={() => handleSelectCard(item)}>
            <Ionicons name="card" size={40} color={Colors.text_on_dark} />
            <View style={styles.cardDetails}>
                <Text style={styles.cardBank}>{item.bank}</Text>
                <Text style={styles.cardNumber}>{item.number}</Text>
            </View>
            <Ionicons name="chevron-forward" size={32} color={Colors.text_on_dark} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={40} color={Colors.primary} />
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={user.cards}
                renderItem={CardItem}
                keyExtractor={item => item.id}
                contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
                ListHeaderComponent={
                    <>
                        <Text style={styles.title}>Select a Card</Text>
                        <View style={[styles.amountDisplay, styles.shadow]}>
                            <Text style={styles.amountLabel}>Top Up Amount</Text>
                            <Text style={styles.amountValue}>{parseFloat(params.amount).toLocaleString()} <Text style={styles.currency}>NTD$</Text></Text>
                        </View>
                        <Text style={styles.listTitle}>Your Cards</Text>
                    </>
                }
                ListFooterComponent={
                    <TouchableOpacity style={[styles.addButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/add-card'); }}>
                        <Ionicons name="add-circle-outline" size={30} color={Colors.primary} />
                        <Text style={styles.addButtonText}>Add New Card</Text>
                    </TouchableOpacity>
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>You haven't added any cards yet.</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: {
        paddingHorizontal: 10, 
        paddingVertical: 12,
        alignSelf: 'flex-start',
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
        marginBottom: 16,
    },
    amountDisplay: {
        backgroundColor: Colors.primary,
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        marginBottom: 32,
    },
    amountLabel: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 20,
        color: Colors.text_on_dark,
        opacity: 0.8,
    },
    amountValue: {
        fontFamily: 'Inter_700Bold',
        fontSize: 48,
        color: Colors.text_on_dark,
        marginTop: 8,
    },
    currency: {
        fontFamily: 'Inter_500Medium',
        fontSize: 24,
    },
    listTitle: {
        fontFamily: 'Inter_600SemiBold', 
        fontSize: 22, 
        color: Colors.primary,
        marginBottom: 12,
    },
    cardItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.secondary,
        padding: 24,
        borderRadius: 16,
        marginBottom: 16,
    },
    cardDetails: { flex: 1, marginLeft: 20 },
    cardBank: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.text_on_dark },
    cardNumber: { fontFamily: 'Inter_400Regular', fontSize: 18, color: Colors.text_on_dark, opacity: 0.8, marginTop: 4 },
    addButton: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: Colors.highlight, 
        borderRadius: 16, 
        padding: 18, 
        justifyContent: 'center', 
        marginTop: 10 
    },
    addButtonText: { 
        fontFamily: 'Inter_600SemiBold', 
        fontSize: 22, 
        color: Colors.text_primary, 
        marginLeft: 12 
    },
    emptyContainer: {
        alignItems: 'center',
        paddingVertical: 40,
        backgroundColor: Colors.card_bg,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    emptyText: {
        fontFamily: 'Inter_500Medium',
        fontSize: 18,
        color: Colors.text_secondary,
        textAlign: 'center'
    },
    shadow: { 
        shadowColor: "#000", 
        shadowOffset: { width: 0, height: 2, }, 
        shadowOpacity: 0.23, 
        shadowRadius: 2.62, 
        elevation: 4, 
    },
});