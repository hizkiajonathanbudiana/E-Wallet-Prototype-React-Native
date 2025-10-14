// // import React from 'react';
// // import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
// // import { SafeAreaView } from 'react-native-safe-area-context';
// // import { Colors } from '../constants/Colors';
// // import { useUserStore } from '../store/useUserStore';
// // import { router } from 'expo-router';
// // import { Ionicons } from '@expo/vector-icons';
// // import useAudioFeedback from '../hooks/useAudioFeedback';
// // import * as ImagePicker from 'expo-image-picker';
// // import { Image } from 'expo-image';
// // import { useAuth } from '../context/AuthContext';

// // const CLOUDINARY_CLOUD_NAME = 'dffbvex6y';
// // const CLOUDINARY_UPLOAD_PRESET = 'e-wallet';

// // export default function ProfileScreen() {
// //     const { logout, user } = useAuth();
// //     const { users, updateProfilePicture, removeGuardian, respondToGuardianRequest, stopGuarding, _resetState } = useUserStore();
// //     const { playClickSound } = useAudioFeedback();
    
// //     if (!user) {
// //         return ( <View style={styles.loadingContainer}> <ActivityIndicator size="large" color={Colors.primary} /> </View> );
// //     }

// //     const guardianUser = user.guardian?.status === 'approved' ? users[user.guardian.id] : null;
// //     const isGuardianRole = Object.values(users).some(u => u.guardian && u.guardian.id === user.id && u.guardian.status === 'approved');
// //     const guardedAccounts = Object.values(users).filter(u => u.guardian && u.guardian.id === user.id && u.guardian.status === 'approved');

// //     const handleStopGuarding = (ward) => {
// //         Alert.alert(
// //             "Stop Guarding",
// //             `Are you sure you want to stop being the trusted contact for ${ward.name}?`,
// //             [
// //                 { text: "Cancel", style: "cancel" },
// //                 { text: "Confirm", style: "destructive", onPress: () => stopGuarding(ward.id) }
// //             ]
// //         );
// //     };

// //     const handleForceReset = () => { Alert.alert( "Reset App State", "This will clear all transactions and reset data to default. Are you sure?", [ { text: "Cancel", style: "cancel" }, { text: "Reset", style: "destructive", onPress: () => { _resetState(); logout(); }}]); };
// //     const handlePickImage = async () => { playClickSound(); if (!CLOUDINARY_CLOUD_NAME || CLOUDINARY_CLOUD_NAME === 'your_cloud_name') { Alert.alert("Setup Needed", "Please configure your Cloudinary credentials in app/profile.js to enable image uploads."); return; } let result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [1, 1], quality: 0.5, }); if (!result.canceled) { const source = { uri: result.assets[0].uri, type: 'image/jpeg', name: 'profile.jpg' }; const data = new FormData(); data.append('file', source); data.append('upload_preset', CLOUDINARY_UPLOAD_PRESET); data.append('cloud_name', CLOUDINARY_CLOUD_NAME); try { const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, { method: 'POST', body: data, }); const resJson = await response.json(); if (resJson.secure_url) { updateProfilePicture(resJson.secure_url); } else { Alert.alert("Upload Failed", "Could not upload image. Please try again."); } } catch (error) { console.log(error); Alert.alert("Upload Error", "An error occurred while uploading the image."); } } };
// //     const handleLogout = () => { playClickSound(); logout(); };
    
// //     // Helper Component for Avatar with Initials Fallback
// //     const Avatar = ({ source, name, style }) => (
// //         <View style={style}>
// //             {source ? (
// //                 <Image source={source} style={styles.avatarImage} contentFit="cover" />
// //             ) : (
// //                 <Text style={styles.initialsText}>{name.charAt(0)}</Text>
// //             )}
// //         </View>
// //     );

// //     const OptionItem = ({ icon, text, onPress, hasChevron = true }) => (
// //         <TouchableOpacity style={styles.optionItem} onPress={() => { playClickSound(); onPress(); }}>
// //             <Ionicons name={icon} size={24} color={Colors.text_secondary} />
// //             <Text style={styles.optionText}>{text}</Text>
// //             {hasChevron && <Ionicons name="chevron-forward" size={22} color={Colors.text_secondary} />}
// //         </TouchableOpacity>
// //     );

