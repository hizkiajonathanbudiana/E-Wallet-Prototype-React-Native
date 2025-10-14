// // // // // // // FILE: app/(transaction)/transfer.js
// // // // // // import React, { useState, useMemo } from 'react';
// // // // // // import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
// // // // // // import { Colors } from '../../constants/Colors';
// // // // // // import { Ionicons } from '@expo/vector-icons';
// // // // // // import { router } from 'expo-router';
// // // // // // import { useUserStore } from '../../store/useUserStore';
// // // // // // import useAudioFeedback from '../../hooks/useAudioFeedback';
// // // // // // import { useAuth } from '../../context/AuthContext';
// // // // // // import ContactList from '../../components/ContactList';

// // // // // // export default function TransferScreen() {
// // // // // //     const [searchQuery, setSearchQuery] = useState('');
// // // // // //     const { user } = useAuth();
// // // // // //     const { users } = useUserStore();
// // // // // //     const { playClickSound } = useAudioFeedback();
// // // // // //     const [isEditMode, setEditMode] = useState(false);

// // // // // //     if (!user) { return <SafeAreaView style={styles.container}><ActivityIndicator /></SafeAreaView>; }

// // // // // //     const { pinnedContacts, allContacts } = useMemo(() => {
// // // // // //         const liveContacts = user.contacts
// // // // // //             .map(contact => users[contact.id] ? { ...users[contact.id], ...contact } : contact)
// // // // // //             .sort((a, b) => a.name.localeCompare(b.name));
        
// // // // // //         const filtered = !searchQuery 
// // // // // //             ? liveContacts 
// // // // // //             : liveContacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
        
// // // // // //         return { 
// // // // // //             pinnedContacts: filtered.filter(c => c.isPinned), 
// // // // // //             allContacts: filtered.filter(c => !c.isPinned) 
// // // // // //         };
// // // // // //     }, [user.contacts, users, searchQuery]);
    
// // // // // //     const handleContactPress = (contact) => {
// // // // // //         if (isEditMode) return; // Jangan lakukan apa-apa jika dalam mode edit
// // // // // //         playClickSound();
// // // // // //         router.push({ pathname: '/(transaction)/send', params: { contactId: contact.id } });
// // // // // //     };

// // // // // //     return (
// // // // // //         <SafeAreaView style={styles.container}>
// // // // // //             <View style={styles.header}>
// // // // // //                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// // // // // //                     <Ionicons name="chevron-back" size={40} color={Colors.primary} />
// // // // // //                     <Text style={styles.backButtonText}>Back</Text>
// // // // // //                 </TouchableOpacity>
// // // // // //                 <TouchableOpacity onPress={() => { playClickSound(); setEditMode(!isEditMode); }}>
// // // // // //                     <Text style={styles.editButtonText}>{isEditMode ? 'Done' : 'Edit'}</Text>
// // // // // //                 </TouchableOpacity>
// // // // // //             </View>
// // // // // //             <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
// // // // // //                 <Text style={styles.title}>Transfer</Text>
// // // // // //                 <View style={[styles.searchContainer, styles.shadow]}>
// // // // // //                     <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
// // // // // //                     <TextInput 
// // // // // //                         placeholder="Search" 
// // // // // //                         placeholderTextColor="rgba(255,255,255,0.7)" 
// // // // // //                         style={styles.searchInput} 
// // // // // //                         value={searchQuery} 
// // // // // //                         onChangeText={setSearchQuery}
// // // // // //                     />
// // // // // //                 </View>
// // // // // //                 <TouchableOpacity style={[styles.addButton, styles.shadow]} onPress={() => {playClickSound(); router.push({ pathname: '/(transaction)/add-contact', params: { returnTo: '/(transaction)/transfer' } })}}>
// // // // // //                     <Ionicons name="add-circle-outline" size={30} color={Colors.primary} />
// // // // // //                     <Text style={styles.addButtonText}>Add Contact</Text>
// // // // // //                 </TouchableOpacity>
                
// // // // // //                 {pinnedContacts.length > 0 && (
// // // // // //                     <View style={styles.section}>
// // // // // //                         <Text style={styles.sectionTitle}>Pinned Contacts</Text>
// // // // // //                         <ContactList 
// // // // // //                             contacts={pinnedContacts} 
// // // // // //                             onContactPress={handleContactPress}
// // // // // //                             showActions={isEditMode} 
// // // // // //                         />
// // // // // //                     </View>
// // // // // //                 )}
// // // // // //                 <View style={styles.section}>
// // // // // //                     <Text style={styles.sectionTitle}>All Contacts</Text>
// // // // // //                     <ContactList 
// // // // // //                         contacts={allContacts} 
// // // // // //                         onContactPress={handleContactPress} 
// // // // // //                         showActions={isEditMode}
// // // // // //                     />
// // // // // //                 </View>
// // // // // //             </ScrollView>
// // // // // //         </SafeAreaView>
// // // // // //     );
// // // // // // }

