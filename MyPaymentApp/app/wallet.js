
// import React, { useState } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator, Platform } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { useUserStore } from '../store/useUserStore';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import useAudioFeedback from '../hooks/useAudioFeedback';
// import { useAuth } from '../context/AuthContext';
// import CustomAlertModal from '../components/CustomAlertModal';

// export default function WalletScreen() {
//     const { user } = useAuth();
//     const { deleteCard } = useUserStore();
//     const { playClickSound } = useAudioFeedback();
//     const [isEditMode, setEditMode] = useState(false);
//     const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);
//     const [cardToDelete, setCardToDelete] = useState(null);

//     if (!user) {
//         return ( <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View> );
//     }

//     const { balance, cards } = user;

//     const handleDeletePress = (card) => {
//         setCardToDelete(card);
//         setDeleteModalVisible(true);
//     };

//     const confirmDelete = () => {
//         if (cardToDelete) {
//             deleteCard(cardToDelete.id);
//         }
//         setDeleteModalVisible(false);
//         setCardToDelete(null);
//         if (cards.length === 1) { // Auto-exit edit mode if last card is deleted
//             setEditMode(false);
//         }
//     };

//     const CardItem = ({ item }) => (
//         <View style={styles.cardItemContainer}>
//             {isEditMode && (
//                 <TouchableOpacity style={styles.deleteIcon} onPress={() => handleDeletePress(item)}>
//                     <Ionicons name="remove-circle" size={32} color={Colors.red} />
//                 </TouchableOpacity>
//             )}
//             <View style={[styles.cardItem, styles.shadow]}>
//                 <Ionicons name="card" size={40} color={Colors.text_on_dark} />
//                 <View style={styles.cardDetails}>
//                     <Text style={styles.cardBank}>{item.bank}</Text>
//                     <Text style={styles.cardNumber}>{item.number}</Text>
//                 </View>
//             </View>
//         </View>
//     );

//     return (
//         <SafeAreaView style={styles.container}>
//             <CustomAlertModal 
//                 visible={isDeleteModalVisible} 
//                 title="Remove Card" 
//                 message={`Are you sure you want to remove the card ending in ${cardToDelete?.number.slice(-4)}?`} 
//                 buttons={[ 
//                     { text: "Cancel", onPress: () => setDeleteModalVisible(false) }, 
//                     { text: "Remove", style: 'destructive', onPress: confirmDelete } 
//                 ]} 
//                 onClose={() => setDeleteModalVisible(false)} 
//             />

//             <View style={styles.header}>
//                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//                    <Ionicons name="chevron-back" size={40} color={Colors.primary} />
//                    <Text style={styles.backButtonText}>Back</Text>
//                 </TouchableOpacity>
//                 {cards.length > 0 && (
//                     <TouchableOpacity onPress={() => { playClickSound(); setEditMode(!isEditMode); }}>
//                         <Text style={styles.editButtonText}>{isEditMode ? 'Done' : 'Edit'}</Text>
//                     </TouchableOpacity>
//                 )}
//             </View>

