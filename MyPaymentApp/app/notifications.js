

// // // // FILE: app/notifications.js
// // // import React, { useMemo } from 'react';
// // // import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
// // // import { Colors } from '../constants/Colors';
// // // import { Ionicons } from '@expo/vector-icons';
// // // import { router, useFocusEffect } from 'expo-router';
// // // import { useUserStore } from '../store/useUserStore';
// // // import { formatRelative } from 'date-fns';
// // // import { useAuth } from '../context/AuthContext';
// // // import useAudioFeedback from '../hooks/useAudioFeedback';

// // // export default function NotificationsScreen() {
// // //     const { user } = useAuth(); // <- CUKUP GUNAKAN INI UNTUK DATA USER
// // //     const { markAllAsRead, getContactById } = useUserStore();
// // //     const { playClickSound } = useAudioFeedback();

// // //     useFocusEffect(
// // //         React.useCallback(() => {
// // //             if (user) {
// // //                 markAllAsRead();
// // //             }
// // //         }, [user])
// // //     );

// // //     const notifications = useMemo(() => {
// // //         if (!user) return [];

// // //         const transactionNotifs = (user.transactions || []).map(tx => ({
// // //             id: tx.id,
// // //             type: 'transaction',
// // //             date: new Date(tx.date),
// // //             data: tx,
// // //             read: tx.read ?? true,
// // //         }));

// // //         const alertNotifs = (user.alerts || []).map(alert => ({
// // //             id: alert.id,
// // //             type: 'alert',
// // //             date: new Date(alert.date),
// // //             data: alert,
// // //             read: alert.read ?? true,
// // //         }));

// // //         return [...transactionNotifs, ...alertNotifs].sort((a, b) => b.date - a.date);
// // //     }, [user]); // <-- Cukup bergantung pada 'user' dari useAuth

// // //     if (!user) {
// // //         return (
// // //             <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
// // //                 <ActivityIndicator size="large" color={Colors.primary} />
// // //             </View>
// // //         );
// // //     }

// // //     const renderItem = ({ item }) => {
// // //         if (item.type === 'transaction') {
// // //             const tx = item.data;
// // //             const isReceived = tx.type === 'received' || tx.type === 'top-up';
// // //             const contact = getContactById(tx.contactId);
// // //             const title = isReceived ? "Money Received" : "Money Sent";
// // //             const body = isReceived 
// // //                 ? `From ${contact?.name || 'System'}: ${tx.amount.toLocaleString()} NTD$`
// // //                 : `To ${contact?.name}: ${tx.amount.toLocaleString()} NTD$`;
            
// // //             return (
// // //                 <TouchableOpacity 
// // //                     style={[styles.notifItem, item.read === false && styles.unread]} 
// // //                     onPress={() => {
// // //                         playClickSound();
// // //                         router.push({ pathname: '/transaction-detail', params: { transactionId: tx.id } });
// // //                     }}
// // //                 >
// // //                     <Ionicons name={isReceived ? "arrow-down-circle" : "arrow-up-circle"} size={32} color={isReceived ? Colors.green : Colors.red} style={styles.icon} />
// // //                     <View style={styles.textContainer}>
// // //                         <Text style={styles.title}>{title}</Text>
// // //                         <Text style={styles.body}>{body}</Text>
// // //                         <Text style={styles.date}>{formatRelative(item.date, new Date())}</Text>
// // //                     </View>
// // //                     <Ionicons name="chevron-forward" size={22} color={Colors.text_secondary} />
// // //                 </TouchableOpacity>
// // //             );
// // //         }

// // //         if (item.type === 'alert') {
// // //             const alert = item.data;
// // //             return (
// // //                 <View style={[styles.notifItem, item.read === false && styles.unread]}>
// // //                     <Ionicons name="shield-half-outline" size={32} color="#F59E0B" style={styles.icon} />
// // //                     <View style={styles.textContainer}>
// // //                         <Text style={styles.title}>Guardian Alert</Text>
// // //                         <Text style={styles.body}>{alert.message}</Text>
// // //                         <Text style={styles.date}>{formatRelative(item.date, new Date())}</Text>
// // //                     </View>
// // //                 </View>
// // //             );
// // //         }
// // //         return null;
// // //     };