// // // // // // const styles = StyleSheet.create({
// // // // // //     container: { flex: 1, backgroundColor: Colors.background },
// // // // // //     header: { 
// // // // // //         paddingHorizontal: 10, 
// // // // // //         paddingVertical: 12,
// // // // // //         flexDirection: 'row',
// // // // // //         justifyContent: 'space-between',
// // // // // //         alignItems: 'center',
// // // // // //         paddingRight: 20,
// // // // // //     },
// // // // // //     backButton: { flexDirection: 'row', alignItems: 'center' },
// // // // // //     backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
// // // // // //     editButtonText: {
// // // // // //         fontFamily: 'Inter_600SemiBold', 
// // // // // //         fontSize: 18, 
// // // // // //         color: Colors.primary,
// // // // // //         backgroundColor: Colors.highlight,
// // // // // //         paddingVertical: 8,
// // // // // //         paddingHorizontal: 16,
// // // // // //         borderRadius: 12,
// // // // // //         overflow: 'hidden' // for iOS to respect borderRadius
// // // // // //     },
// // // // // //     content: { flex: 1, paddingHorizontal: 20 },
// // // // // //     title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 16, textAlign: 'center' },
// // // // // //     searchContainer: { marginBottom: 16 },
// // // // // //     searchInput: { backgroundColor: Colors.primary, color: Colors.text_on_dark, borderRadius: 16, paddingVertical: 18, paddingHorizontal: 16, paddingLeft: 60, fontFamily: 'Inter_500Medium', fontSize: 24 },
// // // // // //     searchIcon: { position: 'absolute', left: 20, top: 20, zIndex: 1, opacity: 0.8 },
// // // // // //     addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.highlight, borderRadius: 16, padding: 18, justifyContent: 'flex-start', paddingLeft: 20, marginBottom: 24 },
// // // // // //     addButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginLeft: 12 },
// // // // // //     section: { marginBottom: 24 },
// // // // // //     sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginBottom: 12 },
// // // // // //     shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4, },
// // // // // // });

// // // // // import React, { useState, useMemo } from 'react';
// // // // // import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
// // // // // import { Colors } from '../../constants/Colors';
// // // // // import { Ionicons } from '@expo/vector-icons';
// // // // // import { router } from 'expo-router';
// // // // // import { useUserStore } from '../../store/useUserStore';
// // // // // import useAudioFeedback from '../../hooks/useAudioFeedback';
// // // // // import { useAuth } from '../../context/AuthContext';
// // // // // import ContactList from '../../components/ContactList';

// // // // // export default function TransferScreen() {
// // // // //   const [searchQuery, setSearchQuery] = useState('');
// // // // //   const { user } = useAuth();
// // // // //   const { users } = useUserStore();
// // // // //   const { playClickSound } = useAudioFeedback();
// // // // //   const [isEditMode, setEditMode] = useState(false);

// // // // //   if (!user) { return <SafeAreaView style={styles.container}><ActivityIndicator /></SafeAreaView>; }

// // // // //   const { pinnedContacts, allContacts } = useMemo(() => {
// // // // //     const liveContacts = user.contacts
// // // // //       .map(contact => users[contact.id] ? { ...contact, ...users[contact.id] } : contact)
// // // // //       .sort((a, b) => a.name.localeCompare(b.name));
    
// // // // //     const filtered = !searchQuery 
// // // // //       ? liveContacts 
// // // // //       : liveContacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
    
// // // // //     return { 
// // // // //       pinnedContacts: filtered.filter(c => c.isPinned), 
// // // // //       allContacts: filtered.filter(c => !c.isPinned) 
// // // // //     };
// // // // //   }, [user.contacts, users, searchQuery]);
  
// // // // //   const handleContactPress = (contact) => {
// // // // //     if (isEditMode) return;
// // // // //     playClickSound();
// // // // //     router.push({ pathname: '/(transaction)/send', params: { contactId: contact.id } });
// // // // //   };

// // // // //   return (
// // // // //     <SafeAreaView style={styles.container}>
// // // // //       <View style={styles.header}>
// // // // //         <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// // // // //           <Ionicons name="chevron-back" size={40} color={Colors.primary} />
// // // // //           <Text style={styles.backButtonText}>Back</Text>
// // // // //         </TouchableOpacity>
// // // // //         <TouchableOpacity onPress={() => { playClickSound(); setEditMode(!isEditMode); }}>
// // // // //           <Text style={styles.editButtonText}>{isEditMode ? 'Done' : 'Edit'}</Text>
// // // // //         </TouchableOpacity>
// // // // //       </View>
// // // // //       <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
// // // // //         <Text style={styles.title}>Transfer</Text>
// // // // //         <View style={[styles.searchContainer, styles.shadow]}>
// // // // //           <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
// // // // //           <TextInput 
// // // // //             placeholder="Search" 
// // // // //             placeholderTextColor="rgba(255,255,255,0.7)" 
// // // // //             style={styles.searchInput} 
// // // // //             value={searchQuery} 
// // // // //             onChangeText={setSearchQuery}
// // // // //           />
// // // // //         </View>
// // // // //         <TouchableOpacity style={[styles.addButton, styles.shadow]} onPress={() => {playClickSound(); router.push({ pathname: '/(transaction)/add-contact', params: { returnTo: '/(transaction)/transfer' } })}}>
// // // // //           <Ionicons name="add-circle-outline" size={30} color={Colors.primary} />
// // // // //           <Text style={styles.addButtonText}>Add Contact</Text>
// // // // //         </TouchableOpacity>
        
