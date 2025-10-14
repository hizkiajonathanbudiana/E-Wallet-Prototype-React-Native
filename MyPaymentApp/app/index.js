// // import React, { useState } from 'react';
// // import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView, Platform } from 'react-native';
// // import { SafeAreaView } from 'react-native-safe-area-context';
// // import { Colors } from '../constants/Colors';
// // import { useUserStore } from '../store/useUserStore';
// // import { Ionicons } from '@expo/vector-icons';
// // import { router } from 'expo-router';
// // import useAudioFeedback from '../hooks/useAudioFeedback';
// // import { Image } from 'expo-image';
// // import { useAuth } from '../context/AuthContext';
// // import MenuModal from '../components/MenuModal';

// // const features = [
// //     { name: 'QR Pay', icon: 'qr-code-outline', path: '/scan' },
// //     { name: 'Transfer', icon: 'swap-horizontal-outline', path: '/(transaction)/transfer' },
// //     { name: 'Top Up', icon: 'add-circle-outline', path: '/top-up-method' },
// //     { name: 'History', icon: 'receipt-outline', path: '/history' },
// //     { name: 'Profile', icon: 'person-circle-outline', path: '/profile' },
// //     { name: 'Need Help?', icon: 'help-circle-outline', path: '/tutorial' },
// // ];

// // export default function HomeScreen() {
// //     const { user } = useAuth();
// //     const getUnreadCount = useUserStore((state) => state.getUnreadCount);
// //     const { playClickSound } = useAudioFeedback();
// //     const [isMenuVisible, setMenuVisible] = useState(false);

// //     if (!user) {
// //         return ( <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View> );
// //     }
    
// //     const unreadCount = getUnreadCount();
    
// //     const Avatar = ({ source, name, style, textStyle }) => (
// //         <View style={style}>
// //             {source ? (
// //                 <Image source={source} style={styles.avatarImage} contentFit="cover" />
// //             ) : (
// //                 <Text style={textStyle}>{name.charAt(0)}</Text>
// //             )}
// //         </View>
// //     );

// //     const FeatureButton = ({ icon, text, onPress }) => (
// //         <TouchableOpacity style={[styles.featureButton, styles.shadow]} onPress={() => { playClickSound(); onPress(); }}>
// //             <Ionicons name={icon} size={56} color={Colors.text_on_dark} />
// //             <Text style={styles.featureButtonText}>{text}</Text>
// //         </TouchableOpacity>
// //     );

// //     return (
// //         <SafeAreaView style={styles.container} edges={['top']}>
// //             <MenuModal visible={isMenuVisible} onClose={() => setMenuVisible(false)} />
// //             <View style={styles.header}>
// //                 <TouchableOpacity style={styles.headerButton} onPress={() => { playClickSound(); setMenuVisible(true); }}>
// //                     <Ionicons name="menu" size={36} color={Colors.text_on_dark} />
// //                 </TouchableOpacity>
// //                 <View style={styles.headerRight}>
// //                     <TouchableOpacity style={styles.headerButton} onPress={() => { playClickSound(); router.push('/notifications'); }}>
// //                         <Ionicons name="notifications-outline" size={32} color={Colors.text_on_dark} />
// //                         {unreadCount > 0 && <View style={styles.notifBadge} />}
// //                     </TouchableOpacity>
// //                     <TouchableOpacity style={{ marginLeft: 10 }} onPress={() => { playClickSound(); router.push('/profile'); }}>
// //                         <Avatar source={user.profilePicture} name={user.name} style={styles.profileIcon} textStyle={styles.initialsText} />
// //                     </TouchableOpacity>
// //                 </View>
// //             </View>

