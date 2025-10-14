// // FILE: app/contact-history.js
// import React from 'react';
// import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { useUserStore } from '../store/useUserStore';
// import { useLocalSearchParams, router } from 'expo-router';
// import { format } from 'date-fns';
// import { Ionicons } from '@expo/vector-icons';
// import { Image } from 'expo-image';
// import { useAuth } from '../context/AuthContext';

// export default function ContactHistoryScreen() {
//     const params = useLocalSearchParams();
//     const { user } = useAuth();
//     const { getContactById } = useUserStore();

//     if (!user) {
//         return <SafeAreaView style={styles.container} />;
//     }

//     const contact = getContactById(params.contactId);
//     if (!contact) {
//         return <SafeAreaView style={styles.container}><Text>Contact not found.</Text></SafeAreaView>;
//     }
    
//     const contactTransactions = user.transactions.filter(tx => tx.contactId === contact.id);

//     const renderTransactionItem = ({ item }) => {
//         const isReceived = item.type === 'received';
//         return (
//             <View style={styles.transactionItem}>
//                 <Image source={contact.profilePicture} placeholder={contact.initials} style={[styles.avatarSmall, { backgroundColor: contact.color }]} contentFit="cover" />
//                 <View style={styles.txDetails}>
//                     <Text style={styles.txDate}>{format(new Date(item.date), 'd MMMM yyyy')}</Text>
//                     <Text style={styles.txType}>{isReceived ? 'Money received' : 'Money sent'}</Text>
//                     <Text style={styles.txNote}>"{item.note}"</Text>
//                 </View>
//                 <Text style={[styles.amount, isReceived ? styles.amountReceived : styles.amountSent]}>
//                     {isReceived ? '+' : '-'}{item.amount.toLocaleString()} NTD$
//                 </Text>
//             </View>
//         );
//     };

//     return (
//         <SafeAreaView style={styles.container}>
//             <View style={styles.header}>
//                 <TouchableOpacity onPress={() => router.back()}>
//                     <Ionicons name="chevron-back" size={28} color={Colors.text_primary} />
//                 </TouchableOpacity>
//                 <View style={{width: 28}} />
//             </View>

//             <View style={styles.contactHeader}>
//                  <Image source={contact.profilePicture} placeholder={contact.initials} style={[styles.avatar, { backgroundColor: contact.color }]} contentFit="cover" />
//                 <View style={styles.contactInfo}>
//                     <Text style={styles.contactName}>{contact.name}</Text>
//                     <Text style={styles.contactHandle}>@{contact.id}</Text>
//                 </View>
//             </View>
            
//             <Text style={styles.historyTitle}>History</Text>

//             <FlatList
//                 data={contactTransactions}
//                 renderItem={renderTransactionItem}
//                 keyExtractor={item => item.id}
//                 contentContainerStyle={{ paddingHorizontal: 20 }}
//             />
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: Colors.background },
//     header: { padding: 16 },
//     contactHeader: { paddingHorizontal: 20, marginBottom: 20, alignItems: 'center' },
//     avatar: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
//     contactInfo: { backgroundColor: Colors.card_bg, borderRadius: 16, padding: 16, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB' },
//     contactName: { fontFamily: 'Inter_700Bold', fontSize: 22, color: Colors.text_primary },
//     contactHandle: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_secondary },
//     historyTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary, paddingHorizontal: 20, marginBottom: 10 },
//     transactionItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
//     avatarSmall: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
//     txDetails: { flex: 1 },
//     txDate: { fontFamily: 'Inter_600SemiBold', color: Colors.text_primary, fontSize: 14 },
//     txType: { fontFamily: 'Inter_500Medium', color: Colors.text_secondary, fontSize: 14, marginTop: 2 },
//     txNote: { fontFamily: 'Inter_400Regular', color: Colors.text_primary, fontSize: 16, marginTop: 4 },
//     amount: { fontFamily: 'Inter_600SemiBold', fontSize: 16 },
//     amountReceived: { color: Colors.green },
//     amountSent: { color: Colors.text_primary },
// });

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { useUserStore } from '../store/useUserStore';
import { useLocalSearchParams, router } from 'expo-router';
import { format } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useAuth } from '../context/AuthContext';

export default function ContactHistoryScreen() {
 const params = useLocalSearchParams();
 const { user } = useAuth();
 const { getContactById } = useUserStore();

 if (!user) {
 return <SafeAreaView style={styles.container} />;
 }

 const contact = getContactById(params.contactId);
 if (!contact) {
 return <SafeAreaView style={styles.container}><Text>Contact not found.</Text></SafeAreaView>;
 }
 
 const contactTransactions = user.transactions.filter(tx => tx.contactId === contact.id);

 const renderTransactionItem = ({ item }) => {
 const isReceived = item.type === 'received';
 return (
 <View style={styles.transactionItem}>
 <Image source={contact.profilePicture} placeholder={contact.initials} style={[styles.avatarSmall, { backgroundColor: contact.color }]} contentFit="cover" />
 <View style={styles.txDetails}>
 <Text style={styles.txDate}>{format(new Date(item.date), 'd MMMM yyyy')}</Text>
 <Text style={styles.txType}>{isReceived ? 'Money received' : 'Money sent'}</Text>
 <Text style={styles.txNote}>"{item.note}"</Text>
 </View>
 <Text style={[styles.amount, isReceived ? styles.amountReceived : styles.amountSent]}>
 {isReceived ? '+' : '-'}{item.amount.toLocaleString()} NTD$
 </Text>
 </View>
 );
 };

 return (
 <SafeAreaView style={styles.container} edges={['top']}>
 <View style={styles.header}>
 <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
 <Ionicons name="chevron-back" size={40} color={Colors.primary} />
 <Text style={styles.backButtonText}>Back</Text>
 </TouchableOpacity>
 </View>

 <FlatList
 data={contactTransactions}
 renderItem={renderTransactionItem}
 keyExtractor={item => item.id}
 contentContainerStyle={{ paddingHorizontal: 20 }}
 ListHeaderComponent={
 <>
 <View style={styles.contactHeader}>
 <Image source={contact.profilePicture} placeholder={contact.initials} style={[styles.avatar, { backgroundColor: contact.color }]} contentFit="cover" />
 <Text style={styles.contactName}>{contact.name}</Text>
 <Text style={styles.contactHandle}>@{contact.id}</Text>
 </View>
 <Text style={styles.historyTitle}>History</Text>
 </>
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
 contactHeader: { paddingHorizontal: 20, marginBottom: 20, alignItems: 'center' },
 avatar: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
 contactName: { fontFamily: 'Inter_700Bold', fontSize: 28, color: Colors.text_primary },
 contactHandle: { fontFamily: 'Inter_500Medium', fontSize: 18, color: Colors.text_secondary },
 historyTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginBottom: 10, marginTop: 10 },
 transactionItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
 avatarSmall: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
 txDetails: { flex: 1 },
 txDate: { fontFamily: 'Inter_600SemiBold', color: Colors.text_primary, fontSize: 14 },
 txType: { fontFamily: 'Inter_500Medium', color: Colors.text_secondary, fontSize: 14, marginTop: 2 },
 txNote: { fontFamily: 'Inter_400Regular', color: Colors.text_primary, fontSize: 16, marginTop: 4 },
 amount: { fontFamily: 'Inter_600SemiBold', fontSize: 16 },
 amountReceived: { color: Colors.green },
 amountSent: { color: Colors.text_primary },
});