// //     const GuardianRequestSection = () => { if (!user.guardianRequests || user.guardianRequests.length === 0) return null; return ( <View style={styles.section}> <Text style={styles.sectionTitle}>Guardian Requests</Text> {user.guardianRequests.map((req, index) => ( <View key={`${req.fromId}-${index}`} style={styles.requestCard}> <Text style={styles.requestText}><Text style={{fontFamily: 'Inter_600SemiBold'}}>{req.fromName}</Text> wants you to be their Trusted Contact.</Text> <View style={styles.requestActions}> <TouchableOpacity style={styles.rejectButton} onPress={() => respondToGuardianRequest(req.fromId, 'rejected')}> <Text style={styles.rejectButtonText}>Reject</Text> </TouchableOpacity> <TouchableOpacity style={styles.approveButton} onPress={() => respondToGuardianRequest(req.fromId, 'approved')}> <Text style={styles.approveButtonText}>Approve</Text> </TouchableOpacity> </View> </View> ))} </View> ); };
    
// //     const TrustedContactSection = () => { const status = user.guardian?.status; const guardianPendingUser = users[user.guardian?.id]; if (status === 'none') { return <TouchableOpacity style={styles.guardianCard} onPress={() => router.push('/select-guardian')}><Ionicons name="shield-checkmark-outline" size={32} color={Colors.primary} /><Text style={styles.addGuardianText}>Add a Trusted Contact</Text></TouchableOpacity>; } if (status === 'pending' && guardianPendingUser) { return <View style={[styles.guardianCard, styles.pendingCard]}><Text style={styles.pendingText}>Waiting for {guardianPendingUser.name} to approve...</Text><TouchableOpacity onPress={removeGuardian}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity></View>; } if (status === 'approved' && guardianUser) { return <View style={styles.guardianCard}><Avatar source={guardianUser.profilePicture} name={guardianUser.name} style={styles.guardianAvatar} /><View style={{flex: 1}}><Text style={styles.guardianName}>{guardianUser.name}</Text><Text style={styles.guardianStatus}>is your Trusted Contact</Text></View><TouchableOpacity onPress={removeGuardian}><Ionicons name="close-circle" size={24} color={Colors.red} /></TouchableOpacity></View>; } return null; };
    
// //     const GuardedAccountsSection = () => { if (guardedAccounts.length === 0) return null; return ( <View style={styles.section}> <Text style={styles.sectionTitle}>People I'm Guarding</Text> {guardedAccounts.map(ward => ( <View key={ward.id} style={styles.guardianCard}> <Avatar source={ward.profilePicture} name={ward.name} style={styles.guardianAvatar} /> <View style={{ flex: 1 }}> <Text style={styles.guardianName}>{ward.name}</Text> <Text style={styles.guardianStatus}>You are their Trusted Contact</Text> </View> <TouchableOpacity onPress={() => handleStopGuarding(ward)}> <Ionicons name="close-circle" size={24} color={Colors.red} /> </TouchableOpacity> </View> ))} </View> );};

// //     return (
// //         <SafeAreaView style={styles.container}>
// //             <View style={styles.header}>
// //                 <TouchableOpacity onPress={() => router.back()}><Ionicons name="chevron-back" size={28} color={Colors.text_primary} /></TouchableOpacity>
// //                 <Text style={styles.headerTitle}>Profile</Text>
// //                 <View style={{width: 28}} />
// //             </View>
// //             <ScrollView>
// //                 <TouchableOpacity onPress={handlePickImage} style={styles.userInfoSection}>
// //                     <Avatar source={user.profilePicture} name={user.name} style={styles.userInitialsBubble} />
// //                     <Text style={styles.userName}>{user.name}</Text>
// //                     <Text style={styles.userPhone}>{user.phone}</Text>
// //                 </TouchableOpacity>
// //                 <GuardianRequestSection />
// //                 <View style={styles.section}><Text style={styles.sectionTitle}>My Guardian</Text><TrustedContactSection /></View>
// //                 <GuardedAccountsSection />
// //                 {isGuardianRole && ( <View style={styles.section}><Text style={styles.sectionTitle}>Guardian Tools</Text><View style={styles.optionsContainer}><OptionItem icon="shield-half-outline" text="View Alerts" onPress={() => router.push('/alerts')} /></View></View> )}
// //                 <View style={styles.section}>
// //                     <Text style={styles.sectionTitle}>General</Text>
// //                     <View style={styles.optionsContainer}>
// //                         <OptionItem icon="bar-chart-outline" text="Spending Report" onPress={() => router.push('/chart')} />
// //                         <OptionItem icon="sparkles-outline" text="AI Assistant" onPress={() => router.push('/ai-assistant')} />
// //                         <OptionItem icon="settings-outline" text="Settings" onPress={() => router.push('/settings')} />
// //                         <OptionItem icon="help-circle-outline" text="Help & Support" onPress={() => router.push('/tutorial')} />
// //                     </View>
// //                 </View>
// //                 <View style={styles.section}><TouchableOpacity style={styles.resetButton} onPress={handleForceReset}><Ionicons name="nuclear" size={20} color={'#7F1D1D'} /><Text style={styles.resetButtonText}>FORCE RESET APP STATE (DEBUG)</Text></TouchableOpacity></View>
// //                 <View style={styles.section}><TouchableOpacity style={styles.logoutButton} onPress={handleLogout}><Text style={styles.logoutButtonText}>Log Out</Text></TouchableOpacity></View>
// //             </ScrollView>
// //         </SafeAreaView>
// //     );
// // }