// // // // //         {pinnedContacts.length > 0 && (
// // // // //           <View style={styles.section}>
// // // // //             <Text style={styles.sectionTitle}>Pinned Contacts</Text>
// // // // //             <ContactList 
// // // // //               contacts={pinnedContacts} 
// // // // //               onContactPress={handleContactPress}
// // // // //               showActions={isEditMode} 
// // // // //             />
// // // // //           </View>
// // // // //         )}
// // // // //         <View style={styles.section}>
// // // // //           <Text style={styles.sectionTitle}>All Contacts</Text>
// // // // //           <ContactList 
// // // // //             contacts={allContacts} 
// // // // //             onContactPress={handleContactPress} 
// // // // //             showActions={isEditMode}
// // // // //           />
// // // // //         </View>
// // // // //       </ScrollView>
// // // // //     </SafeAreaView>
// // // // //   );
// // // // // }

// // // // // const styles = StyleSheet.create({
// // // // //   container: { flex: 1, backgroundColor: Colors.background },
// // // // //   header: { 
// // // // //     paddingHorizontal: 10, 
// // // // //     paddingVertical: 12,
// // // // //     flexDirection: 'row',
// // // // //     justifyContent: 'space-between',
// // // // //     alignItems: 'center',
// // // // //     paddingRight: 20,
// // // // //   },
// // // // //   backButton: { flexDirection: 'row', alignItems: 'center' },
// // // // //   backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
// // // // //   editButtonText: {
// // // // //     fontFamily: 'Inter_600SemiBold', 
// // // // //     fontSize: 18, 
// // // // //     color: Colors.primary,
// // // // //     backgroundColor: Colors.highlight,
// // // // //     paddingVertical: 8,
// // // // //     paddingHorizontal: 16,
// // // // //     borderRadius: 12,
// // // // //     overflow: 'hidden'
// // // // //   },
// // // // //   content: { flex: 1, paddingHorizontal: 20 },
// // // // //   title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 16, textAlign: 'center' },
// // // // //   searchContainer: { marginBottom: 16 },
// // // // //   searchInput: { backgroundColor: Colors.primary, color: Colors.text_on_dark, borderRadius: 16, paddingVertical: 18, paddingHorizontal: 16, paddingLeft: 60, fontFamily: 'Inter_500Medium', fontSize: 24 },
// // // // //   searchIcon: { position: 'absolute', left: 20, top: 20, zIndex: 1, opacity: 0.8 },
// // // // //   addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.highlight, borderRadius: 16, padding: 18, justifyContent: 'flex-start', paddingLeft: 20, marginBottom: 24 },
// // // // //   addButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginLeft: 12 },
// // // // //   section: { marginBottom: 24 },
// // // // //   sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginBottom: 12 },
// // // // //   shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4, },
// // // // // });

// // // // import React, { useState, useMemo } from 'react';
// // // // import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
// // // // import { Colors } from '../../constants/Colors';
// // // // import { Ionicons } from '@expo/vector-icons';
// // // // import { router } from 'expo-router';
// // // // import { useUserStore } from '../../store/useUserStore';
// // // // import useAudioFeedback from '../../hooks/useAudioFeedback';
// // // // import { useAuth } from '../../context/AuthContext';
// // // // import ContactList from '../../components/ContactList';

// // // // export default function TransferScreen() {
// // // //  const [searchQuery, setSearchQuery] = useState('');
// // // //  const { user } = useAuth();
// // // //  const { getContactById } = useUserStore.getState(); // Ambil fungsi yang benar
// // // //  const { playClickSound } = useAudioFeedback();
// // // //  const [isEditMode, setEditMode] = useState(false);

// // // //  if (!user) { return <SafeAreaView style={styles.container}><ActivityIndicator /></SafeAreaView>; }

// // // //  const { pinnedContacts, allContacts } = useMemo(() => {
// // // //   // PERBAIKAN: Gunakan getContactById untuk memastikan data (termasuk nickname) selalu benar
// // // //   const liveContacts = user.contacts
// // // //    .map(contact => getContactById(contact.id))
// // // //    .filter(Boolean) // Hapus kontak yang mungkin tidak valid
// // // //    .sort((a, b) => a.name.localeCompare(b.name));
 
// // // //   const filtered = !searchQuery
// // // //    ? liveContacts
// // // //    : liveContacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
 
// // // //   return {
// // // //    pinnedContacts: filtered.filter(c => c.isPinned),
// // // //    allContacts: filtered.filter(c => !c.isPinned)
// // // //   };
// // // //  }, [user.contacts, searchQuery, getContactById]);

// // // //  const handleContactPress = (contact) => {
// // // //   if (isEditMode) return;
// // // //   playClickSound();
// // // //   router.push({ pathname: '/(transaction)/send', params: { contactId: contact.id } });
// // // //  };

