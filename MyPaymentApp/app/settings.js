// // FILE: app/settings.js
// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, Keyboard, ActivityIndicator } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useUserStore } from '../store/useUserStore';
// import useAudioFeedback from '../hooks/useAudioFeedback';
// import { useAuth } from '../context/AuthContext';

// export default function SettingsScreen() {
//     const { user } = useAuth();
//     const { setDailyLimit } = useUserStore();
//     const { playClickSound } = useAudioFeedback();
  
//     if (!user) {
//         return (
//             <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//                 <ActivityIndicator size="large" color={Colors.primary} />
//             </View>
//         );
//     }

//     const [limit, setLimit] = React.useState(user.dailyLimit.toString());

//     const handleSave = () => {
//         playClickSound();
//         const newLimit = parseFloat(limit);
//         if (isNaN(newLimit) || newLimit <= 0) {
//             Alert.alert("Invalid Amount", "Please enter a valid number greater than zero for the limit.");
//             return;
//         }
//         setDailyLimit(newLimit);
//         Keyboard.dismiss();
//         Alert.alert("Settings Saved", `Your daily transaction limit has been updated to ${newLimit.toLocaleString()} NTD$.`, [
//             { text: "OK", onPress: () => router.back() }
//         ]);
//     };

//     return (
//         <SafeAreaView style={styles.container}>
//             <View style={styles.header}>
//                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }}>
//                     <Ionicons name="chevron-back" size={28} color={Colors.text_primary} />
//                 </TouchableOpacity>
//                 <Text style={styles.headerTitle}>Settings</Text>
//                 <View style={{ width: 28 }} />
//             </View>
//             <View style={styles.content}>
//                 <View style={styles.settingItem}>
//                     <View style={styles.settingTextContainer}>
//                         <Ionicons name="shield-checkmark-outline" size={24} color={Colors.text_secondary} />
//                         <Text style={styles.settingLabel}>Daily Transaction Limit</Text>
//                     </View>
//                     <View style={styles.inputContainer}>
//                         <TextInput
//                             style={styles.input}
//                             value={limit}
//                             onChangeText={setLimit}
//                             keyboardType="numeric"
//                             placeholder="Enter amount"
//                         />
//                         <Text style={styles.currency}>NTD$</Text>
//                     </View>
//                 </View>
//             </View>
//             <View style={styles.footer}>
//                 <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
//                     <Text style={styles.saveButtonText}>Save Changes</Text>
//                 </TouchableOpacity>
//             </View>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: Colors.background },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E5E7EB',
//   },
//   headerTitle: {
//     fontFamily: 'Inter_600SemiBold',
//     fontSize: 18,
//     color: Colors.text_primary,
//   },
//   content: {
//     flex: 1,
//     padding: 20,
//   },
//   settingItem: {
//     backgroundColor: Colors.card_bg,
//     borderRadius: 16,
//     padding: 20,
//     borderWidth: 1,
//     borderColor: '#E5E7EB',
//   },
//   settingTextContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   settingLabel: {
//     fontFamily: 'Inter_600SemiBold',
//     fontSize: 18,
//     color: Colors.text_primary,
//     marginLeft: 12,
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: Colors.background,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: '#E5E7EB',
//     padding: 12,
//   },
//   input: {
//     flex: 1,
//     fontFamily: 'Inter_500Medium',
//     fontSize: 24,
//     color: Colors.text_primary,
//   },
//   currency: {
//     fontFamily: 'Inter_500Medium',
//     fontSize: 20,
//     color: Colors.text_secondary,
//     marginLeft: 8,
//   },
//   footer: {
//       padding: 20,
//       borderTopWidth: 1,
//       borderTopColor: '#E5E7EB',
//   },
//   saveButton: {
//       backgroundColor: Colors.primary,
//       padding: 18,
//       borderRadius: 16,
//       alignItems: 'center',
//   },
//   saveButtonText: {
//       fontFamily: 'Inter_600SemiBold',
//       fontSize: 18,
//       color: Colors.text_on_dark,
//   }
// });

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, Keyboard, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useUserStore } from '../store/useUserStore';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { useAuth } from '../context/AuthContext';

export default function SettingsScreen() {
 const { user } = useAuth();
 const { setDailyLimit } = useUserStore();
 const { playClickSound } = useAudioFeedback();
 
 if (!user) {
 return (
 <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
 <ActivityIndicator size="large" color={Colors.primary} />
 </View>
 );
 }

 const [limit, setLimit] = React.useState(user.dailyLimit.toString());

 const handleSave = () => {
 playClickSound();
 const newLimit = parseFloat(limit);
 if (isNaN(newLimit) || newLimit <= 0) {
 Alert.alert("Invalid Amount", "Please enter a valid number greater than zero for the limit.");
 return;
 }
 setDailyLimit(newLimit);
 Keyboard.dismiss();
 Alert.alert("Settings Saved", `Your daily transaction limit has been updated to ${newLimit.toLocaleString()} NTD$.`, [
 { text: "OK", onPress: () => router.back() }
 ]);
 };

 return (
 <SafeAreaView style={styles.container} edges={['top']}>
 <View style={styles.header}>
 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
 <Ionicons name="chevron-back" size={40} color={Colors.primary} />
 <Text style={styles.backButtonText}>Back</Text>
 </TouchableOpacity>
 </View>
 <View style={styles.content}>
 <Text style={styles.title}>Settings</Text>
 <View style={styles.settingItem}>
 <View style={styles.settingTextContainer}>
 <Ionicons name="shield-checkmark-outline" size={24} color={Colors.text_secondary} />
 <Text style={styles.settingLabel}>Daily Transaction Limit</Text>
 </View>
 <View style={styles.inputContainer}>
 <TextInput
 style={styles.input}
 value={limit}
 onChangeText={setLimit}
 keyboardType="numeric"
 placeholder="Enter amount"
 />
 <Text style={styles.currency}>NTD$</Text>
 </View>
 </View>
 </View>
 <View style={styles.footer}>
 <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
 <Text style={styles.saveButtonText}>Save Changes</Text>
 </TouchableOpacity>
 </View>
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
 content: {
 flex: 1,
 paddingHorizontal: 20,
 },
 settingItem: {
 backgroundColor: Colors.card_bg,
 borderRadius: 16,
 padding: 20,
 borderWidth: 1,
 borderColor: '#E5E7EB',
 },
 settingTextContainer: {
 flexDirection: 'row',
 alignItems: 'center',
 marginBottom: 16,
 },
 settingLabel: {
 fontFamily: 'Inter_600SemiBold',
 fontSize: 20,
 color: Colors.text_primary,
 marginLeft: 12,
 },
 inputContainer: {
 flexDirection: 'row',
 alignItems: 'center',
 backgroundColor: Colors.background,
 borderRadius: 12,
 borderWidth: 1,
 borderColor: '#E5E7EB',
 padding: 12,
 },
 input: {
 flex: 1,
 fontFamily: 'Inter_500Medium',
 fontSize: 24,
 color: Colors.text_primary,
 },
 currency: {
 fontFamily: 'Inter_500Medium',
 fontSize: 20,
 color: Colors.text_secondary,
 marginLeft: 8,
 },
 footer: {
 padding: 20,
 borderTopWidth: 1,
 borderTopColor: '#E5E7EB',
 },
 saveButton: {
 backgroundColor: Colors.primary,
 padding: 18,
 borderRadius: 16,
 alignItems: 'center',
 },
 saveButtonText: {
 fontFamily: 'Inter_600SemiBold',
 fontSize: 20,
 color: Colors.text_on_dark,
 }
});