// //             <ScrollView contentContainerStyle={styles.scrollContent}>
// //                 <View style={[styles.balanceCard, styles.shadow]}>
// //                     <View>
// //                         <Text style={styles.balanceLabel}>CURRENT BALANCE</Text>
// //                         <Text style={styles.balanceAmount}>{user.balance.toLocaleString()} <Text style={styles.currency}>NTD$</Text></Text>
// //                     </View>
// //                     <TouchableOpacity style={[styles.walletLink, styles.shadow]} onPress={() => { playClickSound(); router.push('/wallet'); }}>
// //                         <Text style={styles.walletLinkText}>Wallet</Text>
// //                         <Ionicons name="chevron-forward" size={28} color={Colors.text_primary} />
// //                     </TouchableOpacity>
// //                 </View>

// //                 <View style={styles.featuresGrid}>
// //                     {features.map((feature) => (
// //                         <FeatureButton 
// //                             key={feature.name}
// //                             icon={feature.icon}
// //                             text={feature.name}
// //                             onPress={() => router.push(feature.path)}
// //                         />
// //                     ))}
// //                 </View>
// //             </ScrollView>
// //         </SafeAreaView>
// //     );
// // }

// // const styles = StyleSheet.create({
// //     loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
// //     container: { flex: 1, backgroundColor: Colors.background },
// //     header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 10 },
// //     headerRight: { flexDirection: 'row', alignItems: 'center' },
// //     headerButton: {
// //         width: 56,
// //         height: 56,
// //         borderRadius: 28,
// //         backgroundColor: Colors.primary,
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //     },
// //     notifBadge: {
// //         position: 'absolute',
// //         top: 10,
// //         right: 10,
// //         width: 12,
// //         height: 12,
// //         borderRadius: 6,
// //         backgroundColor: Colors.red,
// //         borderColor: Colors.primary,
// //         borderWidth: 1.5,
// //     },
// //     profileIcon: {
// //         width: 56,
// //         height: 56,
// //         borderRadius: 28,
// //         backgroundColor: Colors.secondary,
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         overflow: 'hidden',
// //         borderWidth: 2,
// //         borderColor: Colors.primary,
// //     },
// //     avatarImage: { width: '100%', height: '100%' },
// //     initialsText: { fontFamily: 'Inter_600SemiBold', fontSize: 24, color: Colors.text_on_dark },
// //     scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
// //     balanceCard: {
// //         backgroundColor: Colors.primary,
// //         borderRadius: 32,
// //         padding: 24,
// //         marginVertical: 10,
// //     },
// //     balanceLabel: { 
// //         fontFamily: 'Inter_600SemiBold', 
// //         fontSize: 20,
// //         color: Colors.text_on_dark, 
// //         letterSpacing: 1, 
// //         opacity: 0.8 
// //     },
// //     balanceAmount: { 
// //         fontFamily: 'Inter_700Bold', 
// //         fontSize: 48, 
// //         color: Colors.text_on_dark, 
// //         marginTop: 4 
// //     },
// //     currency: { 
// //         fontFamily: 'Inter_500Medium', 
// //         fontSize: 24 
// //     },
// //     walletLink: {
// //         flexDirection: 'row',
// //         alignItems: 'center',
// //         marginTop: 20,
// //         backgroundColor: Colors.highlight,
// //         borderRadius: 16,
// //         paddingVertical: 16,
// //         paddingHorizontal: 20
// //     },
// //     walletLinkText: { 
// //         fontFamily: 'Inter_600SemiBold', 
// //         fontSize: 22, 
// //         color: Colors.text_primary, 
// //         flex: 1 
// //     },
// //     featuresGrid: {
// //         flexDirection: 'row',
// //         flexWrap: 'wrap',
// //         justifyContent: 'space-between',
// //         marginTop: 20
// //     },
// //     featureButton: {
// //         width: '48%',
// //         aspectRatio: 1,
// //         backgroundColor: Colors.primary,
// //         borderRadius: 24,
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         marginBottom: 16,
// //     },
// //     featureButtonText: {
// //         fontFamily: 'Inter_600SemiBold',
// //         fontSize: 22,
// //         color: Colors.text_on_dark,
// //         marginTop: 12,
// //         textAlign: 'center',
// //         paddingHorizontal: 5,
// //     },
// //     shadow: { 
// //         shadowColor: "#000", 
// //         shadowOffset: { width: 0, height: 2 }, 
// //         shadowOpacity: 0.23, 
// //         shadowRadius: 2.62, 
// //         elevation: 4, 
// //     },
// // });

// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { useUserStore } from '../store/useUserStore';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import useAudioFeedback from '../hooks/useAudioFeedback';
// import { Image } from 'expo-image';
// import { useAuth } from '../context/AuthContext';
// import MenuModal from '../components/MenuModal';

// const features = [
//  { name: 'QR Pay', icon: 'qr-code-outline', path: '/scan' },
//  { name: 'Transfer', icon: 'swap-horizontal-outline', path: '/(transaction)/transfer' },
//  { name: 'Top Up', icon: 'add-circle-outline', path: '/top-up-method' },
//  { name: 'History', icon: 'receipt-outline', path: '/history' },
//  { name: 'Profile', icon: 'person-circle-outline', path: '/profile' },
//  { name: 'Need Help?', icon: 'help-circle-outline', path: '/tutorial' },
// ];

// export default function HomeScreen() {
//  const { user } = useAuth();
//  const getUnreadCount = useUserStore((state) => state.getUnreadCount);
//  const { playClickSound } = useAudioFeedback();
//  const [isMenuVisible, setMenuVisible] = React.useState(false);

//  // --- [DEBUG] LOGGING DITAMBAHKAN DI SINI ---
//  console.log('[HOME SCREEN] Current user data:', JSON.stringify(user, null, 2));

//  if (!user) {
//  return ( <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View> );
//  }
 
//  const unreadCount = getUnreadCount();
 
//  const Avatar = ({ source, name, style, textStyle }) => (
//  <View style={style}>
//  {source ? (
//  <Image source={source} style={styles.avatarImage} contentFit="cover" />
//  ) : (
//  <Text style={textStyle}>{name.charAt(0)}</Text>
//  )}
//  </View>
//  );

//  const FeatureButton = ({ icon, text, onPress }) => (
//  <TouchableOpacity style={[styles.featureButton, styles.shadow]} onPress={() => { playClickSound(); onPress(); }}>
//  <Ionicons name={icon} size={56} color={Colors.text_on_dark} />
//  <Text style={styles.featureButtonText}>{text}</Text>
//  </TouchableOpacity>
//  );

//  return (
//  <SafeAreaView style={styles.container} edges={['top']}>
//  <MenuModal visible={isMenuVisible} onClose={() => setMenuVisible(false)} />
//  <View style={styles.header}>
//  <TouchableOpacity style={styles.headerButton} onPress={() => { playClickSound(); setMenuVisible(true); }}>
//  <Ionicons name="menu" size={36} color={Colors.text_on_dark} />
//  </TouchableOpacity>
//  <View style={styles.headerRight}>
//  <TouchableOpacity style={styles.headerButton} onPress={() => { playClickSound(); router.push('/notifications'); }}>
//  <Ionicons name="notifications-outline" size={32} color={Colors.text_on_dark} />
//  {unreadCount > 0 && <View style={styles.notifBadge} />}
//  </TouchableOpacity>
//  <TouchableOpacity style={{ marginLeft: 10 }} onPress={() => { playClickSound(); router.push('/profile'); }}>
//  <Avatar source={user.profilePicture} name={user.name} style={styles.profileIcon} textStyle={styles.initialsText} />
//  </TouchableOpacity>
//  </View>
//  </View>

