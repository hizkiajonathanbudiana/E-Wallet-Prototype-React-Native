// // // // // FILE: app/history.js
// // // // import React, { useMemo } from 'react';
// // // // import { View, Text, StyleSheet, SectionList, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
// // // // import { SafeAreaView } from 'react-native-safe-area-context';
// // // // import { Colors } from '../constants/Colors';
// // // // import { Ionicons } from '@expo/vector-icons';
// // // // import { useUserStore } from '../store/useUserStore';
// // // // import { format, isThisMonth } from 'date-fns';
// // // // import { router } from 'expo-router';
// // // // import { Image } from 'expo-image';
// // // // import { useAuth } from '../context/AuthContext';
// // // // import useAudioFeedback from '../hooks/useAudioFeedback';

// // // // const BUBBLE_CONFIG = {
// // // //     'Food & Drink': { size: 100, icon: 'fast-food-outline', position: { top: 30, left: 120 } },
// // // //     'Shopping': { size: 80, icon: 'cart-outline', position: { top: 110, right: 40 } },
// // // //     'Transport': { size: 60, icon: 'bus-outline', position: { top: 140, left: 50 } },
// // // //     'Other': { size: 40, icon: 'ellipsis-horizontal-outline', position: { top: 60, right: 80 } },
// // // //     'Transfer': { size: 50, icon: 'swap-horizontal-outline', position: { top: 170, left: 150 } },
// // // //     'Top Up': { size: 70, icon: 'wallet-outline', position: { top: 20, right: 150 } },
// // // // };

// // // // export default function HistoryScreen() {
// // // //     const { user } = useAuth();
// // // //     const getContactById = useUserStore((state) => state.getContactById);
// // // //     const { playClickSound } = useAudioFeedback();
// // // //     const [searchQuery, setSearchQuery] = React.useState('');

// // // //     if (!user) {
// // // //         return ( <View style={styles.loadingContainer}><ActivityIndicator size="large" /></View> );
// // // //     }

// // // //     const transactions = user.transactions;

// // // //     const processedData = useMemo(() => {
// // // //         const filteredTxs = !searchQuery ? transactions : transactions.filter(tx => { const contact = getContactById(tx.contactId); const query = searchQuery.toLowerCase(); if (!contact) return tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); return contact.name.toLowerCase().includes(query) || tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); });
// // // //         const spendingByCategory = filteredTxs.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date))).reduce((acc, tx) => { const category = tx.category || 'Other'; acc[category] = (acc[category] || 0) + tx.amount; return acc; }, {});
// // // //         const groupedByMonth = filteredTxs.reduce((acc, tx) => { const monthKey = format(new Date(tx.date), 'MMMM yyyy'); if (!acc[monthKey]) acc[monthKey] = []; acc[monthKey].push(tx); return acc; }, {});
// // // //         const sections = Object.keys(groupedByMonth).map(month => ({ title: month, data: groupedByMonth[month], })).sort((a, b) => new Date(b.data[0].date) - new Date(a.data[0].date));
// // // //         return { spendingByCategory, sections };
// // // //     }, [transactions, searchQuery, getContactById]);

// // // //     const renderTransactionItem = ({ item }) => { const fallbackContact = { name: "Deleted User", initials: "?", profilePicture: null, color: Colors.light_gray }; const contact = getContactById(item.contactId) || fallbackContact; const isReceived = item.type === 'received' || item.type === 'top-up'; return ( <TouchableOpacity style={styles.transactionItem} onPress={() => { playClickSound(); router.push({ pathname: '/transaction-detail', params: { transactionId: item.id } })}}> <Image source={contact.profilePicture} placeholder={contact.initials} style={[styles.avatar, { backgroundColor: contact.color }]} contentFit="cover" /> <View style={styles.transactionDetails}> <Text style={styles.transactionTitle}>{contact.name}</Text> <Text style={styles.transactionNote} numberOfLines={1}>"{item.note}"</Text> </View> <Text style={[styles.transactionAmount, isReceived ? styles.amountReceived : styles.amountSent]}> {isReceived ? '+' : '-'}{item.amount.toLocaleString()} NTD$ </Text> </TouchableOpacity> ); };
    
// // // //     const ListHeader = () => (
// // // //         <View>
// // // //             <View style={styles.headerVis}>
// // // //                 <View style={styles.searchContainer}>
// // // //                     <Ionicons name="search" size={22} color={Colors.text_on_dark} style={styles.searchIcon} />
// // // //                     <TextInput placeholder="Search in transactions..." placeholderTextColor={'rgba(255,255,255,0.7)'} style={styles.searchInput} value={searchQuery} onChangeText={setSearchQuery}/>
// // // //                 </View>
// // // //                 <View style={styles.bubbleContainer}>
// // // //                     {Object.entries(processedData.spendingByCategory).map(([category]) => {
// // // //                         const config = BUBBLE_CONFIG[category] || BUBBLE_CONFIG['Other'];
// // // //                         if (!config) return null;
// // // //                         return (
// // // //                             <View key={category} style={[styles.bubble, { width: config.size, height: config.size, borderRadius: config.size / 2 }, config.position]}>
// // // //                                 <Ionicons name={config.icon} size={config.size * 0.4} color={Colors.primary} />
// // // //                             </View>
// // // //                         );
// // // //                     })}
// // // //                 </View>
// // // //             </View>
// // // //             <View style={styles.shortcutContainer}>
// // // //                 <TouchableOpacity style={styles.shortcutButton} onPress={() => { playClickSound(); router.push('/chart'); }}>
// // // //                     <Ionicons name="bar-chart-outline" size={22} color={Colors.primary} />
// // // //                     <Text style={styles.shortcutText}>Spending Report</Text>
// // // //                 </TouchableOpacity>
// // // //                 <TouchableOpacity style={styles.shortcutButton} onPress={() => { playClickSound(); router.push('/ai-assistant'); }}>
// // // //                     <Ionicons name="sparkles-outline" size={22} color={Colors.primary} />
// // // //                     <Text style={styles.shortcutText}>AI Assistant</Text>
// // // //                 </TouchableOpacity>
// // // //             </View>
// // // //         </View>
// // // //     );

