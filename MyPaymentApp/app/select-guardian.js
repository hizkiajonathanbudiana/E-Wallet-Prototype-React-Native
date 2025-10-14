// // // // FILE: app/select-guardian.js
// // // import React, { useState, useMemo } from 'react';
// // // import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, Alert, ActivityIndicator, TextInput, ScrollView } from 'react-native';
// // // import { Colors } from '../constants/Colors';
// // // import { Ionicons } from '@expo/vector-icons';
// // // import { router } from 'expo-router';
// // // import { useUserStore } from '../store/useUserStore';
// // // import useAudioFeedback from '../hooks/useAudioFeedback';
// // // import { Image } from 'expo-image';
// // // import { useAuth } from '../context/AuthContext';
// // // import CustomAlertModal from '../components/CustomAlertModal';
// // // import CustomPromptModal from '../components/CustomPromptModal';
// // // import ContactList from '../components/ContactList';

// // // export default function SelectGuardianScreen() {
// // //     const [searchQuery, setSearchQuery] = useState('');
// // //     const { user: authUser } = useAuth();
// // //     const { users, requestGuardian } = useUserStore();
// // //     const user = authUser ? users[authUser.id] : null;
// // //     const { playClickSound } = useAudioFeedback();

// // //     if (!user) { return <SafeAreaView style={styles.container}><ActivityIndicator /></SafeAreaView>; }

// // //     const allContacts = useMemo(() => {
// // //         const liveContacts = user.contacts.map(contact => users[contact.id] ? { ...contact, ...users[contact.id] } : contact)
// // //             .sort((a, b) => a.name.localeCompare(b.name));
// // //         if (!searchQuery) return liveContacts;
// // //         return liveContacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
// // //     }, [user.contacts, users, searchQuery]);

// // //     const handleSelect = (contact) => {
// // //         playClickSound();
// // //         requestGuardian(contact.id);
// // //     };

// // //     return (
// // //         <SafeAreaView style={styles.container}>
// // //             <View style={styles.header}><TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}><Ionicons name="chevron-back" size={40} color={Colors.primary} /><Text style={styles.backButtonText}>Back</Text></TouchableOpacity></View>
// // //             <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
// // //                 <Text style={styles.title}>Select Guardian</Text>
// // //                 <Text style={styles.subtitle}>Only registered users (not greyed out) can be selected as a guardian.</Text>
// // //                 <TouchableOpacity style={[styles.addButton, styles.shadow]} onPress={() => {playClickSound(); router.push({ pathname: '/(transaction)/add-contact', params: { returnTo: '/select-guardian' } })}}><Ionicons name="add-circle-outline" size={30} color={Colors.primary} /><Text style={styles.addButtonText}>Add Contact</Text></TouchableOpacity>

// // //                 <View style={styles.section}>
// // //                     <Text style={styles.sectionTitle}>Your Contacts</Text>
// // //                     <ContactList 
// // //                         contacts={allContacts} 
// // //                         onContactPress={handleSelect} 
// // //                         isSelectable={(item) => !!users[item.id]} // Kirim fungsi untuk menentukan apakah bisa dipilih
// // //                     />
// // //                 </View>
// // //             </ScrollView>
// // //         </SafeAreaView>
// // //     );
// // // }

// // // const styles = StyleSheet.create({
// // //     container: { flex: 1, backgroundColor: Colors.background },
// // //     header: { paddingHorizontal: 10, paddingVertical: 12 },
// // //     backButton: { flexDirection: 'row', alignItems: 'center' },
// // //     backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
// // //     content: { flex: 1, paddingHorizontal: 20 },
// // //     title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 4, textAlign: 'center' },
// // //     subtitle: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_secondary, textAlign: 'center', marginBottom: 20, paddingHorizontal: 10 },
// // //     addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.highlight, borderRadius: 16, padding: 18, justifyContent: 'flex-start', paddingLeft: 20, marginBottom: 24 },
// // //     addButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginLeft: 12 },
// // //     section: { marginBottom: 24 },
// // //     sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginBottom: 12 },
// // //     shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4, },
// // // });