// // // //  return (
// // // //   <SafeAreaView style={styles.container}>
// // // //    <View style={styles.header}>
// // // //     <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// // // //      <Ionicons name="chevron-back" size={40} color={Colors.primary} />
// // // //      <Text style={styles.backButtonText}>Back</Text>
// // // //     </TouchableOpacity>
// // // //     <TouchableOpacity onPress={() => { playClickSound(); setEditMode(!isEditMode); }}>
// // // //      <Text style={styles.editButtonText}>{isEditMode ? 'Done' : 'Edit'}</Text>
// // // //     </TouchableOpacity>
// // // //    </View>
// // // //    <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
// // // //     <Text style={styles.title}>Transfer</Text>
// // // //     <View style={[styles.searchContainer, styles.shadow]}>
// // // //      <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
// // // //      <TextInput
// // // //       placeholder="Search"
// // // //       placeholderTextColor="rgba(255,255,255,0.7)"
// // // //       style={styles.searchInput}
// // // //       value={searchQuery}
// // // //       onChangeText={setSearchQuery}
// // // //      />
// // // //     </View>
// // // //     <TouchableOpacity style={[styles.addButton, styles.shadow]} onPress={() => {playClickSound(); router.push({ pathname: '/(transaction)/add-contact', params: { returnTo: '/(transaction)/transfer' } })}}>
// // // //      <Ionicons name="add-circle-outline" size={30} color={Colors.primary} />
// // // //      <Text style={styles.addButtonText}>Add Contact</Text>
// // // //     </TouchableOpacity>
   
// // // //     {pinnedContacts.length > 0 && (
// // // //      <View style={styles.section}>
// // // //       <Text style={styles.sectionTitle}>Pinned Contacts</Text>
// // // //       <ContactList
// // // //        contacts={pinnedContacts}
// // // //        onContactPress={handleContactPress}
// // // //        showActions={isEditMode}
// // // //       />
// // // //      </View>
// // // //     )}
// // // //     <View style={styles.section}>
// // // //      <Text style={styles.sectionTitle}>All Contacts</Text>
// // // //      <ContactList
// // // //       contacts={allContacts}
// // // //       onContactPress={handleContactPress}
// // // //       showActions={isEditMode}
// // // //      />
// // // //     </View>
// // // //    </ScrollView>
// // // //   </SafeAreaView>
// // // //  );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //  container: { flex: 1, backgroundColor: Colors.background },
// // // //  header: {
// // // //   paddingHorizontal: 10,
// // // //   paddingVertical: 12,
// // // //   flexDirection: 'row',
// // // //   justifyContent: 'space-between',
// // // //   alignItems: 'center',
// // // //   paddingRight: 20,
// // // //  },
// // // //  backButton: { flexDirection: 'row', alignItems: 'center' },
// // // //  backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
// // // //  editButtonText: {
// // // //   fontFamily: 'Inter_600SemiBold',
// // // //   fontSize: 18,
// // // //   color: Colors.primary,
// // // //   backgroundColor: Colors.highlight,
// // // //   paddingVertical: 8,
// // // //   paddingHorizontal: 16,
// // // //   borderRadius: 12,
// // // //   overflow: 'hidden'
// // // //  },
// // // //  content: { flex: 1, paddingHorizontal: 20 },
// // // //  title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 16, textAlign: 'center' },
// // // //  searchContainer: { marginBottom: 16 },
// // // //  searchInput: { backgroundColor: Colors.primary, color: Colors.text_on_dark, borderRadius: 16, paddingVertical: 18, paddingHorizontal: 16, paddingLeft: 60, fontFamily: 'Inter_500Medium', fontSize: 24 },
// // // //  searchIcon: { position: 'absolute', left: 20, top: 20, zIndex: 1, opacity: 0.8 },
// // // //  addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.highlight, borderRadius: 16, padding: 18, justifyContent: 'flex-start', paddingLeft: 20, marginBottom: 24 },
// // // //  addButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginLeft: 12 },
// // // //  section: { marginBottom: 24 },
// // // //  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginBottom: 12 },
// // // //  shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4, },
// // // // });

// // // import React, { useState, useMemo } from 'react';
// // // import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
// // // import { Colors } from '../../constants/Colors';
// // // import { Ionicons } from '@expo/vector-icons';
// // // import { router } from 'expo-router';
// // // import { useUserStore } from '../../store/useUserStore';
// // // import useAudioFeedback from '../../hooks/useAudioFeedback';
// // // import { useAuth } from '../../context/AuthContext';
// // // import ContactList from '../../components/ContactList';

// // // export default function TransferScreen() {
// // //  const [searchQuery, setSearchQuery] = useState('');
// // //  const { user } = useAuth();
// // //  const { getContactById } = useUserStore.getState();
// // //  const { playClickSound } = useAudioFeedback();
// // //  const [isEditMode, setEditMode] = useState(false);

// // //  if (!user) { return <SafeAreaView style={styles.container}><ActivityIndicator /></SafeAreaView>; }

// // //  const { pinnedContacts, allContacts } = useMemo(() => {
// // //  const liveContacts = user.contacts
// // //  .map(contact => getContactById(contact.id))
// // //  .filter(Boolean)
// // //  .sort((a, b) => a.name.localeCompare(b.name));
 
// // //  // --- [DEBUG] LOGGING DITAMBAHKAN DI SINI ---
// // //  console.log('[TRANSFER SCREEN] Contact data being passed to list:', JSON.stringify(liveContacts, null, 2));
 
// // //  const filtered = !searchQuery 
// // //  ? liveContacts 
// // //  : liveContacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
 
