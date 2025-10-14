// // FILE: app/feedback.js
// import React from 'react';
// import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';

// export default function FeedbackScreen() {
//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => router.back()}>
//           <Ionicons name="chevron-back" size={28} color={Colors.text_primary} />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Send Feedback</Text>
//         <View style={{ width: 28 }} />
//       </View>
//       <View style={styles.content}>
//         <Ionicons name="chatbox-ellipses-outline" size={80} color={Colors.text_secondary} />
//         <Text style={styles.title}>Feature In Development</Text>
//         <Text style={styles.subtitle}>
//           This section is currently under construction. We appreciate your patience!
//         </Text>
//         <TouchableOpacity style={styles.button} onPress={() => router.back()}>
//           <Text style={styles.buttonText}>Go Back</Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: Colors.background },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: Colors.card_bg,
//   },
//   headerTitle: {
//     fontFamily: 'Inter_600SemiBold',
//     fontSize: 18,
//     color: Colors.text_primary,
//   },
//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   title: {
//     fontFamily: 'Inter_700Bold',
//     fontSize: 24,
//     color: Colors.text_primary,
//     marginTop: 20,
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontFamily: 'Inter_400Regular',
//     fontSize: 16,
//     color: Colors.text_secondary,
//     textAlign: 'center',
//     marginBottom: 30,
//     lineHeight: 24,
//   },
//   button: {
//     backgroundColor: Colors.primary,
//     paddingVertical: 16,
//     paddingHorizontal: 32,
//     borderRadius: 16,
//   },
//   buttonText: {
//     fontFamily: 'Inter_600SemiBold',
//     fontSize: 18,
//     color: Colors.text_on_dark,
//   },
// });

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function FeedbackScreen() {
 return (
 <SafeAreaView style={styles.container} edges={['top']}>
 <View style={styles.header}>
<TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
<Ionicons name="chevron-back" size={40} color={Colors.primary} />
<Text style={styles.backButtonText}>Back</Text>
</TouchableOpacity>
 </View>
 <View style={styles.content}>
 <Ionicons name="chatbox-ellipses-outline" size={80} color={Colors.text_secondary} />
 <Text style={styles.title}>Feature In Development</Text>
 <Text style={styles.subtitle}>
 This section is currently under construction. We appreciate your patience!
 </Text>
 <TouchableOpacity style={styles.button} onPress={() => router.back()}>
 <Text style={styles.buttonText}>Go Back Home</Text>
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
 content: {
 flex: 1,
 justifyContent: 'center',
 alignItems: 'center',
 padding: 20,
 },
 title: {
 fontFamily: 'Inter_700Bold',
 fontSize: 32,
 color: Colors.text_primary,
 marginTop: 20,
 marginBottom: 8,
 },
 subtitle: {
 fontFamily: 'Inter_400Regular',
 fontSize: 18,
 color: Colors.text_secondary,
 textAlign: 'center',
 marginBottom: 30,
 lineHeight: 28,
 },
 button: {
 backgroundColor: Colors.primary,
 paddingVertical: 16,
 paddingHorizontal: 32,
 borderRadius: 16,
 },
 buttonText: {
 fontFamily: 'Inter_600SemiBold',
 fontSize: 20,
 color: Colors.text_on_dark,
 },
});