// // // //     return (
// // // //         <SafeAreaView style={styles.container}>
// // // //              <View style={styles.header}>
// // // //                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }}>
// // // //                     <Ionicons name="chevron-back" size={28} color={Colors.text_primary} />
// // // //                 </TouchableOpacity>
// // // //                 <Text style={styles.headerTitle}>History</Text>
// // // //                 <View style={{width: 28}} />
// // // //             </View>
// // // //             <SectionList sections={processedData.sections} keyExtractor={(item, index) => item.id + index} renderItem={renderTransactionItem} renderSectionHeader={({ section: { title } }) => <Text style={styles.sectionHeader}>{title}</Text>} ListHeaderComponent={ListHeader} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20 }}/>
// // // //         </SafeAreaView>
// // // //     );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //     loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // //     container: { flex: 1, backgroundColor: Colors.background },
// // // //     header: { 
// // // //       flexDirection: 'row', 
// // // //       alignItems: 'center', 
// // // //       justifyContent: 'space-between', 
// // // //       padding: 16, 
// // // //       borderBottomWidth: 1, 
// // // //       borderBottomColor: '#E5E7EB' 
// // // //     },
// // // //     headerTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary },
// // // //     headerVis: { paddingTop: 10, backgroundColor: Colors.primary, marginHorizontal: -20, paddingHorizontal: 20, overflow: 'hidden' },
// // // //     searchContainer: { marginBottom: 10 },
// // // //     searchInput: { backgroundColor: Colors.secondary, borderRadius: 12, paddingVertical: 14, paddingHorizontal: 16, paddingLeft: 45, fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_on_dark },
// // // //     searchIcon: { position: 'absolute', left: 14, top: 15, zIndex: 1, opacity: 0.8 },
// // // //     bubbleContainer: { width: '100%', height: 220, position: 'relative' },
// // // //     bubble: { backgroundColor: Colors.highlight, opacity: 0.8, justifyContent: 'center', alignItems: 'center', position: 'absolute' },
// // // //     shortcutContainer: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 20, paddingTop: 10 },
// // // //     shortcutButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card_bg, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12, width: '48%', borderWidth: 1, borderColor: '#E5E7EB' },
// // // //     shortcutText: { fontFamily: 'Inter_600SemiBold', color: Colors.primary, marginLeft: 8 },
// // // //     sectionHeader: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.text_secondary, backgroundColor: Colors.background, paddingVertical: 10 },
// // // //     transactionItem: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: Colors.card_bg, borderRadius: 16, marginBottom: 8, borderWidth: 1, borderColor: '#E5E7EB' },
// // // //     avatar: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 12, overflow: 'hidden' },
// // // //     transactionDetails: { flex: 1 },
// // // //     transactionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.text_primary },
// // // //     transactionNote: { fontFamily: 'Inter_400Regular', fontSize: 14, color: Colors.text_secondary, marginTop: 2 },
// // // //     transactionAmount: { fontFamily: 'Inter_600SemiBold', fontSize: 16 },
// // // //     amountReceived: { color: Colors.green },
// // // //     amountSent: { color: Colors.text_primary },
// // // // });

// // // import React, { useMemo } from 'react';
// // // import { View, Text, StyleSheet, SectionList, TouchableOpacity, TextInput, ActivityIndicator, Platform } from 'react-native';
// // // import { SafeAreaView } from 'react-native-safe-area-context';
// // // import { Colors } from '../constants/Colors';
// // // import { Ionicons } from '@expo/vector-icons';
// // // import { useUserStore } from '../store/useUserStore';
// // // import { format, isThisMonth } from 'date-fns';
// // // import { router } from 'expo-router';
// // // import { Image } from 'expo-image';
// // // import { useAuth } from '../context/AuthContext';
// // // import useAudioFeedback from '../hooks/useAudioFeedback';

// // // const BUBBLE_CONFIG = {
// // //     'Food & Drink': { size: 130, icon: 'fast-food-outline', position: { top: 10, left: 100 } },
// // //     'Shopping': { size: 100, icon: 'cart-outline', position: { top: 120, right: 40 } },
// // //     'Transport': { size: 80, icon: 'bus-outline', position: { top: 150, left: 50 } },
// // //     'Other': { size: 50, icon: 'ellipsis-horizontal-outline', position: { top: 50, right: 80 } },
// // //     'Transfer': { size: 60, icon: 'swap-horizontal-outline', position: { top: 200, left: 150 } },
// // //     'Top Up': { size: 70, icon: 'wallet-outline', position: { top: 20, right: 20 } },
// // // };

// // // export default function HistoryScreen() {
// // //     const { user } = useAuth();
// // //     const getContactById = useUserStore((state) => state.getContactById);
// // //     const { playClickSound } = useAudioFeedback();
// // //     const [searchQuery, setSearchQuery] = React.useState('');

// // //     if (!user) {
// // //         return ( <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View> );
// // //     }

// // //     const transactions = user.transactions;