// // //     return (
// // //         <SafeAreaView style={styles.container}>
// // //             <View style={styles.header}>
// // //                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }}>
// // //                     <Ionicons name="chevron-back" size={28} color={Colors.text_primary} />
// // //                 </TouchableOpacity>
// // //                 <Text style={styles.headerTitle}>Notifications</Text>
// // //                 <View style={{ width: 28 }} />
// // //             </View>
// // //             <FlatList
// // //                 data={notifications}
// // //                 renderItem={renderItem}
// // //                 keyExtractor={item => item.id}
// // //                 contentContainerStyle={styles.list}
// // //                 ListEmptyComponent={
// // //                     <View style={styles.emptyContainer}>
// // //                         <Ionicons name="notifications-off-outline" size={60} color={Colors.text_secondary} />
// // //                         <Text style={styles.emptyText}>You have no notifications.</Text>
// // //                     </View>
// // //                 }
// // //             />
// // //         </SafeAreaView>
// // //     );
// // // }

// // // const styles = StyleSheet.create({
// // //     container: { flex: 1, backgroundColor: Colors.background },
// // //     header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
// // //     headerTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary },
// // //     list: { padding: 20 },
// // //     notifItem: { flexDirection: 'row', backgroundColor: Colors.card_bg, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center' },
// // //     unread: { backgroundColor: '#F0F9FF', borderColor: '#BAE6FD' },
// // //     icon: { marginRight: 16, alignSelf: 'center' },
// // //     textContainer: { flex: 1 },
// // //     title: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.text_primary },
// // //     body: { fontFamily: 'Inter_400Regular', fontSize: 15, color: Colors.text_secondary, marginTop: 4, lineHeight: 22 },
// // //     date: { fontFamily: 'Inter_500Medium', fontSize: 13, color: Colors.text_secondary, marginTop: 8, opacity: 0.7 },
// // //     emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 100 },
// // //     emptyText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_secondary, marginTop: 16, textAlign: 'center' },
// // // });

// // // FILE: app/notifications.js
// // import React, { useMemo } from 'react';
// // import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
// // import { SafeAreaView } from 'react-native-safe-area-context';
// // import { Colors } from '../constants/Colors';
// // import { Ionicons } from '@expo/vector-icons';
// // import { router, useFocusEffect } from 'expo-router';
// // import { useUserStore } from '../store/useUserStore';
// // import { formatRelative } from 'date-fns';
// // import { useAuth } from '../context/AuthContext';
// // import useAudioFeedback from '../hooks/useAudioFeedback';

// // export default function NotificationsScreen() {
// //     const { user } = useAuth();
// //     const { markAllAsRead, getContactById } = useUserStore();
// //     const { playClickSound } = useAudioFeedback();

// //     useFocusEffect(
// //         React.useCallback(() => {
// //             if (user) {
// //                 markAllAsRead();
// //             }
// //         }, [user])
// //     );

// //     const notifications = useMemo(() => {
// //         if (!user) return [];

// //         const transactionNotifs = (user.transactions || []).map(tx => ({
// //             id: tx.id,
// //             type: 'transaction',
// //             date: new Date(tx.date),
// //             data: tx,
// //             read: tx.read ?? true,
// //         }));

// //         const alertNotifs = (user.alerts || []).map(alert => ({
// //             id: alert.id,
// //             type: 'alert',
// //             date: new Date(alert.date),
// //             data: alert,
// //             read: alert.read ?? true,
// //         }));

// //         return [...transactionNotifs, ...alertNotifs].sort((a, b) => b.date - a.date);
// //     }, [user]);