// // import React, { useState, useMemo } from 'react';
// // import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
// // import { Colors } from '../constants/Colors';
// // import { Ionicons } from '@expo/vector-icons';
// // import { router } from 'expo-router';
// // import { useUserStore } from '../store/useUserStore';
// // import useAudioFeedback from '../hooks/useAudioFeedback';
// // import { useAuth } from '../context/AuthContext';
// // import ContactList from '../components/ContactList';

// // export default function SelectGuardianScreen() {
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const { user: authUser } = useAuth();
// //   const { users, requestGuardian } = useUserStore();
// //   const user = authUser ? users[authUser.id] : null;
// //   const { playClickSound } = useAudioFeedback();

// //   if (!user) { return <SafeAreaView style={styles.container}><ActivityIndicator /></SafeAreaView>; }

// //   const allContacts = useMemo(() => {
// //     const liveContacts = user.contacts
// //       .map(contact => users[contact.id] ? { ...contact, ...users[contact.id] } : contact)
// //       .sort((a, b) => a.name.localeCompare(b.name));
// //     if (!searchQuery) return liveContacts;
// //     return liveContacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
// //   }, [user.contacts, users, searchQuery]);

// //   const handleSelect = (contact) => {
// //     playClickSound();
// //     requestGuardian(contact.id);
// //   };

// //   return (
// //     <SafeAreaView style={styles.container}>
// //       <View style={styles.header}><TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}><Ionicons name="chevron-back" size={40} color={Colors.primary} /><Text style={styles.backButtonText}>Back</Text></TouchableOpacity></View>
// //       <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
// //         <Text style={styles.title}>Select Guardian</Text>
// //         <Text style={styles.subtitle}>Only registered users (not greyed out) can be selected as a guardian.</Text>
// //         <TouchableOpacity style={[styles.addButton, styles.shadow]} onPress={() => {playClickSound(); router.push({ pathname: '/(transaction)/add-contact', params: { returnTo: '/select-guardian' } })}}><Ionicons name="add-circle-outline" size={30} color={Colors.primary} /><Text style={styles.addButtonText}>Add Contact</Text></TouchableOpacity>

// //         <View style={styles.section}>
// //           <Text style={styles.sectionTitle}>Your Contacts</Text>
// //           <ContactList 
// //             contacts={allContacts} 
// //             onContactPress={handleSelect} 
// //             isSelectable={(item) => !!users[item.id]}
// //           />
// //         </View>
// //       </ScrollView>
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: Colors.background },
// //   header: { paddingHorizontal: 10, paddingVertical: 12 },
// //   backButton: { flexDirection: 'row', alignItems: 'center' },
// //   backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
// //   content: { flex: 1, paddingHorizontal: 20 },
// //   title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 4, textAlign: 'center' },
// //   subtitle: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_secondary, textAlign: 'center', marginBottom: 20, paddingHorizontal: 10 },
// //   addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.highlight, borderRadius: 16, padding: 18, justifyContent: 'flex-start', paddingLeft: 20, marginBottom: 24 },
// //   addButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginLeft: 12 },
// //   section: { marginBottom: 24 },
// //   sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginBottom: 12 },
// //   shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4, },
// // });

// import React, { useState, useMemo } from 'react';
// import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useUserStore } from '../store/useUserStore';
// import useAudioFeedback from '../hooks/useAudioFeedback';
// import { useAuth } from '../context/AuthContext';
// import ContactList from '../components/ContactList';

// export default function SelectGuardianScreen() {
//   const [searchQuery, setSearchQuery] = useState('');
//   const { user: authUser } = useAuth();
//   const { users, requestGuardian } = useUserStore();
//   const user = authUser ? users[authUser.id] : null;
//   const { playClickSound } = useAudioFeedback();

//   if (!user) { return <SafeAreaView style={styles.container}><ActivityIndicator /></SafeAreaView>; }

//   const allContacts = useMemo(() => {
//     const liveContacts = user.contacts
//       .map(contact => users[contact.id] ? { ...contact, ...users[contact.id] } : contact)
//       .sort((a, b) => a.name.localeCompare(b.name));
//     if (!searchQuery) return liveContacts;
//     return liveContacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
//   }, [user.contacts, users, searchQuery]);

//   const handleSelect = (contact) => {
//     playClickSound();
//     requestGuardian(contact.id);
//   };