// // //  return { 
// // //  pinnedContacts: filtered.filter(c => c.isPinned), 
// // //  allContacts: filtered.filter(c => !c.isPinned) 
// // //  };
// // //  }, [user.contacts, searchQuery, getContactById]);
 
// // //  const handleContactPress = (contact) => {
// // //  if (isEditMode) return;
// // //  playClickSound();
// // //  router.push({ pathname: '/(transaction)/send', params: { contactId: contact.id } });
// // //  };

// // //  return (
// // //  <SafeAreaView style={styles.container}>
// // //  <View style={styles.header}>
// // //  <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// // //  <Ionicons name="chevron-back" size={40} color={Colors.primary} />
// // //  <Text style={styles.backButtonText}>Back</Text>
// // //  </TouchableOpacity>
// // //  <TouchableOpacity onPress={() => { playClickSound(); setEditMode(!isEditMode); }}>
// // //  <Text style={styles.editButtonText}>{isEditMode ? 'Done' : 'Edit'}</Text>
// // //  </TouchableOpacity>
// // //  </View>
// // //  <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
// // //  <Text style={styles.title}>Transfer</Text>
// // //  <View style={[styles.searchContainer, styles.shadow]}>
// // //  <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
// // //  <TextInput 
// // //  placeholder="Search" 
// // //  placeholderTextColor="rgba(255,255,255,0.7)" 
// // //  style={styles.searchInput} 
// // //  value={searchQuery} 
// // //  onChangeText={setSearchQuery}
// // //  />
// // //  </View>
// // //  <TouchableOpacity style={[styles.addButton, styles.shadow]} onPress={() => {playClickSound(); router.push({ pathname: '/(transaction)/add-contact', params: { returnTo: '/(transaction)/transfer' } })}}>
// // //  <Ionicons name="add-circle-outline" size={30} color={Colors.primary} />
// // //  <Text style={styles.addButtonText}>Add Contact</Text>
// // //  </TouchableOpacity>
 
// // //  {pinnedContacts.length > 0 && (
// // //  <View style={styles.section}>
// // //  <Text style={styles.sectionTitle}>Pinned Contacts</Text>
// // //  <ContactList 
// // //  contacts={pinnedContacts} 
// // //  onContactPress={handleContactPress}
// // //  showActions={isEditMode} 
// // //  />
// // //  </View>
// // //  )}
// // //  <View style={styles.section}>
// // //  <Text style={styles.sectionTitle}>All Contacts</Text>
// // //  <ContactList 
// // //  contacts={allContacts} 
// // //  onContactPress={handleContactPress} 
// // //  showActions={isEditMode}
// // //  />
// // //  </View>
// // //  </ScrollView>
// // //  </SafeAreaView>
// // //  );
// // // }

// // // const styles = StyleSheet.create({
// // //  container: { flex: 1, backgroundColor: Colors.background },
// // //  header: { 
// // //  paddingHorizontal: 10, 
// // //  paddingVertical: 12,
// // //  flexDirection: 'row',
// // //  justifyContent: 'space-between',
// // //  alignItems: 'center',
// // //  paddingRight: 20,
// // //  },
// // //  backButton: { flexDirection: 'row', alignItems: 'center' },
// // //  backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
// // //  editButtonText: {
// // //  fontFamily: 'Inter_600SemiBold', 
// // //  fontSize: 18, 
// // //  color: Colors.primary,
// // //  backgroundColor: Colors.highlight,
// // //  paddingVertical: 8,
// // //  paddingHorizontal: 16,
// // //  borderRadius: 12,
// // //  overflow: 'hidden'
// // //  },
// // //  content: { flex: 1, paddingHorizontal: 20 },
// // //  title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 16, textAlign: 'center' },
// // //  searchContainer: { marginBottom: 16 },
// // //  searchInput: { backgroundColor: Colors.primary, color: Colors.text_on_dark, borderRadius: 16, paddingVertical: 18, paddingHorizontal: 16, paddingLeft: 60, fontFamily: 'Inter_500Medium', fontSize: 24 },
// // //  searchIcon: { position: 'absolute', left: 20, top: 20, zIndex: 1, opacity: 0.8 },
// // //  addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.highlight, borderRadius: 16, padding: 18, justifyContent: 'flex-start', paddingLeft: 20, marginBottom: 24 },
// // //  addButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginLeft: 12 },
// // //  section: { marginBottom: 24 },
// // //  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginBottom: 12 },
// // //  shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4, },
// // // });

// // // //let , const, var 
// // // // let b = 10
// // // // let a = {a : 10} 
// // // // let array = [1,2,3,4,5]
// // // // console.log(a.a) // 10
// // // //console.log(b) // 10
// // // //console.log(array[2]) // 3
// // // // let data = [{id: 1, name: 'John Doe', age: 30, gender: 'male'}, {id: 2, name: 'Jane Smith', age:]
// // // // let data.filter(item => item.age > 25) // [{id: 1, name: 'John Doe', age: 30, gender: 'male  }]

// // import React, { useState, useMemo } from 'react';
// // import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
// // import { Colors } from '../../constants/Colors';
// // import { Ionicons } from '@expo/vector-icons';
// // import { router } from 'expo-router';
// // import { useUserStore } from '../../store/useUserStore';
// // import useAudioFeedback from '../../hooks/useAudioFeedback';
// // import { useAuth } from '../../context/AuthContext';
// // import ContactList from '../../components/ContactList';