//             <FlatList
//                 data={cards}
//                 renderItem={CardItem}
//                 keyExtractor={item => item.id}
//                 scrollEnabled={true}
//                 contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
//                 ListHeaderComponent={
//                     <>
//                         <Text style={styles.title}>Wallet</Text>
//                         <View style={[styles.mainCard, styles.shadow]}>
//                             <Text style={styles.mainCardLabel}>Main Balance</Text>
//                             <Text style={styles.mainCardBalance}>{balance.toLocaleString()} <Text style={styles.currency}>NTD$</Text></Text>
//                         </View>
//                         <TouchableOpacity style={[styles.actionButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/top-up-method'); }}>
//                             <Ionicons name="add-circle-outline" size={30} color={Colors.primary} />
//                             <Text style={styles.actionButtonText}>Top Up Balance</Text>
//                         </TouchableOpacity>
//                         <TouchableOpacity style={[styles.actionButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/add-card'); }}>
//                             <Ionicons name="add" size={30} color={Colors.primary} />
//                             <Text style={styles.actionButtonText}>Add new card</Text>
//                         </TouchableOpacity>
//                         <View style={styles.listHeader}>
//                             <Text style={styles.listTitle}>Banks and cards</Text>
//                         </View>
//                     </>
//                 }
//                 ListEmptyComponent={
//                     <View style={styles.emptyCardContainer}>
//                         <Text style={styles.emptyText}>No cards added yet.</Text>
//                     </View>
//                 }
//             />
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//     container: { flex: 1, backgroundColor: Colors.background },
//     header: { 
//         paddingHorizontal: 10, 
//         paddingVertical: 12,
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         paddingRight: 20,
//     },
//     backButton: { 
//         flexDirection: 'row', 
//         alignItems: 'center' 
//     },
//     backButtonText: { 
//         color: Colors.primary, 
//         fontSize: 22, 
//         fontFamily: 'Inter_500Medium', 
//         marginLeft: -5 
//     },
//     editButtonText: {
//         fontFamily: 'Inter_600SemiBold', 
//         fontSize: 18, 
//         color: Colors.primary,
//         backgroundColor: Colors.highlight,
//         paddingVertical: 8,
//         paddingHorizontal: 16,
//         borderRadius: 12,
//         overflow: 'hidden'
//     },
//     title: { 
//         fontFamily: 'Inter_700Bold', 
//         fontSize: 32, 
//         color: Colors.primary, 
//         textAlign: 'center',
//         marginBottom: 16,
//     },
//     mainCard: { 
//         backgroundColor: Colors.primary, 
//         borderRadius: 24, 
//         padding: 24, 
//         marginBottom: 24,
//     },
//     mainCardLabel: { 
//         fontFamily: 'Inter_600SemiBold', 
//         color: Colors.text_on_dark, 
//         fontSize: 20, 
//         opacity: 0.9 
//     },
//     mainCardBalance: { 
//         fontFamily: 'Inter_700Bold', 
//         color: Colors.text_on_dark, 
//         fontSize: 48, 
//         marginTop: 4 
//     },
//     currency: { 
//         fontSize: 24 
//     },
//     actionButton: {
//         flexDirection: 'row', 
//         alignItems: 'center', 
//         backgroundColor: Colors.highlight, 
//         borderRadius: 16, 
//         padding: 18, 
//         justifyContent: 'flex-start',
//         paddingLeft: 20,
//         marginBottom: 16,
//     },
//     actionButtonText: {
//         fontFamily: 'Inter_600SemiBold', 
//         fontSize: 22, 
//         color: Colors.text_primary, 
//         marginLeft: 12
//     },
//     listHeader: { 
//         paddingBottom: 12,
//         marginTop: 16,
//     },
//     listTitle: { 
//         fontFamily: 'Inter_600SemiBold', 
//         fontSize: 22, 
//         color: Colors.primary 
//     },
//     cardItemContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         marginBottom: 12,
//     },
//     deleteIcon: {
//         paddingRight: 10,
//         marginLeft: -5,
//     },
//     cardItem: { 
//         flex: 1,
//         backgroundColor: Colors.secondary, 
//         borderRadius: 16, 
//         padding: 20, 
//         flexDirection: 'row', 
//         alignItems: 'center', 
//     },
//     cardDetails: { 
//         flex: 1, 
//         marginLeft: 16 
//     },
//     cardBank: { 
//         fontFamily: 'Inter_600SemiBold', 
//         fontSize: 20, 
//         color: Colors.text_on_dark 
//     },
//     cardNumber: { 
//         fontFamily: 'Inter_400Regular', 
//         fontSize: 16, 
//         color: Colors.text_on_dark,
//         opacity: 0.8,
//         marginTop: 4 
//     },
//     emptyCardContainer: { 
//         alignItems: 'center', 
//         justifyContent: 'center', 
//         padding: 20, 
//         backgroundColor: Colors.card_bg, 
//         borderRadius: 16, 
//         borderWidth: 1, 
//         borderColor: '#E5E7EB' 
//     },
//     emptyText: { 
//         fontFamily: 'Inter_500Medium', 
//         fontSize: 16, 
//         color: Colors.text_secondary 
//     },
//     shadow: { 
//         shadowColor: "#000", 
//         shadowOffset: { width: 0, height: 2, }, 
//         shadowOpacity: 0.23, 
//         shadowRadius: 2.62, 
//         elevation: 4, 
//     },
// });

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { useUserStore } from '../store/useUserStore';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { useAuth } from '../context/AuthContext';
import CustomAlertModal from '../components/CustomAlertModal';