// //     if (!user) {
// //         return (
// //             <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
// //                 <ActivityIndicator size="large" color={Colors.primary} />
// //             </View>
// //         );
// //     }

// //     const renderItem = ({ item }) => {
// //         if (item.type === 'transaction') {
// //             const tx = item.data;
// //             const isReceived = tx.type === 'received' || tx.type === 'top-up';
// //             const contact = getContactById(tx.contactId);
// //             const title = isReceived ? "Money Received" : "Money Sent";
// //             const body = isReceived 
// //                 ? `From ${contact?.name || 'System'}: ${tx.amount.toLocaleString()} NTD$`
// //                 : `To ${contact?.name}: ${tx.amount.toLocaleString()} NTD$`;
            
// //             return (
// //                 <TouchableOpacity 
// //                     style={[styles.notifItem, item.read === false && styles.unread]} 
// //                     onPress={() => {
// //                         playClickSound();
// //                         router.push({ pathname: '/transaction-detail', params: { transactionId: tx.id } });
// //                     }}
// //                 >
// //                     <Ionicons name={isReceived ? "arrow-down-circle" : "arrow-up-circle"} size={32} color={isReceived ? Colors.green : Colors.red} style={styles.icon} />
// //                     <View style={styles.textContainer}>
// //                         <Text style={styles.title}>{title}</Text>
// //                         <Text style={styles.body}>{body}</Text>
// //                         <Text style={styles.date}>{formatRelative(item.date, new Date())}</Text>
// //                     </View>
// //                     <Ionicons name="chevron-forward" size={22} color={Colors.text_secondary} />
// //                 </TouchableOpacity>
// //             );
// //         }

// //         if (item.type === 'alert') {
// //             const alert = item.data;
// //             return (
// //                 <View style={[styles.notifItem, item.read === false && styles.unread]}>
// //                     <Ionicons name="shield-half-outline" size={32} color="#F59E0B" style={styles.icon} />
// //                     <View style={styles.textContainer}>
// //                         <Text style={styles.title}>Guardian Alert</Text>
// //                         <Text style={styles.body}>{alert.message}</Text>
// //                         <Text style={styles.date}>{formatRelative(item.date, new Date())}</Text>
// //                     </View>
// //                 </View>
// //             );
// //         }
// //         return null;
// //     };

// //     return (
// //         <SafeAreaView style={styles.container} edges={['top']}>
// //             <View style={styles.header}>
// //                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// //                     <Ionicons name="chevron-back" size={40} color={Colors.primary} />
// //                     <Text style={styles.backButtonText}>Back</Text>
// //                 </TouchableOpacity>
// //             </View>
// //             <FlatList
// //                 data={notifications}
// //                 renderItem={renderItem}
// //                 keyExtractor={item => item.id}
// //                 contentContainerStyle={styles.list}
// //                 ListHeaderComponent={<Text style={styles.pageTitle}>Notifications</Text>}
// //                 ListEmptyComponent={
// //                     <View style={styles.emptyContainer}>
// //                         <Ionicons name="notifications-off-outline" size={60} color={Colors.text_secondary} />
// //                         <Text style={styles.emptyText}>You have no notifications.</Text>
// //                     </View>
// //                 }
// //             />
// //         </SafeAreaView>
// //     );
// // }

// // const styles = StyleSheet.create({
// //     container: { flex: 1, backgroundColor: Colors.background },
// //     header: { paddingHorizontal: 10, paddingVertical: 12 },
// //     backButton: { flexDirection: 'row', alignItems: 'center' },
// //     backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
// //     pageTitle: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, textAlign: 'center', marginBottom: 20 },
// //     list: { padding: 20, flexGrow: 1 },
// //     notifItem: { flexDirection: 'row', backgroundColor: Colors.card_bg, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center' },
// //     unread: { backgroundColor: '#F0F9FF', borderColor: '#BAE6FD' },
// //     icon: { marginRight: 16, alignSelf: 'center' },
// //     textContainer: { flex: 1 },
// //     title: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.text_primary },
// //     body: { fontFamily: 'Inter_400Regular', fontSize: 15, color: Colors.text_secondary, marginTop: 4, lineHeight: 22 },
// //     date: { fontFamily: 'Inter_500Medium', fontSize: 13, color: Colors.text_secondary, marginTop: 8, opacity: 0.7 },
// //     emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 100 },
// //     emptyText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_secondary, marginTop: 16, textAlign: 'center' },
// // });