// // //     const processedData = useMemo(() => {
// // //         const filteredTxs = !searchQuery ? transactions : transactions.filter(tx => { const contact = getContactById(tx.contactId); const query = searchQuery.toLowerCase(); if (!contact) return tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); return contact.name.toLowerCase().includes(query) || tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); });
// // //         const spendingByCategory = filteredTxs.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date))).reduce((acc, tx) => { const category = tx.category || 'Other'; acc[category] = (acc[category] || 0) + tx.amount; return acc; }, {});
// // //         const groupedByMonth = filteredTxs.reduce((acc, tx) => { const monthKey = format(new Date(tx.date), 'MMMM yyyy'); if (!acc[monthKey]) acc[monthKey] = []; acc[monthKey].push(tx); return acc; }, {});
// // //         const sections = Object.keys(groupedByMonth).map(month => ({ title: month, data: groupedByMonth[month], })).sort((a, b) => new Date(b.data[0].date) - new Date(a.data[0].date));
// // //         return { spendingByCategory, sections };
// // //     }, [transactions, searchQuery, getContactById]);
    
// // //     const Avatar = ({ source, initials, style, textStyle }) => (
// // //         <View style={style}>
// // //             {source ? (
// // //                 <Image source={source} style={{width: '100%', height: '100%'}} contentFit="cover" />
// // //             ) : (
// // //                 <Text style={textStyle}>{initials}</Text>
// // //             )}
// // //         </View>
// // //     );

// // //     const renderTransactionItem = ({ item }) => { 
// // //         const fallbackContact = { name: "System", initials: "S", profilePicture: null, color: Colors.highlight, textColor: Colors.primary }; 
// // //         const contact = getContactById(item.contactId) || fallbackContact; 
// // //         const isReceived = item.type === 'received' || item.type === 'top-up'; 
        
// // //         return ( 
// // //             <TouchableOpacity style={[styles.transactionItem, styles.shadow]} onPress={() => { playClickSound(); router.push({ pathname: '/transaction-detail', params: { transactionId: item.id } })}}> 
// // //                 <Avatar 
// // //                     source={contact.profilePicture}
// // //                     initials={contact.initials}
// // //                     style={[styles.avatar, { backgroundColor: contact.color }]}
// // //                     textStyle={[styles.avatarText, { color: contact.textColor }]}
// // //                 />
// // //                 <View style={styles.transactionDetails}> 
// // //                     <Text style={styles.transactionTitle} numberOfLines={1}>{contact.name}</Text>
// // //                     <Text style={styles.transactionSubtitle} numberOfLines={1}>{isReceived ? `Money received` : `Money sent`}</Text>
// // //                     <Text style={styles.transactionNote} numberOfLines={1}>"{item.note}"</Text> 
// // //                 </View> 
// // //                 <View style={styles.amountContainer}>
// // //                     <Text style={[styles.transactionAmount, isReceived ? styles.amountReceived : styles.amountSent]}> 
// // //                         {isReceived ? '+' : '-'}{item.amount.toLocaleString()} NTD$ 
// // //                     </Text> 
// // //                     <Text style={styles.transactionDate}>{format(new Date(item.date), 'd MMM yyyy')}</Text>
// // //                 </View>
// // //             </TouchableOpacity> 
// // //         ); 
// // //     };
    
// // //     const ListHeader = () => (
// // //         <>
// // //             <View style={styles.headerContainer}>
// // //                 <View style={styles.header}>
// // //                     <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// // //                         <Ionicons name="chevron-back" size={40} color={Colors.text_on_dark} />
// // //                         <Text style={styles.backButtonText}>Back</Text>
// // //                     </TouchableOpacity>
// // //                 </View>
// // //                 <Text style={styles.title}>History</Text>
// // //                 <View style={[styles.searchContainer, styles.shadow]}>
// // //                     <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
// // //                     <TextInput placeholder="Search" placeholderTextColor={'rgba(255,255,255,0.7)'} style={styles.searchInput} value={searchQuery} onChangeText={setSearchQuery}/>
// // //                 </View>
// // //                 <View style={styles.bubbleContainer}>
// // //                     {Object.entries(processedData.spendingByCategory).map(([category]) => {
// // //                         const config = BUBBLE_CONFIG[category] || BUBBLE_CONFIG['Other'];
// // //                         if (!config) return null;
// // //                         return (
// // //                             <View key={category} style={[styles.bubble, { width: config.size, height: config.size, borderRadius: config.size / 2 }, config.position]}>
// // //                                 <Ionicons name={config.icon} size={config.size * 0.4} color={Colors.primary} />
// // //                             </View>
// // //                         );
// // //                     })}
// // //                 </View>
// // //             </View>
// // //              <View style={styles.shortcutWrapper}>
// // //                 <TouchableOpacity style={[styles.shortcutButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/chart'); }}>
// // //                     <Ionicons name="bar-chart-outline" size={28} color={Colors.text_primary} />
// // //                     <Text style={styles.shortcutText}>Spending Report</Text>
// // //                 </TouchableOpacity>
// // //                 <TouchableOpacity style={[styles.shortcutButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/ai-assistant'); }}>
// // //                     <Ionicons name="sparkles-outline" size={28} color={Colors.text_primary} />
// // //                     <Text style={styles.shortcutText}>AI Assistant</Text>
// // //                 </TouchableOpacity>
// // //             </View>
// // //         </>
// // //     );

// // //     const renderSectionHeader = ({ section: { title } }) => (
// // //         <View style={styles.sectionHeaderContainer}>
// // //             <Text style={styles.sectionHeaderText}>{title}</Text>
// // //         </View>
// // //     );

// // //     return (
// // //         <SafeAreaView style={styles.container}>
// // //             <SectionList 
// // //                 sections={processedData.sections} 
// // //                 keyExtractor={(item, index) => item.id + index} 
// // //                 renderItem={renderTransactionItem} 
// // //                 renderSectionHeader={renderSectionHeader}
// // //                 ListHeaderComponent={ListHeader} 
// // //                 showsVerticalScrollIndicator={false} 
// // //                 stickySectionHeadersEnabled={false}
// // //                 contentContainerStyle={{ paddingHorizontal: 20 }}
// // //             />
// // //         </SafeAreaView>
// // //     );
// // // }