//  <ScrollView contentContainerStyle={styles.scrollContent}>
//  <View style={[styles.balanceCard, styles.shadow]}>
//  <View>
//  <Text style={styles.balanceLabel}>CURRENT BALANCE</Text>
//  <Text style={styles.balanceAmount}>{user.balance.toLocaleString()} <Text style={styles.currency}>NTD$</Text></Text>
//  </View>
//  <TouchableOpacity style={[styles.walletLink, styles.shadow]} onPress={() => { playClickSound(); router.push('/wallet'); }}>
//  <Text style={styles.walletLinkText}>Wallet</Text>
//  <Ionicons name="chevron-forward" size={28} color={Colors.text_primary} />
//  </TouchableOpacity>
//  </View>

//  <View style={styles.featuresGrid}>
//  {features.map((feature) => (
//  <FeatureButton 
//  key={feature.name}
//  icon={feature.icon}
//  text={feature.name}
//  onPress={() => router.push(feature.path)}
//  />
//  ))}
//  </View>
//  </ScrollView>
//  </SafeAreaView>
//  );
// }

// const styles = StyleSheet.create({
//  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
//  container: { flex: 1, backgroundColor: Colors.background },
//  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 10 },
//  headerRight: { flexDirection: 'row', alignItems: 'center' },
//  headerButton: {
//  width: 56,
//  height: 56,
//  borderRadius: 28,
//  backgroundColor: Colors.primary,
//  justifyContent: 'center',
//  alignItems: 'center',
//  },
//  notifBadge: {
//  position: 'absolute',
//  top: 10,
//  right: 10,
//  width: 12,
//  height: 12,
//  borderRadius: 6,
//  backgroundColor: Colors.red,
//  borderColor: Colors.primary,
//  borderWidth: 1.5,
//  },
//  profileIcon: {
//  width: 56,
//  height: 56,
//  borderRadius: 28,
//  backgroundColor: Colors.secondary,
//  justifyContent: 'center',
//  alignItems: 'center',
//  overflow: 'hidden',
//  borderWidth: 2,
//  borderColor: Colors.primary,
//  },
//  avatarImage: { width: '100%', height: '100%' },
//  initialsText: { fontFamily: 'Inter_600SemiBold', fontSize: 24, color: Colors.text_on_dark },
//  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
//  balanceCard: {
//  backgroundColor: Colors.primary,
//  borderRadius: 32,
//  padding: 24,
//  marginVertical: 10,
//  },
//  balanceLabel: { 
//  fontFamily: 'Inter_600SemiBold', 
//  fontSize: 20,
//  color: Colors.text_on_dark, 
//  letterSpacing: 1, 
//  opacity: 0.8 
//  },
//  balanceAmount: { 
//  fontFamily: 'Inter_700Bold', 
//  fontSize: 48, 
//  color: Colors.text_on_dark, 
//  marginTop: 4 
//  },
//  currency: { 
//  fontFamily: 'Inter_500Medium', 
//  fontSize: 24 
//  },
//  walletLink: {
//  flexDirection: 'row',
//  alignItems: 'center',
//  marginTop: 20,
//  backgroundColor: Colors.highlight,
//  borderRadius: 16,
//  paddingVertical: 16,
//  paddingHorizontal: 20
//  },
//  walletLinkText: { 
//  fontFamily: 'Inter_600SemiBold', 
//  fontSize: 22, 
//  color: Colors.text_primary, 
//  flex: 1 
//  },
//  featuresGrid: {
//  flexDirection: 'row',
//  flexWrap: 'wrap',
//  justifyContent: 'space-between',
//  marginTop: 20
//  },
//  featureButton: {
//  width: '48%',
//  aspectRatio: 1,
//  backgroundColor: Colors.primary,
//  borderRadius: 24,
//  justifyContent: 'center',
//  alignItems: 'center',
//  marginBottom: 16,
//  },
//  featureButtonText: {
//  fontFamily: 'Inter_600SemiBold',
//  fontSize: 22,
//  color: Colors.text_on_dark,
//  marginTop: 12,
//  textAlign: 'center',
//  paddingHorizontal: 5,
//  },
//  shadow: { 
//  shadowColor: "#000", 
//  shadowOffset: { width: 0, height: 2 }, 
//  shadowOpacity: 0.23, 
//  shadowRadius: 2.62, 
//  elevation: 4, 
//  },
// });

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { useUserStore } from '../store/useUserStore';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { Image } from 'expo-image';
import { useAuth } from '../context/AuthContext';
import MenuModal from '../components/MenuModal';

