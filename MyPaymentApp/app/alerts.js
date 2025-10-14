
// // // FILE: app/alerts.js
// // import React from 'react';
// // import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
// // import { Colors } from '../constants/Colors';
// // import { Ionicons } from '@expo/vector-icons';
// // import { router } from 'expo-router';
// // import { useUserStore } from '../store/useUserStore';
// // import { formatRelative } from 'date-fns';
// // import useAudioFeedback from '../hooks/useAudioFeedback';
// // import { useAuth } from '../context/AuthContext';

// // export default function AlertsScreen() {
// //     const { playClickSound } = useAudioFeedback();
// //     const { user } = useAuth();

// //     if (!user) {
// //         return (
// //             <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
// //                 <ActivityIndicator size="large" />
// //             </View>
// //         );
// //     }

// //     const renderItem = ({ item }) => (
// //         <View style={styles.alertItem}>
// //             <Ionicons name="warning" size={24} color="#F59E0B" style={styles.icon} />
// //             <View style={styles.textContainer}>
// //                 <Text style={styles.message}>{item.message}</Text>
// //                 <Text style={styles.date}>{formatRelative(new Date(item.date), new Date())}</Text>
// //             </View>
// //         </View>
// //     );

// //     return (
// //         <SafeAreaView style={styles.container}>
// //             <View style={styles.header}>
// //                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }}>
// //                     <Ionicons name="chevron-back" size={28} color={Colors.text_primary} />
// //                 </TouchableOpacity>
// //                 <Text style={styles.headerTitle}>Guardian Alerts</Text>
// //                 <View style={{ width: 28 }} />
// //             </View>
// //             <FlatList
// //                 data={user.alerts}
// //                 renderItem={renderItem}
// //                 keyExtractor={item => item.id}
// //                 contentContainerStyle={styles.list}
// //                 ListEmptyComponent={
// //                     <View style={styles.emptyContainer}>
// //                         <Ionicons name="shield-checkmark-outline" size={60} color={Colors.text_secondary} />
// //                         <Text style={styles.emptyText}>No alerts yet. Everything looks good!</Text>
// //                     </View>
// //                 }
// //             />
// //         </SafeAreaView>
// //     );
// // }

// // const styles = StyleSheet.create({
// //     container: { flex: 1, backgroundColor: Colors.background },
// //     header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
// //     headerTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary },
// //     list: { padding: 20 },
// //     alertItem: { flexDirection: 'row', backgroundColor: Colors.card_bg, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#FEEBCB' },
// //     icon: { marginRight: 12, marginTop: 2 },
// //     textContainer: { flex: 1 },
// //     message: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.text_primary, lineHeight: 24 },
// //     date: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_secondary, marginTop: 6 },
// //     emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 100 },
// //     emptyText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_secondary, marginTop: 16, textAlign: 'center' },
// // });

// import React from 'react';
// import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useUserStore } from '../store/useUserStore';
// import { formatRelative } from 'date-fns';
// import useAudioFeedback from '../hooks/useAudioFeedback';
// import { useAuth } from '../context/AuthContext';

// export default function AlertsScreen() {
//   const { playClickSound } = useAudioFeedback();
//   const { user } = useAuth();

//   if (!user) {
//     return (
//       <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//         <ActivityIndicator size="large" />
//       </View>
//     );
//   }

//   const renderItem = ({ item }) => (
//     <View style={styles.alertItem}>
//       <Ionicons name="warning" size={24} color="#F59E0B" style={styles.icon} />
//       <View style={styles.textContainer}>
//         <Text style={styles.message}>{item.message}</Text>
//         <Text style={styles.date}>{formatRelative(new Date(item.date), new Date())}</Text>
//       </View>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container} edges={['top']}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//           <Ionicons name="chevron-back" size={40} color={Colors.primary} />
//           <Text style={styles.backButtonText}>Back</Text>
//         </TouchableOpacity>
//       </View>
//       <FlatList
//         data={user.alerts}
//         renderItem={renderItem}
//         keyExtractor={item => item.id}
//         contentContainerStyle={styles.list}
//         ListHeaderComponent={<Text style={styles.title}>Guardian Alerts</Text>}
//         ListEmptyComponent={
//           <View style={styles.emptyContainer}>
//             <Ionicons name="shield-checkmark-outline" size={60} color={Colors.text_secondary} />
//             <Text style={styles.emptyText}>No alerts yet. Everything looks good!</Text>
//           </View>
//         }
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: Colors.background },
//   header: {
//     paddingHorizontal: 10,
//     paddingVertical: 12,
//     alignSelf: 'flex-start',
//   },
//   backButton: {
//     flexDirection: 'row',
//     alignItems: 'center'
//   },
//   backButtonText: {
//     color: Colors.primary,
//     fontSize: 22,
//     fontFamily: 'Inter_500Medium',
//     marginLeft: -5
//   },
//   title: {
//     fontFamily: 'Inter_700Bold',
//     fontSize: 32,
//     color: Colors.primary,
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   list: { paddingHorizontal: 20 },
//   alertItem: { flexDirection: 'row', backgroundColor: Colors.card_bg, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#FEEBCB' },
//   icon: { marginRight: 12, marginTop: 2 },
//   textContainer: { flex: 1 },
//   message: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.text_primary, lineHeight: 24 },
//   date: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_secondary, marginTop: 6 },
//   emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 100 },
//   emptyText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_secondary, marginTop: 16, textAlign: 'center' },
// });

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useUserStore } from '../store/useUserStore';
import { formatRelative } from 'date-fns';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { useAuth } from '../context/AuthContext';

export default function AlertsScreen() {
const { playClickSound } = useAudioFeedback();
const { user } = useAuth();

if (!user) {
 return (
 <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
  <ActivityIndicator size="large" />
 </View>
 );
}

const renderItem = ({ item }) => (
 <View style={styles.alertItem}>
 <Ionicons name="warning" size={24} color="#F59E0B" style={styles.icon} />
 <View style={styles.textContainer}>
  <Text style={styles.message}>{item.message}</Text>
  <Text style={styles.date}>{formatRelative(new Date(item.date), new Date())}</Text>
 </View>
 </View>
);

return (
 <SafeAreaView style={styles.container} edges={['top']}>
 <View style={styles.header}>
  <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
  <Ionicons name="chevron-back" size={40} color={Colors.primary} />
  <Text style={styles.backButtonText}>Back</Text>
  </TouchableOpacity>
 </View>
 <FlatList
  data={user.alerts}
  renderItem={renderItem}
  keyExtractor={item => item.id}
  contentContainerStyle={styles.list}
  ListHeaderComponent={<Text style={styles.title}>Guardian Alerts</Text>}
  ListEmptyComponent={
  <View style={styles.emptyContainer}>
   <Ionicons name="shield-checkmark-outline" size={60} color={Colors.text_secondary} />
   <Text style={styles.emptyText}>No alerts yet. Everything looks good!</Text>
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
 marginBottom: 20,
},
list: { paddingHorizontal: 20 },
alertItem: { flexDirection: 'row', backgroundColor: Colors.card_bg, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#FEEBCB' },
icon: { marginRight: 12, marginTop: 2 },
textContainer: { flex: 1 },
message: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.text_primary, lineHeight: 24 },
date: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_secondary, marginTop: 6 },
emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 100 },
emptyText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_secondary, marginTop: 16, textAlign: 'center' },
});