// // // const styles = StyleSheet.create({
// // //     loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
// // //     container: { flex: 1, backgroundColor: Colors.background },
// // //     headerContainer: {
// // //         backgroundColor: Colors.primary,
// // //         marginHorizontal: -20,
// // //         paddingHorizontal: 20,
// // //         paddingBottom: 40,
// // //         borderBottomLeftRadius: 32,
// // //         borderBottomRightRadius: 32,
// // //         paddingTop: 12,
// // //     },
// // //     header: { alignSelf: 'flex-start' },
// // //     backButton: { flexDirection: 'row', alignItems: 'center', marginLeft: -10 },
// // //     backButtonText: { color: Colors.text_on_dark, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
// // //     title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.text_on_dark, marginBottom: 16, textAlign: 'center' },
// // //     searchContainer: { marginBottom: 10 },
// // //     searchInput: { backgroundColor: Colors.secondary, color: Colors.text_on_dark, borderRadius: 16, paddingVertical: 18, paddingHorizontal: 20, paddingLeft: 60, fontFamily: 'Inter_500Medium', fontSize: 24 },
// // //     searchIcon: { position: 'absolute', left: 20, top: 20, zIndex: 1, opacity: 0.8 },
// // //     bubbleContainer: { width: '100%', height: 220, position: 'relative' },
// // //     bubble: { backgroundColor: Colors.card_bg, justifyContent: 'center', alignItems: 'center', position: 'absolute' },
// // //     shortcutWrapper: { marginVertical: 24, },
// // //     shortcutButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.highlight, paddingVertical: 18, paddingHorizontal: 20, borderRadius: 16, marginBottom: 16, justifyContent: 'center' },
// // //     shortcutText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.text_primary, marginLeft: 12 },
// // //     sectionHeaderContainer: {
// // //         paddingBottom: 12,
// // //     },
// // //     sectionHeaderText: { 
// // //         fontFamily: 'Inter_600SemiBold', 
// // //         fontSize: 22, 
// // //         color: Colors.primary
// // //     },
// // //     transactionItem: { 
// // //         flexDirection: 'row', 
// // //         alignItems: 'center', 
// // //         padding: 16, 
// // //         backgroundColor: Colors.secondary, 
// // //         borderRadius: 16, 
// // //         marginBottom: 12,
// // //     },
// // //     avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 16, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
// // //     avatarText: { fontFamily: 'Inter_700Bold', fontSize: 22 },
// // //     transactionDetails: { flex: 1 },
// // //     transactionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark },
// // //     transactionSubtitle: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_on_dark, opacity: 0.8, marginTop: 2, },
// // //     transactionNote: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_on_dark, marginTop: 4, fontStyle: 'italic' },
// // //     amountContainer: { alignItems: 'flex-end', justifyContent: 'space-between' },
// // //     transactionAmount: { fontFamily: 'Inter_700Bold', fontSize: 20, },
// // //     transactionDate: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_on_dark, opacity: 0.7, marginTop: 4 },
// // //     amountReceived: { color: Colors.highlight },
// // //     amountSent: { color: Colors.text_on_dark },
// // //     shadow: { 
// // //         shadowColor: "#000", 
// // //         shadowOffset: { width: 0, height: 2 }, 
// // //         shadowOpacity: 0.23, 
// // //         shadowRadius: 2.62, 
// // //         elevation: 4, 
// // //     },
// // // });

// // import React, { useMemo } from 'react';
// // import { View, Text, StyleSheet, SectionList, TouchableOpacity, TextInput, ActivityIndicator, Platform } from 'react-native';
// // import { SafeAreaView } from 'react-native-safe-area-context';
// // import { Colors } from '../constants/Colors';
// // import { Ionicons } from '@expo/vector-icons';
// // import { useUserStore } from '../store/useUserStore';
// // import { format } from 'date-fns';
// // import { router } from 'expo-router';
// // import { Image } from 'expo-image';
// // import { useAuth } from '../context/AuthContext';
// // import useAudioFeedback from '../hooks/useAudioFeedback';

// // export default function HistoryScreen() {
// //     const { user } = useAuth();
// //     const getContactById = useUserStore((state) => state.getContactById);
// //     const { playClickSound } = useAudioFeedback();
// //     const [searchQuery, setSearchQuery] = React.useState('');

// //     if (!user) {
// //         return ( <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View> );
// //     }

// //     const transactions = user.transactions;

// //     const processedData = useMemo(() => {
// //         const filteredTxs = !searchQuery ? transactions : transactions.filter(tx => { const contact = getContactById(tx.contactId); const query = searchQuery.toLowerCase(); if (!contact) return tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); return contact.name.toLowerCase().includes(query) || tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); });
// //         const groupedByMonth = filteredTxs.reduce((acc, tx) => { const monthKey = format(new Date(tx.date), 'MMMM yyyy'); if (!acc[monthKey]) acc[monthKey] = []; acc[monthKey].push(tx); return acc; }, {});
// //         const sections = Object.keys(groupedByMonth).map(month => ({ title: month, data: groupedByMonth[month], })).sort((a, b) => new Date(b.data[0].date) - new Date(a.data[0].date));
// //         return { sections };
// //     }, [transactions, searchQuery, getContactById]);
    
// //     const Avatar = ({ source, initials, style, textStyle }) => (
// //         <View style={style}>
// //             {source ? (
// //                 <Image source={source} style={{width: '100%', height: '100%'}} contentFit="cover" />
// //             ) : (
// //                 <Text style={textStyle}>{initials}</Text>
// //             )}
// //         </View>
// //     );

// //     const renderTransactionItem = ({ item }) => { 
// //         const fallbackContact = { name: "System", initials: "S", profilePicture: null, color: Colors.highlight, textColor: Colors.primary }; 
// //         const contact = getContactById(item.contactId) || fallbackContact; 
// //         const isReceived = item.type === 'received' || item.type === 'top-up'; 
        