const features = [
 { name: 'QR Pay', icon: 'qr-code-outline', path: '/scan' },
 { name: 'Transfer', icon: 'swap-horizontal-outline', path: '/(transaction)/transfer' },
 { name: 'Top Up', icon: 'add-circle-outline', path: '/top-up-method' },
 { name: 'History', icon: 'receipt-outline', path: '/history' },
 { name: 'Profile', icon: 'person-circle-outline', path: '/profile' },
 { name: 'Need Help?', icon: 'help-circle-outline', path: '/tutorial' },
];

export default function HomeScreen() {
 const { user } = useAuth();
 const getUnreadCount = useUserStore((state) => state.getUnreadCount);
 const { playClickSound } = useAudioFeedback();
 const [isMenuVisible, setMenuVisible] = React.useState(false);

 if (!user) {
 return ( <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View> );
 }
 
 const unreadCount = getUnreadCount();
 
 // --- KOMPONEN AVATAR DENGAN LOGGING ---
 const Avatar = ({ source, name, style, textStyle }) => {
 	console.log(`[AVATAR DEBUG] Merender avatar untuk '${name}'. Menerima source:`, source);
 	
 	return (
 <View style={style}>
 	{source ? (
 		<Image
 			source={source}
 			style={styles.avatarImage}
 			contentFit="cover"
 			// Nonaktifkan cache untuk memastikan gambar selalu di-download ulang saat debug
 			cachePolicy={'none'} 
 			onLoad={() => console.log(`✅ [AVATAR DEBUG] SUKSES memuat gambar untuk '${name}'.`)}
 			onError={(e) => console.error(`❌ [AVATAR DEBUG] GAGAL memuat gambar untuk '${name}'. Error:`, e.error)}
 		/>
 	) : (
 		<Text style={textStyle}>{name ? name.charAt(0) : '?'}</Text>
 	)}
 </View>
 	);
 };

 const FeatureButton = ({ icon, text, onPress }) => (
 <TouchableOpacity style={[styles.featureButton, styles.shadow]} onPress={() => { playClickSound(); onPress(); }}>
 <Ionicons name={icon} size={56} color={Colors.text_on_dark} />
 <Text style={styles.featureButtonText}>{text}</Text>
 </TouchableOpacity>
 );

 return (
 <SafeAreaView style={styles.container} edges={['top']}>
 <MenuModal visible={isMenuVisible} onClose={() => setMenuVisible(false)} />
 <View style={styles.header}>
 <TouchableOpacity style={styles.headerButton} onPress={() => { playClickSound(); setMenuVisible(true); }}>
 <Ionicons name="menu" size={36} color={Colors.text_on_dark} />
 </TouchableOpacity>
 <View style={styles.headerRight}>
 <TouchableOpacity style={styles.headerButton} onPress={() => { playClickSound(); router.push('/notifications'); }}>
 <Ionicons name="notifications-outline" size={32} color={Colors.text_on_dark} />
 {unreadCount > 0 && <View style={styles.notifBadge} />}
 </TouchableOpacity>
 <TouchableOpacity style={{ marginLeft: 10 }} onPress={() => { playClickSound(); router.push('/profile'); }}>
 <Avatar source={user.profilePicture} name={user.name} style={styles.profileIcon} textStyle={styles.initialsText} />
 </TouchableOpacity>
 </View>
 </View>

 <ScrollView contentContainerStyle={styles.scrollContent}>
 <View style={[styles.balanceCard, styles.shadow]}>
 <View>
 <Text style={styles.balanceLabel}>CURRENT BALANCE</Text>
 <Text style={styles.balanceAmount}>{user.balance.toLocaleString()} <Text style={styles.currency}>NTD$</Text></Text>
 </View>
 <TouchableOpacity style={[styles.walletLink, styles.shadow]} onPress={() => { playClickSound(); router.push('/wallet'); }}>
 <Text style={styles.walletLinkText}>Wallet</Text>
 <Ionicons name="chevron-forward" size={28} color={Colors.text_primary} />
 </TouchableOpacity>
 </View>

 <View style={styles.featuresGrid}>
 {features.map((feature) => (
 <FeatureButton 
 key={feature.name}
 icon={feature.icon}
 text={feature.name}
 onPress={() => router.push(feature.path)}
 />
 ))}
 </View>
 </ScrollView>
 </SafeAreaView>
 );
}