// // export default function TransferScreen() {
// //  const [searchQuery, setSearchQuery] = useState('');
// //  const { user } = useAuth();
// //  const { getContactById } = useUserStore.getState();
// //  const { playClickSound } = useAudioFeedback();
// //  const [isEditMode, setEditMode] = useState(false);

// //  if (!user) { return <SafeAreaView style={styles.container}><ActivityIndicator /></SafeAreaView>; }

// //  const { pinnedContacts, allContacts } = useMemo(() => {
// //  const liveContacts = user.contacts
// //  .map(contact => getContactById(contact.id))
// //  .filter(Boolean)
// //  .sort((a, b) => a.name.localeCompare(b.name));
 
// //  const filtered = !searchQuery 
// //  ? liveContacts 
// //  : liveContacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
 
// //  return { 
// //  pinnedContacts: filtered.filter(c => c.isPinned), 
// //  allContacts: filtered.filter(c => !c.isPinned) 
// //  };
// //  }, [user.contacts, searchQuery, getContactById]);
 
// //  const handleContactPress = (contact) => {
// //  if (isEditMode) return;
// //  playClickSound();
// //  router.push({ pathname: '/(transaction)/send', params: { contactId: contact.id } });
// //  };

// //  return (
// //  <SafeAreaView style={styles.container} edges={['top']}>
// //  <View style={styles.header}>
// //  <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// //  <Ionicons name="chevron-back" size={40} color={Colors.primary} />
// //  <Text style={styles.backButtonText}>Back</Text>
// //  </TouchableOpacity>
// //  <TouchableOpacity onPress={() => { playClickSound(); setEditMode(!isEditMode); }}>
// //  <Text style={styles.editButtonText}>{isEditMode ? 'Done' : 'Edit'}</Text>
// //  </TouchableOpacity>
// //  </View>
// //  <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
// //  <Text style={styles.title}>Transfer</Text>
// //  <View style={[styles.searchContainer, styles.shadow]}>
// //  <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
// //  <TextInput 
// //  placeholder="Search" 
// //  placeholderTextColor="rgba(255,255,255,0.7)" 
// //  style={styles.searchInput} 
// //  value={searchQuery} 
// //  onChangeText={setSearchQuery}
// //  />
// //  </View>
// //  <TouchableOpacity style={[styles.addButton, styles.shadow]} onPress={() => {playClickSound(); router.push({ pathname: '/(transaction)/add-contact', params: { returnTo: '/(transaction)/transfer' } })}}>
// //  <Ionicons name="add-circle-outline" size={30} color={Colors.primary} />
// //  <Text style={styles.addButtonText}>Add Contact</Text>
// //  </TouchableOpacity>
 
// //  {pinnedContacts.length > 0 && (
// //  <View style={styles.section}>
// //  <Text style={styles.sectionTitle}>Pinned Contacts</Text>
// //  <ContactList 
// //  contacts={pinnedContacts} 
// //  onContactPress={handleContactPress}
// //  showActions={isEditMode} 
// //  />
// //  </View>
// //  )}
// //  <View style={styles.section}>
// //  <Text style={styles.sectionTitle}>All Contacts</Text>
// //  <ContactList 
// //  contacts={allContacts} 
// //  onContactPress={handleContactPress} 
// //  showActions={isEditMode}
// //  />
// //  </View>
// //  </ScrollView>
// //  </SafeAreaView>
// //  );
// // }

// // const styles = StyleSheet.create({
// //  container: { flex: 1, backgroundColor: Colors.background },
// //  header: { 
// //  paddingHorizontal: 10, 
// //  paddingVertical: 12,
// //  flexDirection: 'row',
// //  justifyContent: 'space-between',
// //  alignItems: 'center',
// //  paddingRight: 20,
// //  },
// //  backButton: { flexDirection: 'row', alignItems: 'center' },
// //  backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
// //  editButtonText: {
// //  fontFamily: 'Inter_600SemiBold', 
// //  fontSize: 18, 
// //  color: Colors.primary,
// //  backgroundColor: Colors.highlight,
// //  paddingVertical: 8,
// //  paddingHorizontal: 16,
// //  borderRadius: 12,
// //  overflow: 'hidden'
// //  },
// //  content: { flex: 1, paddingHorizontal: 20 },
// //  title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 16, textAlign: 'center' },
// //  searchContainer: { marginBottom: 16 },
// //  searchInput: { backgroundColor: Colors.primary, color: Colors.text_on_dark, borderRadius: 16, paddingVertical: 18, paddingHorizontal: 16, paddingLeft: 60, fontFamily: 'Inter_500Medium', fontSize: 24 },
// //  searchIcon: { position: 'absolute', left: 20, top: 20, zIndex: 1, opacity: 0.8 },
// //  addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.highlight, borderRadius: 16, padding: 18, justifyContent: 'flex-start', paddingLeft: 20, marginBottom: 24 },
// //  addButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginLeft: 12 },
// //  section: { marginBottom: 24 },
// //  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginBottom: 12 },
// //  shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4, },
// // });