// //         return ( 
// //             <TouchableOpacity style={[styles.transactionItem, styles.shadow]} onPress={() => { playClickSound(); router.push({ pathname: '/transaction-detail', params: { transactionId: item.id } })}}> 
// //                 <Avatar 
// //                     source={contact.profilePicture}
// //                     initials={contact.initials}
// //                     style={[styles.avatar, { backgroundColor: contact.color }]}
// //                     textStyle={[styles.avatarText, { color: contact.textColor }]}
// //                 />
// //                 <View style={styles.transactionDetails}> 
// //                     <Text style={styles.transactionTitle} numberOfLines={1}>{contact.name}</Text>
// //                     <Text style={styles.transactionSubtitle} numberOfLines={1}>{isReceived ? `Money received` : `Money sent`}</Text>
// //                     <Text style={styles.transactionNote} numberOfLines={1}>"{item.note}"</Text> 
// //                 </View> 
// //                 <View style={styles.amountContainer}>
// //                     <Text style={[styles.transactionAmount, isReceived ? styles.amountReceived : styles.amountSent]}> 
// //                         {isReceived ? '+' : '-'}{item.amount.toLocaleString()} NTD$ 
// //                     </Text> 
// //                     <Text style={styles.transactionDate}>{format(new Date(item.date), 'd MMM yyyy')}</Text>
// //                 </View>
// //             </TouchableOpacity> 
// //         ); 
// //     };
    
// //     const ListHeader = () => (
// //         <>
// //             <View style={[styles.searchContainer, styles.shadow]}>
// //                 <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
// //                 <TextInput placeholder="Search" placeholderTextColor={'rgba(255,255,255,0.7)'} style={styles.searchInput} value={searchQuery} onChangeText={setSearchQuery}/>
// //             </View>

// //             <TouchableOpacity style={styles.sortButton}>
// //                 <Ionicons name="swap-vertical" size={24} color={Colors.text_secondary} />
// //             </TouchableOpacity>

// //             <View style={styles.shortcutWrapper}>
// //                 <TouchableOpacity style={[styles.shortcutButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/chart'); }}>
// //                     <Ionicons name="bar-chart-outline" size={28} color={Colors.text_primary} />
// //                     <Text style={styles.shortcutText}>Spending Report</Text>
// //                 </TouchableOpacity>
// //                 <TouchableOpacity style={[styles.shortcutButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/ai-assistant'); }}>
// //                     <Ionicons name="sparkles-outline" size={28} color={Colors.text_primary} />
// //                     <Text style={styles.shortcutText}>AI Assistant</Text>
// //                 </TouchableOpacity>
// //             </View>
// //         </>
// //     );

// //     return (
// //         <SafeAreaView style={styles.container}>
// //              <View style={styles.header}>
// //                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// //                     <Ionicons name="chevron-back" size={32} color={Colors.primary} />
// //                     <Text style={styles.backButtonText}>Back</Text>
// //                 </TouchableOpacity>
// //                 <Text style={styles.title}>History</Text>
// //                 <View style={{width: 50}} />
// //             </View>
// //             <SectionList 
// //                 sections={processedData.sections} 
// //                 keyExtractor={(item, index) => item.id + index} 
// //                 renderItem={renderTransactionItem} 
// //                 renderSectionHeader={({ section: { title } }) => <Text style={styles.sectionHeader}>{title}</Text>} 
// //                 ListHeaderComponent={ListHeader} 
// //                 showsVerticalScrollIndicator={false} 
// //                 contentContainerStyle={{ paddingHorizontal: 20 }}
// //                 stickySectionHeadersEnabled={false}
// //             />
// //         </SafeAreaView>
// //     );
// // }

// // const styles = StyleSheet.create({
// //     loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
// //     container: { flex: 1, backgroundColor: Colors.background },
// //     header: { 
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         justifyContent: 'space-between',
// //         paddingHorizontal: 16,
// //         paddingTop: 10,
// //         paddingBottom: 0,
// //     },
// //     backButton: { 
// //         flexDirection: 'row', 
// //         alignItems: 'center', 
// //         marginLeft: -10 
// //     },
// //     backButtonText: { 
// //         color: Colors.primary, 
// //         fontSize: 22, 
// //         fontFamily: 'Inter_500Medium', 
// //         marginLeft: -5 
// //     },
// //     title: { 
// //         fontFamily: 'Inter_700Bold', 
// //         fontSize: 32, 
// //         color: Colors.primary, 
// //         textAlign: 'center',
// //         flex: 1
// //     },
// //     searchContainer: { 
// //         marginTop: 16,
// //         marginBottom: 16,
// //     },
// //     searchInput: { 
// //         backgroundColor: Colors.primary,
// //         color: Colors.text_on_dark, 
// //         borderRadius: 16, 
// //         paddingVertical: 18, 
// //         paddingHorizontal: 20, 
// //         paddingLeft: 60, 
// //         fontFamily: 'Inter_500Medium', 
// //         fontSize: 24 
// //     },
// //     searchIcon: { 
// //         position: 'absolute', 
// //         left: 20, 
// //         top: 20, 
// //         zIndex: 1,
// //         opacity: 0.8,
// //     },
// //     sortButton: {
// //         alignSelf: 'center',
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         backgroundColor: '#F3F4F6',
// //         width: 44,
// //         height: 44,
// //         borderRadius: 22,
// //         marginBottom: 20,
// //     },
// //     shortcutWrapper: { 
// //         marginBottom: 12,
// //     },
// //     shortcutButton: { 
// //         flexDirection: 'row', 
// //         alignItems: 'center', 
// //         backgroundColor: Colors.highlight, 
// //         paddingVertical: 18, 
// //         paddingHorizontal: 20, 
// //         borderRadius: 16, 
// //         marginBottom: 16, 
// //         justifyContent: 'center' 
// //     },
// //     shortcutText: { 
// //         fontFamily: 'Inter_600SemiBold', 
// //         fontSize: 22, 
// //         color: Colors.text_primary, 
// //         marginLeft: 12 
// //     },
// //     sectionHeader: { 
// //         fontFamily: 'Inter_600SemiBold', 
// //         fontSize: 22, 
// //         color: Colors.primary, 
// //         marginBottom: 12, 
// //         marginTop: 10 
// //     },
// //     transactionItem: { 
// //         flexDirection: 'row', 
// //         alignItems: 'center', 
// //         padding: 16, 
// //         backgroundColor: Colors.secondary,
// //         borderRadius: 16, 
// //         marginBottom: 12,
// //     },
// //     avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 16, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
// //     avatarText: { fontFamily: 'Inter_700Bold', fontSize: 22 },
// //     transactionDetails: { flex: 1 },
// //     transactionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark },
// //     transactionSubtitle: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_on_dark, opacity: 0.8, marginTop: 2, },
// //     transactionNote: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_on_dark, marginTop: 4, fontStyle: 'italic' },
    