const styles = StyleSheet.create({
 loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
 container: { flex: 1, backgroundColor: Colors.background },
 header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 10 },
 headerRight: { flexDirection: 'row', alignItems: 'center' },
 headerButton: {
 width: 56,
 height: 56,
 borderRadius: 28,
 backgroundColor: Colors.primary,
 justifyContent: 'center',
 alignItems: 'center',
 },
 notifBadge: {
 position: 'absolute',
 top: 10,
 right: 10,
 width: 12,
 height: 12,
 borderRadius: 6,
 backgroundColor: Colors.red,
 borderColor: Colors.primary,
 borderWidth: 1.5,
 },
 profileIcon: {
 width: 56,
 height: 56,
 borderRadius: 28,
 backgroundColor: Colors.secondary,
 justifyContent: 'center',
 alignItems: 'center',
 overflow: 'hidden',
 borderWidth: 2,
 borderColor: Colors.primary,
 },
 avatarImage: { width: '100%', height: '100%' },
 initialsText: { fontFamily: 'Inter_600SemiBold', fontSize: 24, color: Colors.text_on_dark },
 scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
 balanceCard: {
 backgroundColor: Colors.primary,
 borderRadius: 32,
 padding: 24,
 marginVertical: 10,
 },
 balanceLabel: { 
 fontFamily: 'Inter_600SemiBold', 
 fontSize: 20,
 color: Colors.text_on_dark, 
 letterSpacing: 1, 
 opacity: 0.8 
 },
 balanceAmount: { 
 fontFamily: 'Inter_700Bold', 
 fontSize: 48, 
 color: Colors.text_on_dark, 
 marginTop: 4 
 },
 currency: { 
 fontFamily: 'Inter_500Medium', 
 fontSize: 24 
 },
 walletLink: {
 flexDirection: 'row',
 alignItems: 'center',
 marginTop: 20,
 backgroundColor: Colors.highlight,
 borderRadius: 16,
 paddingVertical: 16,
 paddingHorizontal: 20
 },
 walletLinkText: { 
 fontFamily: 'Inter_600SemiBold', 
 fontSize: 22, 
 color: Colors.text_primary, 
 flex: 1 
 },
 featuresGrid: {
 flexDirection: 'row',
 flexWrap: 'wrap',
 justifyContent: 'space-between',
 marginTop: 20
 },
 featureButton: {
 width: '48%',
 aspectRatio: 1,
 backgroundColor: Colors.primary,
 borderRadius: 24,
 justifyContent: 'center',
 alignItems: 'center',
 marginBottom: 16,
 },
 featureButtonText: {
 fontFamily: 'Inter_600SemiBold',
 fontSize: 22,
 color: Colors.text_on_dark,
 marginTop: 12,
 textAlign: 'center',
 paddingHorizontal: 5,
 },
 shadow: { 
 shadowColor: "#000", 
 shadowOffset: { width: 0, height: 2 }, 
 shadowOpacity: 0.23, 
 shadowRadius: 2.62, 
 elevation: 4, 
 },
});