// import React, { useMemo } from 'react';
// import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router, useFocusEffect } from 'expo-router';
// import { useUserStore } from '../store/useUserStore';
// import { formatRelative } from 'date-fns';
// import { useAuth } from '../context/AuthContext';
// import useAudioFeedback from '../hooks/useAudioFeedback';

// export default function NotificationsScreen() {
//  const { user } = useAuth();
//  const { markAllAsRead, getContactById } = useUserStore();
//  const { playClickSound } = useAudioFeedback();

//  useFocusEffect(
//  React.useCallback(() => {
//  if (user) {
//  markAllAsRead();
//  }
//  }, [user])
//  );

//  const notifications = useMemo(() => {
//  if (!user) return [];

//  const transactionNotifs = (user.transactions || []).map(tx => ({
//  id: tx.id,
//  type: 'transaction',
//  date: new Date(tx.date),
//  data: tx,
//  read: tx.read ?? true,
//  }));

//  const alertNotifs = (user.alerts || []).map(alert => ({
//  id: alert.id,
//  type: 'alert',
//  date: new Date(alert.date),
//  data: alert,
//  read: alert.read ?? true,
//  }));

//  return [...transactionNotifs, ...alertNotifs].sort((a, b) => b.date - a.date);
//  }, [user]);

//  if (!user) {
//  return (
//  <View style={styles.loadingContainer}>
//  <ActivityIndicator size="large" color={Colors.primary} />
//  </View>
//  );
//  }

//  const renderItem = ({ item }) => {
//  if (item.type === 'transaction') {
//  const tx = item.data;
//  const isReceived = tx.type === 'received' || tx.type === 'top-up';
//  const contact = getContactById(tx.contactId);
//  const title = isReceived ? "Money Received" : "Money Sent";
//  const body = isReceived 
//  	? `From ${contact?.name || 'System'}: ${tx.amount.toLocaleString()} NTD$`
//  	: `To ${contact?.name}: ${tx.amount.toLocaleString()} NTD$`;
 
//  return (
//  	<TouchableOpacity 
//  		style={[styles.notifItem, styles.shadow, item.read === false && styles.unread]} 
//  		onPress={() => {
//  			playClickSound();
//  			router.push({ pathname: '/transaction-detail', params: { transactionId: tx.id } });
//  		}}
//  	>
//  		<View style={styles.iconContainer}>
//  			<Ionicons name={isReceived ? "arrow-down" : "arrow-up"} size={28} color={isReceived ? Colors.primary : Colors.red} />
//  		</View>
//  		<View style={styles.textContainer}>
//  			<Text style={styles.title}>{title}</Text>
//  			<Text style={styles.body}>{body}</Text>
//  			<Text style={styles.date}>{formatRelative(item.date, new Date())}</Text>
//  		</View>
//  		<Ionicons name="chevron-forward" size={24} color={Colors.text_secondary} />
//  	</TouchableOpacity>
//  );
//  }

//  if (item.type === 'alert') {
//  const alert = item.data;
//  return (
//  	<View style={[styles.notifItem, styles.shadow, item.read === false && styles.unread]}>
//  		<View style={[styles.iconContainer, { backgroundColor: '#FFFBEB' }]}>
//  			<Ionicons name="shield-half-outline" size={28} color="#F59E0B" />
//  		</View>
//  		<View style={styles.textContainer}>
//  			<Text style={styles.title}>Guardian Alert</Text>
//  			<Text style={styles.body}>{alert.message}</Text>
//  			<Text style={styles.date}>{formatRelative(item.date, new Date())}</Text>
//  		</View>
//  	</View>
//  );
//  }
//  return null;
//  };