// //     amountContainer: { alignItems: 'flex-end', justifyContent: 'center' },
// //     transactionAmount: { fontFamily: 'Inter_700Bold', fontSize: 20, color: Colors.text_on_dark },
// //     transactionDate: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_on_dark, opacity: 0.7, marginTop: 4 },
// //     amountReceived: { color: Colors.highlight },
    
// //     shadow: { 
// //         shadowColor: "#000", 
// //         shadowOffset: { width: 0, height: 2, }, 
// //         shadowOpacity: 0.23, 
// //         shadowRadius: 2.62, 
// //         elevation: 4, 
// //     },
// // });
// import React, { useMemo } from 'react';
// import { View, Text, StyleSheet, SectionList, TouchableOpacity, TextInput, ActivityIndicator, Platform } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { useUserStore } from '../store/useUserStore';
// import { format } from 'date-fns';
// import { router } from 'expo-router';
// import { Image } from 'expo-image';
// import { useAuth } from '../context/AuthContext';
// import useAudioFeedback from '../hooks/useAudioFeedback';

// export default function HistoryScreen() {
//     const { user } = useAuth();
//     const getContactById = useUserStore((state) => state.getContactById);
//     const { playClickSound } = useAudioFeedback();
//     const [searchQuery, setSearchQuery] = React.useState('');

//     if (!user) {
//         return ( <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View> );
//     }

//     const transactions = user.transactions;

//     const processedData = useMemo(() => {
//         const filteredTxs = !searchQuery ? transactions : transactions.filter(tx => { const contact = getContactById(tx.contactId); const query = searchQuery.toLowerCase(); if (!contact) return tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); return contact.name.toLowerCase().includes(query) || tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); });
//         const groupedByMonth = filteredTxs.reduce((acc, tx) => { const monthKey = format(new Date(tx.date), 'MMMM yyyy'); if (!acc[monthKey]) acc[monthKey] = []; acc[monthKey].push(tx); return acc; }, {});
//         const sections = Object.keys(groupedByMonth).map(month => ({ title: month, data: groupedByMonth[month], })).sort((a, b) => new Date(b.data[0].date) - new Date(a.data[0].date));
//         return { sections };
//     }, [transactions, searchQuery, getContactById]);
    
//     const Avatar = ({ source, initials, style, textStyle }) => (
//         <View style={style}>
//             {source ? (
//                 <Image source={source} style={{width: '100%', height: '100%'}} contentFit="cover" />
//             ) : (
//                 <Text style={textStyle}>{initials}</Text>
//             )}
//         </View>
//     );

//     const renderTransactionItem = ({ item }) => { 
//         const fallbackContact = { name: "System", initials: "S", profilePicture: null, color: Colors.highlight, textColor: Colors.primary }; 
//         const contact = getContactById(item.contactId) || fallbackContact; 
//         const isReceived = item.type === 'received' || item.type === 'top-up'; 
        
//         return ( 
//             <TouchableOpacity style={[styles.transactionItem, styles.shadow]} onPress={() => { playClickSound(); router.push({ pathname: '/transaction-detail', params: { transactionId: item.id } })}}> 
//                 <Avatar 
//                     source={contact.profilePicture}
//                     initials={contact.initials}
//                     style={[styles.avatar, { backgroundColor: contact.color }]}
//                     textStyle={[styles.avatarText, { color: contact.textColor }]}
//                 />
//                 <View style={styles.transactionDetails}> 
//                     <Text style={styles.transactionTitle} numberOfLines={1}>{contact.name}</Text>
//                     <Text style={styles.transactionSubtitle} numberOfLines={1}>{isReceived ? `Money received` : `Money sent`}</Text>
//                     <Text style={styles.transactionNote} numberOfLines={1}>"{item.note}"</Text> 
//                 </View> 
//                 <View style={styles.amountContainer}>
//                     <Text style={[styles.transactionAmount, isReceived ? styles.amountReceived : styles.amountSent]}> 
//                         {isReceived ? '+' : '-'}{item.amount.toLocaleString()} NTD$ 
//                     </Text> 
//                     <Text style={styles.transactionDate}>{format(new Date(item.date), 'd MMM yyyy')}</Text>
//                 </View>
//             </TouchableOpacity> 
//         ); 
//     };
    
//     const ListHeader = () => (
//         <>
//             <Text style={styles.title}>History</Text>
//             <View style={[styles.searchContainer, styles.shadow]}>
//                 <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
//                 <TextInput placeholder="Search" placeholderTextColor={'rgba(255,255,255,0.7)'} style={styles.searchInput} value={searchQuery} onChangeText={setSearchQuery}/>
//             </View>