export default function WalletScreen() {
    const { user } = useAuth();
    const { deleteCard } = useUserStore();
    const { playClickSound } = useAudioFeedback();
    const [isEditMode, setEditMode] = useState(false);
    const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);
    const [cardToDelete, setCardToDelete] = useState(null);

    if (!user) {
        return ( <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View> );
    }

    const { balance, cards } = user;

    const handleDeletePress = (card) => {
        setCardToDelete(card);
        setDeleteModalVisible(true);
    };

    const confirmDelete = () => {
        if (cardToDelete) {
            deleteCard(cardToDelete.id);
        }
        setDeleteModalVisible(false);
        setCardToDelete(null);
        if (cards.length === 1) {
            setEditMode(false);
        }
    };

    const CardItem = ({ item }) => (
        <View style={styles.cardItemContainer}>
            {isEditMode && (
                <TouchableOpacity style={styles.deleteIcon} onPress={() => handleDeletePress(item)}>
                    <Ionicons name="remove-circle" size={32} color={Colors.red} />
                </TouchableOpacity>
            )}
            <View style={[styles.cardItem, styles.shadow]}>
                <Ionicons name="card" size={40} color={Colors.text_on_dark} />
                <View style={styles.cardDetails}>
                    <Text style={styles.cardBank}>{item.bank}</Text>
                    <Text style={styles.cardNumber}>{item.number}</Text>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <CustomAlertModal 
                visible={isDeleteModalVisible} 
                title="Remove Card" 
                message={`Are you sure you want to remove the card ending in ${cardToDelete?.number.slice(-4)}?`} 
                buttons={[ 
                    { text: "Cancel", onPress: () => setDeleteModalVisible(false) }, 
                    { text: "Remove", style: 'destructive', onPress: confirmDelete } 
                ]} 
                onClose={() => setDeleteModalVisible(false)} 
            />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
                   <Ionicons name="chevron-back" size={40} color={Colors.primary} />
                   <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={cards}
                renderItem={CardItem}
                keyExtractor={item => item.id}
                scrollEnabled={true}
                contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
                ListHeaderComponent={
                    <>
                        <Text style={styles.title}>Wallet</Text>
                        <View style={[styles.mainCard, styles.shadow]}>
                            <Text style={styles.mainCardLabel}>Main Balance</Text>
                            <Text style={styles.mainCardBalance}>{balance.toLocaleString()} <Text style={styles.currency}>NTD$</Text></Text>
                        </View>
                        <TouchableOpacity style={[styles.actionButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/top-up-method'); }}>
                            <Ionicons name="add-circle-outline" size={30} color={Colors.primary} />
                            <Text style={styles.actionButtonText}>Top Up Balance</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/add-card'); }}>
                            <Ionicons name="add" size={30} color={Colors.primary} />
                            <Text style={styles.actionButtonText}>Add new card</Text>
                        </TouchableOpacity>
                        <View style={styles.listHeader}>
                            <Text style={styles.listTitle}>Banks and cards</Text>
                            {cards.length > 0 && (
                                <TouchableOpacity onPress={() => { playClickSound(); setEditMode(!isEditMode); }}>
                                    <Text style={styles.editButtonText}>{isEditMode ? 'Done' : 'Edit'}</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </>
                }
                ListEmptyComponent={
                    cards.length === 0 && (
                        <View style={styles.emptyCardContainer}>
                            <Text style={styles.emptyText}>No cards added yet.</Text>
                        </View>
                    )
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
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
    editButtonText: {
        fontFamily: 'Inter_600SemiBold', 
        fontSize: 18, 
        color: Colors.primary,
        backgroundColor: Colors.highlight,
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 12,
        overflow: 'hidden'
    },
    title: { 
        fontFamily: 'Inter_700Bold', 
        fontSize: 32, 
        color: Colors.primary, 
        textAlign: 'center',
        marginBottom: 16,
    },
    mainCard: { 
        backgroundColor: Colors.primary, 
        borderRadius: 24, 
        padding: 24, 
        marginBottom: 24,
    },
    mainCardLabel: { 
        fontFamily: 'Inter_600SemiBold', 
        color: Colors.text_on_dark, 
        fontSize: 20, 
        opacity: 0.9 
    },
    mainCardBalance: { 
        fontFamily: 'Inter_700Bold', 
        color: Colors.text_on_dark, 
        fontSize: 48, 
        marginTop: 4 
    },
    currency: { 
        fontSize: 24 
    },
    actionButton: {
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: Colors.highlight, 
        borderRadius: 16, 
        padding: 18, 
        justifyContent: 'flex-start',
        paddingLeft: 20,
        marginBottom: 16,
    },
    actionButtonText: {
        fontFamily: 'Inter_600SemiBold', 
        fontSize: 22, 
        color: Colors.text_primary, 
        marginLeft: 12
    },
    listHeader: { 
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: 12,
        marginTop: 16,
    },
    listTitle: { 
        fontFamily: 'Inter_600SemiBold', 
        fontSize: 22, 
        color: Colors.primary 
    },
    cardItemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    deleteIcon: {
        paddingRight: 10,
        marginLeft: -5,
    },
    cardItem: { 
        flex: 1,
        backgroundColor: Colors.secondary, 
        borderRadius: 16, 
        padding: 20, 
        flexDirection: 'row', 
        alignItems: 'center', 
    },
    cardDetails: { 
        flex: 1, 
        marginLeft: 16 
    },
    cardBank: { 
        fontFamily: 'Inter_600SemiBold', 
        fontSize: 20, 
        color: Colors.text_on_dark 
    },
    cardNumber: { 
        fontFamily: 'Inter_400Regular', 
        fontSize: 16, 
        color: Colors.text_on_dark,
        opacity: 0.8,
        marginTop: 4 
    },
    emptyCardContainer: { 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: 20, 
        backgroundColor: Colors.card_bg, 
        borderRadius: 16, 
        borderWidth: 1, 
        borderColor: '#E5E7EB' 
    },
    emptyText: { 
        fontFamily: 'Inter_500Medium', 
        fontSize: 16, 
        color: Colors.text_secondary 
    },
    shadow: { 
        shadowColor: "#000", 
        shadowOffset: { width: 0, height: 2, }, 
        shadowOpacity: 0.23, 
        shadowRadius: 2.62, 
        elevation: 4, 
    },
});