//  return (
//  <SafeAreaView style={styles.container} edges={['top']}>
//  	<View style={styles.header}>
//  		<TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//  			<Ionicons name="chevron-back" size={40} color={Colors.primary} />
//  			<Text style={styles.backButtonText}>Back</Text>
//  		</TouchableOpacity>
//  	</View>
//  	<FlatList
//  		data={notifications}
//  		renderItem={renderItem}
//  		keyExtractor={item => item.id}
//  		contentContainerStyle={styles.list}
//  		ListHeaderComponent={<Text style={styles.pageTitle}>Notifications</Text>}
//  		ListEmptyComponent={
//  			<View style={styles.emptyContainer}>
//  				<Ionicons name="notifications-off-outline" size={80} color={Colors.text_secondary} />
//  				<Text style={styles.emptyText}>You have no notifications yet.</Text>
//  			</View>
//  		}
//  	/>
//  </SafeAreaView>
//  );
// }

// const styles = StyleSheet.create({
//  container: { flex: 1, backgroundColor: Colors.background },
//  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//  header: { paddingHorizontal: 10, paddingVertical: 12, alignSelf: 'flex-start' },
//  backButton: { flexDirection: 'row', alignItems: 'center' },
//  backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
//  pageTitle: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, textAlign: 'center', marginBottom: 20 },
//  list: { paddingHorizontal: 20, paddingBottom: 20 },
//  notifItem: { 
//  	flexDirection: 'row', 
//  	backgroundColor: Colors.card_bg, 
//  	borderRadius: 20, 
//  	padding: 16, 
//  	marginBottom: 16, 
//  	alignItems: 'center' 
//  },
//  unread: { 
//  	backgroundColor: '#F0F9FF', 
//  	borderWidth: 1, 
//  	borderColor: '#BAE6FD' 
//  },
//  iconContainer: {
//  	width: 56,
//  	height: 56,
//  	borderRadius: 28,
//  	justifyContent: 'center',
//  	alignItems: 'center',
//  	backgroundColor: '#F3F4F6',
//  	marginRight: 16,
//  },
//  textContainer: { flex: 1 },
//  title: { fontFamily: 'Inter_700Bold', fontSize: 18, color: Colors.text_primary, marginBottom: 2 },
//  body: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_secondary, lineHeight: 24 },
//  date: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_secondary, marginTop: 6, opacity: 0.8 },
//  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: '30%' },
//  emptyText: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_secondary, marginTop: 16, textAlign: 'center' },
//  shadow: { 
//  	shadowColor: "#000", 
//  	shadowOffset: { width: 0, height: 2 }, 
//  	shadowOpacity: 0.1, 
//  	shadowRadius: 3.84, 
//  	elevation: 5 
//  },
// });

import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useUserStore } from '../store/useUserStore';
import { formatRelative } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import useAudioFeedback from '../hooks/useAudioFeedback';