//             <View style={styles.shortcutWrapper}>
//                 <TouchableOpacity style={[styles.shortcutButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/chart'); }}>
//                     <Ionicons name="bar-chart-outline" size={30} color={Colors.primary} />
//                     <Text style={styles.shortcutText}>Spending Report</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={[styles.shortcutButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/ai-assistant'); }}>
//                     <Ionicons name="sparkles-outline" size={30} color={Colors.primary} />
//                     <Text style={styles.shortcutText}>AI Assistant</Text>
//                 </TouchableOpacity>
//             </View>
//         </>
//     );

//     return (
//         <SafeAreaView style={styles.container}>
//             <View style={styles.header}>
//                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//                     <Ionicons name="chevron-back" size={40} color={Colors.primary} />
//                     <Text style={styles.backButtonText}>Back</Text>
//                 </TouchableOpacity>
//             </View>
//             <SectionList 
//                 sections={processedData.sections} 
//                 keyExtractor={(item, index) => item.id + index} 
//                 renderItem={renderTransactionItem} 
//                 renderSectionHeader={({ section: { title } }) => <Text style={styles.sectionHeader}>{title}</Text>} 
//                 ListHeaderComponent={ListHeader} 
//                 showsVerticalScrollIndicator={false} 
//                 contentContainerStyle={{ paddingHorizontal: 20 }}
//                 stickySectionHeadersEnabled={false}
//             />
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
//     container: { flex: 1, backgroundColor: Colors.background },
//     header: { 
//         paddingHorizontal: 10, 
//         paddingVertical: 12,
//     },
//     backButton: { 
//         flexDirection: 'row', 
//         alignItems: 'center',
//     },
//     backButtonText: { 
//         color: Colors.primary, 
//         fontSize: 22, 
//         fontFamily: 'Inter_500Medium', 
//         marginLeft: -5 
//     },
//     title: { 
//         fontFamily: 'Inter_700Bold', 
//         fontSize: 32, 
//         color: Colors.primary, 
//         marginBottom: 16, 
//         textAlign: 'center' 
//     },
//     searchContainer: { 
//         marginBottom: 24,
//     },
//     searchInput: { 
//         backgroundColor: Colors.primary,
//         color: Colors.text_on_dark, 
//         borderRadius: 16, 
//         paddingVertical: 18, 
//         paddingHorizontal: 20, 
//         paddingLeft: 60, 
//         fontFamily: 'Inter_500Medium', 
//         fontSize: 24 
//     },
//     searchIcon: { 
//         position: 'absolute', 
//         left: 20, 
//         top: 20, 
//         zIndex: 1,
//         opacity: 0.8,
//     },
//     shortcutWrapper: { 
//         marginBottom: 24,
//     },
//     shortcutButton: { 
//         flexDirection: 'row', 
//         alignItems: 'center', 
//         backgroundColor: Colors.highlight, 
//         borderRadius: 16, 
//         padding: 18, 
//         justifyContent: 'flex-start',
//         paddingLeft: 20,
//         marginBottom: 16,
//     },
//     shortcutText: { 
//         fontFamily: 'Inter_600SemiBold', 
//         fontSize: 22, 
//         color: Colors.text_primary, 
//         marginLeft: 12 
//     },
//     sectionHeader: { 
//         fontFamily: 'Inter_600SemiBold', 
//         fontSize: 22, 
//         color: Colors.primary, 
//         marginBottom: 12, 
//     },
//     transactionItem: { 
//         flexDirection: 'row', 
//         alignItems: 'center', 
//         padding: 16, 
//         backgroundColor: Colors.secondary,
//         borderRadius: 16, 
//         marginBottom: 12,
//     },
//     avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 16, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
//     avatarText: { fontFamily: 'Inter_700Bold', fontSize: 22 },
//     transactionDetails: { flex: 1 },
//     transactionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark },
//     transactionSubtitle: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_on_dark, opacity: 0.8, marginTop: 2, },
//     transactionNote: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_on_dark, marginTop: 4, fontStyle: 'italic' },
    
//     amountContainer: { alignItems: 'flex-end', justifyContent: 'center' },
//     transactionAmount: { fontFamily: 'Inter_700Bold', fontSize: 20, color: Colors.text_on_dark },
//     transactionDate: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_on_dark, opacity: 0.7, marginTop: 4 },
//     amountReceived: { color: Colors.highlight },
    
//     shadow: { 
//         shadowColor: "#000", 
//         shadowOffset: { width: 0, height: 2, }, 
//         shadowOpacity: 0.23, 
//         shadowRadius: 2.62, 
//         elevation: 4, 
//     },
// });

import React, { useMemo } from 'react';
import { View, Text, StyleSheet, SectionList, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useUserStore } from '../store/useUserStore';
import { format } from 'date-fns';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { useAuth } from '../context/AuthContext';
import useAudioFeedback from '../hooks/useAudioFeedback';