//   return (
//     <SafeAreaView style={styles.container} edges={['top']}>
//       <View style={styles.header}><TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}><Ionicons name="chevron-back" size={40} color={Colors.primary} /><Text style={styles.backButtonText}>Back</Text></TouchableOpacity></View>
//       <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
//         <Text style={styles.title}>Select Guardian</Text>
//         <Text style={styles.subtitle}>Only registered users (not greyed out) can be selected as a guardian.</Text>
//         <TouchableOpacity style={[styles.addButton, styles.shadow]} onPress={() => {playClickSound(); router.push({ pathname: '/(transaction)/add-contact', params: { returnTo: '/select-guardian' } })}}><Ionicons name="add-circle-outline" size={30} color={Colors.primary} /><Text style={styles.addButtonText}>Add Contact</Text></TouchableOpacity>

//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Your Contacts</Text>
//           <ContactList 
//             contacts={allContacts} 
//             onContactPress={handleSelect} 
//             isSelectable={(item) => !!users[item.id]}
//           />
//         </View>
//       </ScrollView>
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
//   backButton: { flexDirection: 'row', alignItems: 'center' },
//   backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
//   content: { flex: 1, paddingHorizontal: 20 },
//   title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 4, textAlign: 'center' },
//   subtitle: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_secondary, textAlign: 'center', marginBottom: 20, paddingHorizontal: 10 },
//   addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.highlight, borderRadius: 16, padding: 18, justifyContent: 'flex-start', paddingLeft: 20, marginBottom: 24 },
//   addButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginLeft: 12 },
//   section: { marginBottom: 24 },
//   sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginBottom: 12 },
//   shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4, },
// });

import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useUserStore } from '../store/useUserStore';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { useAuth } from '../context/AuthContext';
import ContactList from '../components/ContactList';

export default function SelectGuardianScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const { user: authUser } = useAuth();
  const { users, requestGuardian } = useUserStore();
  const user = authUser ? users[authUser.id] : null;
  const { playClickSound } = useAudioFeedback();
  const insets = useSafeAreaInsets();

  if (!user) { return <View style={styles.container}><ActivityIndicator /></View>; }

  const allContacts = useMemo(() => {
    const liveContacts = user.contacts
      .map(contact => users[contact.id] ? { ...contact, ...users[contact.id] } : contact)
      .sort((a, b) => a.name.localeCompare(b.name));
    if (!searchQuery) return liveContacts;
    return liveContacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [user.contacts, users, searchQuery]);

  const handleSelect = (contact) => {
    playClickSound();
    requestGuardian(contact.id);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}><TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}><Ionicons name="chevron-back" size={40} color={Colors.primary} /><Text style={styles.backButtonText}>Back</Text></TouchableOpacity></View>
      <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Select Guardian</Text>
        <Text style={styles.subtitle}>Only registered users (not greyed out) can be selected as a guardian.</Text>
        <TouchableOpacity style={[styles.addButton, styles.shadow]} onPress={() => {playClickSound(); router.push({ pathname: '/(transaction)/add-contact', params: { returnTo: '/select-guardian' } })}}><Ionicons name="add-circle-outline" size={30} color={Colors.primary} /><Text style={styles.addButtonText}>Add Contact</Text></TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Contacts</Text>
          <ContactList 
            contacts={allContacts} 
            onContactPress={handleSelect} 
            isSelectable={(item) => !!users[item.id]}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 10, paddingVertical: 12, alignSelf: 'flex-start' },
  backButton: { flexDirection: 'row', alignItems: 'center' },
  backButtonText: { color: Colors.primary, fontSize: 22, fontFamily: 'Inter_500Medium', marginLeft: -5 },
  content: { flex: 1, paddingHorizontal: 20 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.primary, marginBottom: 4, textAlign: 'center' },
  subtitle: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_secondary, textAlign: 'center', marginBottom: 20, paddingHorizontal: 10 },
  addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.highlight, borderRadius: 16, padding: 18, justifyContent: 'flex-start', paddingLeft: 20, marginBottom: 24 },
  addButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginLeft: 12 },
  section: { marginBottom: 24 },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary, marginBottom: 12 },
  shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4, },
});