// // const styles = StyleSheet.create({ 
// //     loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' }, 
// //     container: { flex: 1, backgroundColor: Colors.background }, 
// //     header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }, 
// //     headerTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary }, 
// //     userInfoSection: { alignItems: 'center', paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#E5E7EB', marginHorizontal: 20 }, 
// //     userInitialsBubble: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 12, overflow: 'hidden' }, 
// //     avatarImage: { width: '100%', height: '100%' },
// //     initialsText: { fontFamily: 'Inter_600SemiBold', fontSize: 32, color: Colors.text_on_dark },
// //     userName: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.text_primary }, 
// //     userPhone: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_secondary, marginTop: 4 }, 
// //     section: { marginTop: 20, paddingHorizontal: 20 }, 
// //     sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.text_secondary, marginBottom: 10 }, 
// //     optionsContainer: { backgroundColor: Colors.white, borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB' }, 
// //     optionItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }, 
// //     optionText: { flex: 1, marginLeft: 16, fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_primary }, 
// //     guardianCard: { backgroundColor: Colors.card_bg, borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 10 }, 
// //     addGuardianText: { flex: 1, fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.primary, marginLeft: 16 }, 
// //     guardianAvatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12, backgroundColor: Colors.light_gray, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' }, 
// //     guardianName: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.text_primary }, 
// //     guardianStatus: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_secondary }, 
// //     pendingCard: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FEF3C7' }, 
// //     pendingText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: '#92400E', fontStyle: 'italic' }, 
// //     cancelText: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.red }, 
// //     requestCard: { backgroundColor: '#DBEAFE', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#BFDBFE', marginBottom: 12 }, 
// //     requestText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: '#1E40AF', lineHeight: 24 }, 
// //     requestActions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 }, 
// //     rejectButton: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 }, 
// //     rejectButtonText: { fontFamily: 'Inter_600SemiBold', color: Colors.text_secondary }, 
// //     approveButton: { backgroundColor: Colors.primary, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, marginLeft: 10 }, 
// //     approveButtonText: { fontFamily: 'Inter_600SemiBold', color: Colors.text_on_dark }, 
// //     logoutButton: { backgroundColor: Colors.white, padding: 16, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', marginTop: 10, marginBottom: 20 }, 
// //     logoutButtonText: { color: '#EF4444', fontFamily: 'Inter_600SemiBold', fontSize: 16 }, 
// //     resetButton: { flexDirection: 'row', backgroundColor: '#FEE2E2', padding: 16, borderRadius: 16, alignItems: 'center', justifyContent: 'center' }, 
// //     resetButtonText: { color: '#991B1B', fontFamily: 'Inter_600SemiBold', fontSize: 14, marginLeft: 8 },
// // });

// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { useUserStore } from '../store/useUserStore';
// import { router } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import useAudioFeedback from '../hooks/useAudioFeedback';
// import * as ImagePicker from 'expo-image-picker';
// import { Image } from 'expo-image';
// import { useAuth } from '../context/AuthContext';

// const CLOUDINARY_CLOUD_NAME = 'dffbvex6y';
// const CLOUDINARY_UPLOAD_PRESET = 'e-wallet';

// export default function ProfileScreen() {
//   const { logout, user } = useAuth();
//   const { users, updateProfilePicture, removeGuardian, respondToGuardianRequest, stopGuarding, _resetState } = useUserStore();
//   const { playClickSound } = useAudioFeedback();
 
//   if (!user) {
//     return ( <View style={styles.loadingContainer}> <ActivityIndicator size="large" color={Colors.primary} /> </View> );
//   }