export default function HistoryScreen() {
  const { user } = useAuth();
  const getContactById = useUserStore((state) => state.getContactById);
  const { playClickSound } = useAudioFeedback();
  const [searchQuery, setSearchQuery] = React.useState('');

  if (!user) {
    return ( <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View> );
  }

  const transactions = user.transactions;

  const processedData = useMemo(() => {
    const filteredTxs = !searchQuery ? transactions : transactions.filter(tx => { const contact = getContactById(tx.contactId); const query = searchQuery.toLowerCase(); if (!contact) return tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); return contact.name.toLowerCase().includes(query) || tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); });
    const groupedByMonth = filteredTxs.reduce((acc, tx) => { const monthKey = format(new Date(tx.date), 'MMMM yyyy'); if (!acc[monthKey]) acc[monthKey] = []; acc[monthKey].push(tx); return acc; }, {});
    const sections = Object.keys(groupedByMonth).map(month => ({ title: month, data: groupedByMonth[month], })).sort((a, b) => new Date(b.data[0].date) - new Date(a.data[0].date));
    return { sections };
  }, [transactions, searchQuery, getContactById]);
  
  const Avatar = ({ source, initials, style, textStyle }) => (
    <View style={style}>
      {source ? (
        <Image source={source} style={{width: '100%', height: '100%'}} contentFit="cover" />
      ) : (
        <Text style={textStyle}>{initials}</Text>
      )}
    </View>
  );

  const renderTransactionItem = ({ item }) => { 
    const fallbackContact = { name: "System", initials: "S", profilePicture: null, color: Colors.highlight, textColor: Colors.primary }; 
    const contact = getContactById(item.contactId) || fallbackContact; 
    const isReceived = item.type === 'received' || item.type === 'top-up'; 
    
    return ( 
      <TouchableOpacity style={[styles.transactionItem, styles.shadow]} onPress={() => { playClickSound(); router.push({ pathname: '/transaction-detail', params: { transactionId: item.id } })}}> 
        <Avatar 
          source={contact.profilePicture}
          initials={contact.initials}
          style={[styles.avatar, { backgroundColor: contact.color }]}
          textStyle={[styles.avatarText, { color: contact.textColor }]}
        />
        <View style={styles.transactionDetails}> 
          <Text style={styles.transactionTitle} numberOfLines={1}>{contact.name}</Text>
          <Text style={styles.transactionSubtitle} numberOfLines={1}>{isReceived ? `Money received` : `Money sent`}</Text>
          <Text style={styles.transactionNote} numberOfLines={1}>"{item.note}"</Text> 
        </View> 
        <View style={styles.amountContainer}>
          <Text style={[styles.transactionAmount, isReceived ? styles.amountReceived : styles.amountSent]}> 
            {isReceived ? '+' : '-'}{item.amount.toLocaleString()} NTD$ 
          </Text> 
          <Text style={styles.transactionDate}>{format(new Date(item.date), 'd MMM yyyy')}</Text>
        </View>
      </TouchableOpacity> 
    ); 
  };
  
  const ListHeader = () => (
    <>
      <Text style={styles.title}>History</Text>
      <View style={[styles.searchContainer, styles.shadow]}>
        <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
        <TextInput placeholder="Search" placeholderTextColor={'rgba(255,255,255,0.7)'} style={styles.searchInput} value={searchQuery} onChangeText={setSearchQuery}/>
      </View>

      <View style={styles.shortcutWrapper}>
        <TouchableOpacity style={[styles.shortcutButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/chart'); }}>
          <Ionicons name="bar-chart-outline" size={30} color={Colors.primary} />
          <Text style={styles.shortcutText}>Spending Report</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.shortcutButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/ai-assistant'); }}>
          <Ionicons name="sparkles-outline" size={30} color={Colors.primary} />
          <Text style={styles.shortcutText}>AI Assistant</Text>
        </TouchableOpacity>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
          <Ionicons name="chevron-back" size={40} color={Colors.primary} />
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
      <SectionList 
        sections={processedData.sections} 
        keyExtractor={(item, index) => item.id + index} 
        renderItem={renderTransactionItem} 
        renderSectionHeader={({ section: { title } }) => <Text style={styles.sectionHeader}>{title}</Text>} 
        ListHeaderComponent={ListHeader} 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingHorizontal: 20 }}
        stickySectionHeadersEnabled={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
  container: { flex: 1, backgroundColor: Colors.background },
  header: { 
    paddingHorizontal: 10, 
    paddingVertical: 12,
    alignSelf: 'flex-start',
  },
  backButton: { 
    flexDirection: 'row', 
    alignItems: 'center',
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
    marginBottom: 16, 
    textAlign: 'center' 
  },
  searchContainer: { 
    marginBottom: 24,
  },
  searchInput: { 
    backgroundColor: Colors.primary,
    color: Colors.text_on_dark, 
    borderRadius: 16, 
    paddingVertical: 18, 
    paddingHorizontal: 20, 
    paddingLeft: 60, 
    fontFamily: 'Inter_500Medium', 
    fontSize: 24 
  },
  searchIcon: { 
    position: 'absolute', 
    left: 20, 
    top: 20, 
    zIndex: 1,
    opacity: 0.8,
  },
  shortcutWrapper: { 
    marginBottom: 24,
  },
  shortcutButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: Colors.highlight, 
    borderRadius: 16, 
    padding: 18, 
    justifyContent: 'flex-start',
    paddingLeft: 20,
    marginBottom: 16,
  },
  shortcutText: { 
    fontFamily: 'Inter_600SemiBold', 
    fontSize: 22, 
    color: Colors.text_primary, 
    marginLeft: 12 
  },
  sectionHeader: { 
    fontFamily: 'Inter_600SemiBold', 
    fontSize: 22, 
    color: Colors.primary, 
    marginBottom: 12, 
  },
  transactionItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    backgroundColor: Colors.secondary,
    borderRadius: 16, 
    marginBottom: 12,
  },
  avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 16, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontFamily: 'Inter_700Bold', fontSize: 22 },
  transactionDetails: { flex: 1 },
  transactionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark },
  transactionSubtitle: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_on_dark, opacity: 0.8, marginTop: 2, },
  transactionNote: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_on_dark, marginTop: 4, fontStyle: 'italic' },
  
  amountContainer: { alignItems: 'flex-end', justifyContent: 'center' },
  transactionAmount: { fontFamily: 'Inter_700Bold', fontSize: 20, color: Colors.text_on_dark },
  transactionDate: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_on_dark, opacity: 0.7, marginTop: 4 },
  amountReceived: { color: Colors.highlight },
  
  shadow: { 
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2, }, 
    shadowOpacity: 0.23, 
    shadowRadius: 2.62, 
    elevation: 4, 
  },
});