export default function NotificationsScreen() {
  const { user } = useAuth();
  const { markAllAsRead, getContactById } = useUserStore();
  const { playClickSound } = useAudioFeedback();

  useFocusEffect(
    React.useCallback(() => {
      if (user) {
        markAllAsRead();
      }
    }, [user])
  );

  const notifications = useMemo(() => {
    if (!user) return [];

    const transactionNotifs = (user.transactions || []).map(tx => ({
      id: tx.id,
      type: 'transaction',
      date: new Date(tx.date),
      data: tx,
      read: tx.read ?? true,
    }));

    const alertNotifs = (user.alerts || []).map(alert => ({
      id: alert.id,
      type: 'alert',
      date: new Date(alert.date),
      data: alert,
      read: alert.read ?? true,
    }));

    return [...transactionNotifs, ...alertNotifs].sort((a, b) => b.date - a.date);
  }, [user]);

  if (!user) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  const renderItem = ({ item }) => {
    if (item.type === 'transaction') {
      const tx = item.data;
      const isReceived = tx.type === 'received' || tx.type === 'top-up';
      const contact = getContactById(tx.contactId);
      const title = isReceived ? "Money Received" : "Money Sent";
      const body = isReceived 
      	? `From ${contact?.name || 'System'}: ${tx.amount.toLocaleString()} NTD$`
      	: `To ${contact?.name}: ${tx.amount.toLocaleString()} NTD$`;
      
      return (
      	<TouchableOpacity 
      		style={[styles.notifItem, styles.shadow, item.read === false && styles.unread]} 
      		onPress={() => {
      			playClickSound();
      			router.push({ pathname: '/transaction-detail', params: { transactionId: tx.id } });
      		}}
      	>
      		<Ionicons name={isReceived ? "arrow-down-circle" : "arrow-up-circle"} size={36} color={isReceived ? Colors.highlight : Colors.red} style={styles.icon} />
      		<View style={styles.textContainer}>
      			<Text style={styles.title}>{title}</Text>
      			<Text style={styles.body}>{body}</Text>
      			<Text style={styles.date}>{formatRelative(item.date, new Date())}</Text>
      		</View>
      		<Ionicons name="chevron-forward" size={24} color={Colors.text_on_dark} style={{ opacity: 0.7 }}/>
      	</TouchableOpacity>
      );
    }

    if (item.type === 'alert') {
      const alert = item.data;
      return (
      	<View style={[styles.notifItem, styles.shadow, item.read === false && styles.unread]}>
      		<Ionicons name="shield-half-outline" size={36} color={Colors.highlight} style={styles.icon} />
      		<View style={styles.textContainer}>
      			<Text style={styles.title}>Guardian Alert</Text>
      			<Text style={styles.body}>{alert.message}</Text>
      			<Text style={styles.date}>{formatRelative(item.date, new Date())}</Text>
      		</View>
      	</View>
      );
    }
    return null;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
    	<View style={styles.header}>
    		<TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
    			<Ionicons name="chevron-back" size={40} color={Colors.primary} />
    			<Text style={styles.backButtonText}>Back</Text>
    		</TouchableOpacity>
    	</View>
    	<FlatList
    		data={notifications}
    		renderItem={renderItem}
    		keyExtractor={item => item.id}
    		contentContainerStyle={styles.list}
    		ListHeaderComponent={<Text style={styles.pageTitle}>Notifications</Text>}
    		ListEmptyComponent={
    			<View style={styles.emptyContainer}>
    				<Ionicons name="notifications-off-outline" size={80} color={Colors.text_secondary} />
    				<Text style={styles.emptyText}>You have no notifications yet.</Text>
    			</View>
    		}
    	/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { paddingHorizontal: 10, paddingVertical: 12, alignSelf: 'flex-start' },
  backButton: { flexDirection: 'row', alignItems: 'center' },
  backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
  pageTitle: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, textAlign: 'center', marginBottom: 20 },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  notifItem: { 
  	flexDirection: 'row', 
  	backgroundColor: Colors.primary, 
  	borderRadius: 20, 
  	padding: 20, 
  	marginBottom: 16, 
  	alignItems: 'center' 
  },
  unread: { 
  	backgroundColor: Colors.secondary, 
  },
  icon: { 
  	marginRight: 16, 
  },
  textContainer: { flex: 1 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 18, color: Colors.text_on_dark, marginBottom: 2 },
  body: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_on_dark, opacity: 0.9, lineHeight: 24 },
  date: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_on_dark, marginTop: 6, opacity: 0.7 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: '30%' },
  emptyText: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_secondary, marginTop: 16, textAlign: 'center' },
  shadow: { 
  	shadowColor: "#000", 
  	shadowOffset: { width: 0, height: 4 }, 
  	shadowOpacity: 0.2, 
  	shadowRadius: 5, 
  	elevation: 8 
  },
});