//   const guardianUser = user.guardian?.status === 'approved' ? users[user.guardian.id] : null;
//   const isGuardianRole = Object.values(users).some(u => u.guardian && u.guardian.id === user.id && u.guardian.status === 'approved');
//   const guardedAccounts = Object.values(users).filter(u => u.guardian && u.guardian.id === user.id && u.guardian.status === 'approved');

//   const handleStopGuarding = (ward) => {
//     Alert.alert(
//       "Stop Guarding",
//       `Are you sure you want to stop being the trusted contact for ${ward.name}?`,
//       [
//         { text: "Cancel", style: "cancel" },
//         { text: "Confirm", style: "destructive", onPress: () => stopGuarding(ward.id) }
//       ]
//     );
//   };

//   const handleForceReset = () => { Alert.alert( "Reset App State", "This will clear all transactions and reset data to default. Are you sure?", [ { text: "Cancel", style: "cancel" }, { text: "Reset", style: "destructive", onPress: () => { _resetState(); logout(); }}]); };
//   const handlePickImage = async () => { playClickSound(); if (!CLOUDINARY_CLOUD_NAME || CLOUDINARY_CLOUD_NAME === 'your_cloud_name') { Alert.alert("Setup Needed", "Please configure your Cloudinary credentials in app/profile.js to enable image uploads."); return; } let result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [1, 1], quality: 0.5, }); if (!result.canceled) { const source = { uri: result.assets[0].uri, type: 'image/jpeg', name: 'profile.jpg' }; const data = new FormData(); data.append('file', source); data.append('upload_preset', CLOUDINARY_UPLOAD_PRESET); data.append('cloud_name', CLOUDINARY_CLOUD_NAME); try { const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, { method: 'POST', body: data, }); const resJson = await response.json(); if (resJson.secure_url) { updateProfilePicture(resJson.secure_url); } else { Alert.alert("Upload Failed", "Could not upload image. Please try again."); } } catch (error) { console.log(error); Alert.alert("Upload Error", "An error occurred while uploading the image."); } } };
//   const handleLogout = () => { playClickSound(); logout(); };
 
//   const Avatar = ({ source, name, style }) => (
//     <View style={style}>
//       {source ? (
//         <Image source={source} style={styles.avatarImage} contentFit="cover" />
//       ) : (
//         <Text style={styles.initialsText}>{name.charAt(0)}</Text>
//       )}
//     </View>
//   );

//   const OptionItem = ({ icon, text, onPress, hasChevron = true }) => (
//     <TouchableOpacity style={styles.optionItem} onPress={() => { playClickSound(); onPress(); }}>
//       <Ionicons name={icon} size={24} color={Colors.text_secondary} />
//       <Text style={styles.optionText}>{text}</Text>
//       {hasChevron && <Ionicons name="chevron-forward" size={22} color={Colors.text_secondary} />}
//     </TouchableOpacity>
//   );

//   const GuardianRequestSection = () => { if (!user.guardianRequests || user.guardianRequests.length === 0) return null; return ( <View style={styles.section}> <Text style={styles.sectionTitle}>Guardian Requests</Text> {user.guardianRequests.map((req, index) => ( <View key={`${req.fromId}-${index}`} style={styles.requestCard}> <Text style={styles.requestText}><Text style={{fontFamily: 'Inter_600SemiBold'}}>{req.fromName}</Text> wants you to be their Trusted Contact.</Text> <View style={styles.requestActions}> <TouchableOpacity style={styles.rejectButton} onPress={() => respondToGuardianRequest(req.fromId, 'rejected')}> <Text style={styles.rejectButtonText}>Reject</Text> </TouchableOpacity> <TouchableOpacity style={styles.approveButton} onPress={() => respondToGuardianRequest(req.fromId, 'approved')}> <Text style={styles.approveButtonText}>Approve</Text> </TouchableOpacity> </View> </View> ))} </View> ); };
  
//   const TrustedContactSection = () => { const status = user.guardian?.status; const guardianPendingUser = users[user.guardian?.id]; if (status === 'none') { return <TouchableOpacity style={styles.guardianCard} onPress={() => router.push('/select-guardian')}><Ionicons name="shield-checkmark-outline" size={32} color={Colors.primary} /><Text style={styles.addGuardianText}>Add a Trusted Contact</Text></TouchableOpacity>; } if (status === 'pending' && guardianPendingUser) { return <View style={[styles.guardianCard, styles.pendingCard]}><Text style={styles.pendingText}>Waiting for {guardianPendingUser.name} to approve...</Text><TouchableOpacity onPress={removeGuardian}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity></View>; } if (status === 'approved' && guardianUser) { return <View style={styles.guardianCard}><Avatar source={guardianUser.profilePicture} name={guardianUser.name} style={styles.guardianAvatar} /><View style={{flex: 1}}><Text style={styles.guardianName}>{guardianUser.name}</Text><Text style={styles.guardianStatus}>is your Trusted Contact</Text></View><TouchableOpacity onPress={removeGuardian}><Ionicons name="close-circle" size={24} color={Colors.red} /></TouchableOpacity></View>; } return null; };
  