// import React, { useState, useMemo } from 'react';
// import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
// import { Colors } from '../../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useUserStore } from '../../store/useUserStore';
// import useAudioFeedback from '../../hooks/useAudioFeedback';
// import { useAuth } from '../../context/AuthContext';
// import ContactList from '../../components/ContactList';

// export default function TransferScreen() {
//  const [searchQuery, setSearchQuery] = useState('');
//  const { user } = useAuth();
//  const { getContactById } = useUserStore.getState();
//  const { playClickSound } = useAudioFeedback();
//  const [isEditMode, setEditMode] = useState(false);

//  if (!user) { return <SafeAreaView style={styles.container}><ActivityIndicator /></SafeAreaView>; }

//  const { pinnedContacts, allContacts } = useMemo(() => {
//  const liveContacts = user.contacts
//  .map(contact => getContactById(contact.id))
//  .filter(Boolean)
//  .sort((a, b) => a.name.localeCompare(b.name));
 
//  const filtered = !searchQuery 
//  ? liveContacts 
//  : liveContacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
 
//  return { 
//  pinnedContacts: filtered.filter(c => c.isPinned), 
//  allContacts: filtered.filter(c => !c.isPinned) 
//  };
//  }, [user.contacts, searchQuery, getContactById]);
 
//  const handleContactPress = (contact) => {
//  if (isEditMode) return;
//  playClickSound();
//  router.push({ pathname: '/(transaction)/send', params: { contactId: contact.id } });
//  };

//  const hasContacts = pinnedContacts.length > 0 || allContacts.length > 0;

//  return (
//  <SafeAreaView style={styles.container} edges={['top']}>
//  <View style={styles.header}>
//  <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//  <Ionicons name="chevron-back" size={40} color={Colors.primary} />
//  <Text style={styles.backButtonText}>Back</Text>
//  </TouchableOpacity>
//  </View>
//  <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
//  <Text style={styles.title}>Transfer</Text>
//  <View style={[styles.searchContainer, styles.shadow]}>
//  <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
//  <TextInput 
//  placeholder="Search" 
//  placeholderTextColor="rgba(255,255,255,0.7)" 
//  style={styles.searchInput} 
//  value={searchQuery} 
//  onChangeText={setSearchQuery}
//  />
//  </View>
//  <TouchableOpacity style={[styles.actionButton, styles.shadow]} onPress={() => {playClickSound(); router.push({ pathname: '/(transaction)/add-contact', params: { returnTo: '/(transaction)/transfer' } })}}>
//  <Ionicons name="add-circle-outline" size={30} color={Colors.primary} />
//  <Text style={styles.actionButtonText}>Add Contact</Text>
//  </TouchableOpacity>
 
//  {hasContacts && (
//     <TouchableOpacity 
//         style={[styles.actionButton, styles.shadow]} 
//         onPress={() => { playClickSound(); setEditMode(!isEditMode); }}>
//         <Ionicons name={isEditMode ? "checkmark-done-outline" : "pencil-outline"} size={30} color={Colors.primary} />
//         <Text style={styles.actionButtonText}>{isEditMode ? 'Done Editing' : 'Edit Contacts'}</Text>
//     </TouchableOpacity>
//  )}
 
//  {pinnedContacts.length > 0 && (
//  <View style={styles.section}>
//  <Text style={styles.sectionTitle}>Pinned Contacts</Text>
//  <ContactList 
//  contacts={pinnedContacts} 
//  onContactPress={handleContactPress}
//  showActions={isEditMode} 
//  />
//  </View>
//  )}
//  <View style={styles.section}>
//  <Text style={styles.sectionTitle}>All Contacts</Text>
//  <ContactList 
//  contacts={allContacts} 
//  onContactPress={handleContactPress} 
//  showActions={isEditMode}
//  />
//  </View>
//  </ScrollView>
//  </SafeAreaView>
//  );
// }

// const styles = StyleSheet.create({
//  container: { flex: 1, backgroundColor: Colors.background },
//  header: { 
//   paddingHorizontal: 10, 
//   paddingVertical: 12,
//   alignSelf: 'flex-start',
//  },
//  backButton: { flexDirection: 'row', alignItems: 'center' },
//  backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
//  content: { flex: 1, paddingHorizontal: 20 },
//  title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 16, textAlign: 'center' },
//  searchContainer: { marginBottom: 16 },
//  searchInput: { backgroundColor: Colors.primary, color: Colors.text_on_dark, borderRadius: 16, paddingVertical: 18, paddingHorizontal: 16, paddingLeft: 60, fontFamily: 'Inter_500Medium', fontSize: 24 },
//  searchIcon: { position: 'absolute', left: 20, top: 20, zIndex: 1, opacity: 0.8 },
//  actionButton: { 
//   flexDirection: 'row', 
//   alignItems: 'center', 
//   backgroundColor: Colors.highlight, 
//   borderRadius: 16, 
//   padding: 18, 
//   justifyContent: 'flex-start', 
//   paddingLeft: 20, 
//   marginBottom: 16 
// },
//  actionButtonText: { 
//   fontFamily: 'Inter_600SemiBold', 
//   fontSize: 22, 
//   color: Colors.text_primary, 
//   marginLeft: 12 
// },
//  section: { marginBottom: 24 },
//  sectionTitle: { 
//   fontFamily: 'Inter_600SemiBold', 
//   fontSize: 22, 
//   color: Colors.primary,
//   marginBottom: 12,
//  },
//  shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4, },
// });

import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useUserStore } from '../../store/useUserStore';
import useAudioFeedback from '../../hooks/useAudioFeedback';
import { useAuth } from '../../context/AuthContext';
import ContactList from '../../components/ContactList';

export default function TransferScreen() {
 const [searchQuery, setSearchQuery] = useState('');
 const { user } = useAuth();
 const { getContactById } = useUserStore.getState();
 const { playClickSound } = useAudioFeedback();
 const [isEditMode, setEditMode] = useState(false);
 const insets = useSafeAreaInsets();

 if (!user) { return <View style={styles.container}><ActivityIndicator /></View>; }

 const { pinnedContacts, allContacts } = useMemo(() => {
 const liveContacts = user.contacts
 .map(contact => getContactById(contact.id))
 .filter(Boolean)
 .sort((a, b) => a.name.localeCompare(b.name));
 
 const filtered = !searchQuery 
 ? liveContacts 
 : liveContacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
 
 return { 
 pinnedContacts: filtered.filter(c => c.isPinned), 
 allContacts: filtered.filter(c => !c.isPinned) 
 };
 }, [user.contacts, searchQuery, getContactById]);
 
 const handleContactPress = (contact) => {
 if (isEditMode) return;
 playClickSound();
 router.push({ pathname: '/(transaction)/send', params: { contactId: contact.id } });
 };

 const hasContacts = pinnedContacts.length > 0 || allContacts.length > 0;

 return (
 <View style={[styles.container, { paddingTop: insets.top }]}>
 <View style={styles.header}>
 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
 <Ionicons name="chevron-back" size={40} color={Colors.primary} />
 <Text style={styles.backButtonText}>Back</Text>
 </TouchableOpacity>
 </View>
 <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
 <Text style={styles.title}>Transfer</Text>
 <View style={[styles.searchContainer, styles.shadow]}>
 <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
 <TextInput 
 placeholder="Search" 
 placeholderTextColor="rgba(255,255,255,0.7)" 
 style={styles.searchInput} 
 value={searchQuery} 
 onChangeText={setSearchQuery}
 />
 </View>
 <TouchableOpacity style={[styles.actionButton, styles.shadow]} onPress={() => {playClickSound(); router.push({ pathname: '/(transaction)/add-contact', params: { returnTo: '/(transaction)/transfer' } })}}>
 <Ionicons name="add-circle-outline" size={30} color={Colors.primary} />
 <Text style={styles.actionButtonText}>Add Contact</Text>
 </TouchableOpacity>
 
 {hasContacts && (
    <TouchableOpacity 
        style={[styles.actionButton, styles.shadow]} 
        onPress={() => { playClickSound(); setEditMode(!isEditMode); }}>
        <Ionicons name={isEditMode ? "checkmark-done-outline" : "pencil-outline"} size={30} color={Colors.primary} />
        <Text style={styles.actionButtonText}>{isEditMode ? 'Done Editing' : 'Edit Contacts'}</Text>
    </TouchableOpacity>
 )}
 
 {pinnedContacts.length > 0 && (
 <View style={styles.section}>
 <Text style={styles.sectionTitle}>Pinned Contacts</Text>
 <ContactList 
 contacts={pinnedContacts} 
 onContactPress={handleContactPress}
 showActions={isEditMode} 
 />
 </View>
 )}
 <View style={styles.section}>
 <Text style={styles.sectionTitle}>All Contacts</Text>
 <ContactList 
 contacts={allContacts} 
 onContactPress={handleContactPress} 
 showActions={isEditMode}
 />
 </View>
 </ScrollView>
 </View>
 );
}

const styles = StyleSheet.create({
 container: { flex: 1, backgroundColor: Colors.background },
 header: { 
  paddingHorizontal: 10, 
  paddingVertical: 12,
  alignSelf: 'flex-start',
 },
 backButton: { flexDirection: 'row', alignItems: 'center' },
 backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
 content: { flex: 1, paddingHorizontal: 20 },
 title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 16, textAlign: 'center' },
 searchContainer: { marginBottom: 16 },
 searchInput: { backgroundColor: Colors.primary, color: Colors.text_on_dark, borderRadius: 16, paddingVertical: 18, paddingHorizontal: 16, paddingLeft: 60, fontFamily: 'Inter_500Medium', fontSize: 24 },
 searchIcon: { position: 'absolute', left: 20, top: 20, zIndex: 1, opacity: 0.8 },
 actionButton: { 
  flexDirection: 'row', 
  alignItems: 'center', 
  backgroundColor: Colors.highlight, 
  borderRadius: 16, 
  padding: 18, 
  justifyContent: 'flex-start', 
  paddingLeft: 20, 
  marginBottom: 16 
},
 actionButtonText: { 
  fontFamily: 'Inter_600SemiBold', 
  fontSize: 22, 
  color: Colors.text_primary, 
  marginLeft: 12 
},
 section: { marginBottom: 24 },
 sectionTitle: { 
  fontFamily: 'Inter_600SemiBold', 
  fontSize: 22, 
  color: Colors.primary,
  marginBottom: 12,
 },
 shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4, },
});