//   const GuardedAccountsSection = () => { if (guardedAccounts.length === 0) return null; return ( <View style={styles.section}> <Text style={styles.sectionTitle}>People I'm Guarding</Text> {guardedAccounts.map(ward => ( <View key={ward.id} style={styles.guardianCard}> <Avatar source={ward.profilePicture} name={ward.name} style={styles.guardianAvatar} /> <View style={{ flex: 1 }}> <Text style={styles.guardianName}>{ward.name}</Text> <Text style={styles.guardianStatus}>You are their Trusted Contact</Text> </View> <TouchableOpacity onPress={() => handleStopGuarding(ward)}> <Ionicons name="close-circle" size={24} color={Colors.red} /> </TouchableOpacity> </View> ))} </View> );};

//   return (
//     <SafeAreaView style={styles.container} edges={['top']}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//           <Ionicons name="chevron-back" size={40} color={Colors.primary} />
//           <Text style={styles.backButtonText}>Back</Text>
//         </TouchableOpacity>
//       </View>
//       <ScrollView>
//         <Text style={styles.title}>Profile</Text>
//         <TouchableOpacity onPress={handlePickImage} style={styles.userInfoSection}>
//           <Avatar source={user.profilePicture} name={user.name} style={styles.userInitialsBubble} />
//           <Text style={styles.userName}>{user.name}</Text>
//           <Text style={styles.userPhone}>{user.phone}</Text>
//         </TouchableOpacity>

//         <GuardianRequestSection />

//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>My Guardian</Text>
//           <TrustedContactSection />
//         </View>

//         <GuardedAccountsSection />

//         {isGuardianRole && (
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Guardian Tools</Text>
//             <View style={styles.optionsContainer}>
//               <OptionItem icon="shield-half-outline" text="View Alerts" onPress={() => router.push('/alerts')} />
//             </View>
//           </View>
//         )}

//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>General</Text>
//           <View style={styles.optionsContainer}>
//             <OptionItem icon="bar-chart-outline" text="Spending Report" onPress={() => router.push('/chart')} />
//             <OptionItem icon="sparkles-outline" text="AI Assistant" onPress={() => router.push('/ai-assistant')} />
//             <OptionItem icon="settings-outline" text="Settings" onPress={() => router.push('/settings')} />
//             <OptionItem icon="help-circle-outline" text="Help & Support" onPress={() => router.push('/tutorial')} />
//           </View>
//         </View>
//         <View style={styles.section}><TouchableOpacity style={styles.resetButton} onPress={handleForceReset}><Ionicons name="nuclear" size={20} color={'#7F1D1D'} /><Text style={styles.resetButtonText}>FORCE RESET APP STATE (DEBUG)</Text></TouchableOpacity></View>
//         <View style={styles.section}><TouchableOpacity style={styles.logoutButton} onPress={handleLogout}><Text style={styles.logoutButtonText}>Log Out</Text></TouchableOpacity></View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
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
//     marginBottom: 10,
//   },
//   userInfoSection: { alignItems: 'center', paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#E5E7EB', marginHorizontal: 20 },
//   userInitialsBubble: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 12, overflow: 'hidden' },
//   avatarImage: { width: '100%', height: '100%' },
//   initialsText: { fontFamily: 'Inter_600SemiBold', fontSize: 40, color: Colors.text_on_dark },
//   userName: { fontFamily: 'Inter_600SemiBold', fontSize: 24, color: Colors.text_primary },
//   userPhone: { fontFamily: 'Inter_500Medium', fontSize: 18, color: Colors.text_secondary, marginTop: 4 },
//   section: { marginTop: 20, paddingHorizontal: 20 },
//   sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_secondary, marginBottom: 10 },
//   optionsContainer: { backgroundColor: Colors.white, borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB' },
//   optionItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
//   optionText: { flex: 1, marginLeft: 16, fontFamily: 'Inter_500Medium', fontSize: 18, color: Colors.text_primary },
//   guardianCard: { backgroundColor: Colors.card_bg, borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 10 },
//   addGuardianText: { flex: 1, fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.primary, marginLeft: 16 },
//   guardianAvatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12, backgroundColor: Colors.light_gray, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
//   guardianName: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary },
//   guardianStatus: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_secondary },
//   pendingCard: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FEF3C7' },
//   pendingText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: '#92400E', fontStyle: 'italic' },
//   cancelText: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.red },
//   requestCard: { backgroundColor: '#DBEAFE', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#BFDBFE', marginBottom: 12 },
//   requestText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: '#1E40AF', lineHeight: 24 },
//   requestActions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 },
//   rejectButton: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
//   rejectButtonText: { fontFamily: 'Inter_600SemiBold', color: Colors.text_secondary },
//   approveButton: { backgroundColor: Colors.primary, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, marginLeft: 10 },
//   approveButtonText: { fontFamily: 'Inter_600SemiBold', color: Colors.text_on_dark },
//   logoutButton: { backgroundColor: Colors.white, padding: 16, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', marginTop: 10, marginBottom: 20 },
//   logoutButtonText: { color: '#EF4444', fontFamily: 'Inter_600SemiBold', fontSize: 18 },
//   resetButton: { flexDirection: 'row', backgroundColor: '#FEE2E2', padding: 16, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
//   resetButtonText: { color: '#991B1B', fontFamily: 'Inter_600SemiBold', fontSize: 14, marginLeft: 8 },
// });

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { useUserStore } from '../store/useUserStore';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import useAudioFeedback from '../hooks/useAudioFeedback';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { useAuth } from '../context/AuthContext';

const CLOUDINARY_CLOUD_NAME = 'dffbvex6y';
const CLOUDINARY_UPLOAD_PRESET = 'e-wallet';

export default function ProfileScreen() {
  const { logout, user } = useAuth();
  const { users, updateProfilePicture, removeGuardian, respondToGuardianRequest, stopGuarding, _resetState } = useUserStore();
  const { playClickSound } = useAudioFeedback();
 
  if (!user) {
    return ( <View style={styles.loadingContainer}> <ActivityIndicator size="large" color={Colors.primary} /> </View> );
  }

  const guardianUser = user.guardian?.status === 'approved' ? users[user.guardian.id] : null;
  const isGuardianRole = Object.values(users).some(u => u.guardian && u.guardian.id === user.id && u.guardian.status === 'approved');
  const guardedAccounts = Object.values(users).filter(u => u.guardian && u.guardian.id === user.id && u.guardian.status === 'approved');

  const handleStopGuarding = (ward) => {
    Alert.alert(
      "Stop Guarding",
      `Are you sure you want to stop being the trusted contact for ${ward.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Confirm", style: "destructive", onPress: () => stopGuarding(ward.id) }
      ]
    );
  };

  const handleForceReset = () => { Alert.alert( "Reset App State", "This will clear all transactions and reset data to default. Are you sure?", [ { text: "Cancel", style: "cancel" }, { text: "Reset", style: "destructive", onPress: () => { _resetState(); logout(); }}]); };
  const handlePickImage = async () => { playClickSound(); if (!CLOUDINARY_CLOUD_NAME || CLOUDINARY_CLOUD_NAME === 'your_cloud_name') { Alert.alert("Setup Needed", "Please configure your Cloudinary credentials in app/profile.js to enable image uploads."); return; } let result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [1, 1], quality: 0.5, }); if (!result.canceled) { const source = { uri: result.assets[0].uri, type: 'image/jpeg', name: 'profile.jpg' }; const data = new FormData(); data.append('file', source); data.append('upload_preset', CLOUDINARY_UPLOAD_PRESET); data.append('cloud_name', CLOUDINARY_CLOUD_NAME); try { const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, { method: 'POST', body: data, }); const resJson = await response.json(); if (resJson.secure_url) { updateProfilePicture(resJson.secure_url); } else { Alert.alert("Upload Failed", "Could not upload image. Please try again."); } } catch (error) { console.log(error); Alert.alert("Upload Error", "An error occurred while uploading the image."); } } };
  const handleLogout = () => { playClickSound(); logout(); };
 
  const Avatar = ({ source, name, style }) => (
    <View style={style}>
      {source ? (
        <Image source={source} style={styles.avatarImage} contentFit="cover" />
      ) : (
        <Text style={styles.initialsText}>{name ? name.charAt(0) : '?'}</Text>
      )}
    </View>
  );

  const ActionButton = ({ icon, text, onPress, color = Colors.primary, textColor = Colors.text_on_dark }) => (
    <TouchableOpacity style={[styles.actionButton, { backgroundColor: color }]} onPress={() => { playClickSound(); onPress(); }}>
      <Ionicons name={icon} size={28} color={textColor} />
      <Text style={[styles.actionButtonText, { color: textColor }]}>{text}</Text>
      <Ionicons name="chevron-forward" size={24} color={textColor} />
    </TouchableOpacity>
  );

  const DisabledButton = ({ icon, text, label }) => (
    <View style={[styles.actionButton, styles.disabledButton]}>
        <Ionicons name={icon} size={28} color={Colors.text_secondary} />
        <View style={{ flex: 1, marginLeft: 16 }}>
            <Text style={[styles.actionButtonText, styles.disabledText]}>{text}</Text>
            {label && <Text style={styles.disabledLabel}>{label}</Text>}
        </View>
    </View>
);

  const GuardianRequestSection = () => { if (!user.guardianRequests || user.guardianRequests.length === 0) return null; return ( <View style={styles.section}> <Text style={styles.sectionTitle}>Guardian Requests</Text> {user.guardianRequests.map((req, index) => ( <View key={`${req.fromId}-${index}`} style={styles.requestCard}> <Text style={styles.requestText}><Text style={{fontFamily: 'Inter_600SemiBold'}}>{req.fromName}</Text> wants you to be their Trusted Contact.</Text> <View style={styles.requestActions}> <TouchableOpacity style={styles.rejectButton} onPress={() => respondToGuardianRequest(req.fromId, 'rejected')}> <Text style={styles.rejectButtonText}>Reject</Text> </TouchableOpacity> <TouchableOpacity style={styles.approveButton} onPress={() => respondToGuardianRequest(req.fromId, 'approved')}> <Text style={styles.approveButtonText}>Approve</Text> </TouchableOpacity> </View> </View> ))} </View> ); };
  
  const TrustedContactSection = () => { const status = user.guardian?.status; const guardianPendingUser = users[user.guardian?.id]; if (status === 'none') { return <ActionButton icon="shield-checkmark-outline" text="Add a Trusted Contact" onPress={() => router.push('/select-guardian')} color={Colors.highlight} textColor={Colors.primary} />; } if (status === 'pending' && guardianPendingUser) { return <View style={[styles.guardianCard, styles.pendingCard]}><Text style={styles.pendingText}>Waiting for {guardianPendingUser.name} to approve...</Text><TouchableOpacity onPress={removeGuardian}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity></View>; } if (status === 'approved' && guardianUser) { return <View style={styles.guardianCard}><Avatar source={guardianUser.profilePicture} name={guardianUser.name} style={styles.guardianAvatar} /><View style={{flex: 1}}><Text style={styles.guardianName}>{guardianUser.name}</Text><Text style={styles.guardianStatus}>is your Trusted Contact</Text></View><TouchableOpacity onPress={removeGuardian}><Ionicons name="close-circle" size={24} color={Colors.red} /></TouchableOpacity></View>; } return null; };
  
  const GuardedAccountsSection = () => { if (guardedAccounts.length === 0) return null; return ( <View style={styles.section}> <Text style={styles.sectionTitle}>People I'm Guarding</Text> {guardedAccounts.map(ward => ( <View key={ward.id} style={styles.guardianCard}> <Avatar source={ward.profilePicture} name={ward.name} style={styles.guardianAvatar} /> <View style={{ flex: 1 }}> <Text style={styles.guardianName}>{ward.name}</Text> <Text style={styles.guardianStatus}>You are their Trusted Contact</Text> </View> <TouchableOpacity onPress={() => handleStopGuarding(ward)}> <Ionicons name="close-circle" size={24} color={Colors.red} /> </TouchableOpacity> </View> ))} </View> );};

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={40} color={Colors.primary} />
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.title}>Profile</Text>
        <View style={styles.userInfoSection}>
          <Avatar source={user.profilePicture} name={user.name} style={styles.userInitialsBubble} />
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userPhone}>{user.phone}</Text>
          <TouchableOpacity style={styles.editPictureButton} onPress={handlePickImage}>
            <Ionicons name="camera-outline" size={20} color={Colors.primary} />
            <Text style={styles.editPictureButtonText}>Edit Profile Picture</Text>
          </TouchableOpacity>
        </View>

        <GuardianRequestSection />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Guardian</Text>
          <TrustedContactSection />
        </View>

        <GuardedAccountsSection />

        {isGuardianRole && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Guardian Tools</Text>
            <ActionButton icon="shield-half-outline" text="View Alerts" onPress={() => router.push('/alerts')} />
          </View>
        )}

        <View style={styles.section}>
            <Text style={styles.sectionTitle}>General</Text>
            <ActionButton icon="bar-chart-outline" text="Spending Report" onPress={() => router.push('/chart')} />
            <ActionButton icon="sparkles-outline" text="AI Assistant" onPress={() => router.push('/ai-assistant')} />
            <ActionButton icon="help-circle-outline" text="Help & Support" onPress={() => router.push('/tutorial')} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings & Account</Text>
          <ActionButton icon="options-outline" text="Daily Limit Setting" onPress={() => router.push('/settings')}/>
          <DisabledButton icon="settings-outline" text="Account Settings" label="Coming Soon" />
          <DisabledButton icon="checkmark-circle-outline" text="Become a Verified User" label="You are already verified" />
        </View>

        <View style={styles.section}><TouchableOpacity style={styles.logoutButton} onPress={handleLogout}><Text style={styles.logoutButtonText}>Log Out</Text></TouchableOpacity></View>
        <View style={styles.section}><TouchableOpacity style={styles.resetButton} onPress={handleForceReset}><Ionicons name="nuclear" size={20} color={'#7F1D1D'} /><Text style={styles.resetButtonText}>FORCE RESET APP STATE (DEBUG)</Text></TouchableOpacity></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 10, paddingVertical: 12, alignSelf: 'flex-start' },
  backButton: { flexDirection: 'row', alignItems: 'center' },
  backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, textAlign: 'center', marginBottom: 10 },
  userInfoSection: { alignItems: 'center', paddingVertical: 20 },
  userInitialsBubble: { width: 120, height: 120, borderRadius: 60, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 16, overflow: 'hidden' },
  avatarImage: { width: '100%', height: '100%' },
  initialsText: { fontFamily: 'Inter_600SemiBold', fontSize: 50, color: Colors.text_on_dark },
  userName: { fontFamily: 'Inter_700Bold', fontSize: 28, color: Colors.text_primary },
  userPhone: { fontFamily: 'Inter_500Medium', fontSize: 18, color: Colors.text_secondary, marginTop: 4, marginBottom: 16 },
  editPictureButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.highlight, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 12 },
  editPictureButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.primary, marginLeft: 8 },
  section: { marginTop: 24, paddingHorizontal: 20 },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_secondary, marginBottom: 12 },
  actionButton: { flexDirection: 'row', alignItems: 'center', padding: 20, borderRadius: 16, marginBottom: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.1, shadowRadius: 3.84, elevation: 3, },
  actionButtonText: { flex: 1, marginLeft: 16, fontFamily: 'Inter_600SemiBold', fontSize: 20 },
  disabledButton: { backgroundColor: '#F3F4F6' },
  disabledText: { color: Colors.text_secondary },
  disabledLabel: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_secondary, marginTop: 2, },
  guardianCard: { backgroundColor: Colors.card_bg, borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 10 },
  guardianAvatar: { width: 56, height: 56, borderRadius: 28, marginRight: 16, backgroundColor: Colors.light_gray, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  guardianName: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary },
  guardianStatus: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_secondary },
  pendingCard: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FEF3C7' },
  pendingText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: '#92400E', fontStyle: 'italic' },
  cancelText: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: Colors.red },
  requestCard: { backgroundColor: '#DBEAFE', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#BFDBFE', marginBottom: 12 },
  requestText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: '#1E40AF', lineHeight: 24 },
  requestActions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 },
  rejectButton: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  rejectButtonText: { fontFamily: 'Inter_600SemiBold', color: Colors.text_secondary },
  approveButton: { backgroundColor: Colors.primary, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, marginLeft: 10 },
  approveButtonText: { fontFamily: 'Inter_600SemiBold', color: Colors.text_on_dark },
  logoutButton: { backgroundColor: '#FFF1F2', padding: 18, borderRadius: 16, alignItems: 'center', marginTop: 10, marginBottom: 20 },
  logoutButtonText: { color: Colors.red, fontFamily: 'Inter_600SemiBold', fontSize: 20 },
  resetButton: { flexDirection: 'row', backgroundColor: '#FEE2E2', padding: 16, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  resetButtonText: { color: '#991B1B', fontFamily: 'Inter_600SemiBold', fontSize: 14, marginLeft: 8 },
});