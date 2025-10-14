// // import React from 'react';
// // import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator } from 'react-native';
// // import { Colors } from '../../constants/Colors';
// // import { useLocalSearchParams, router } from 'expo-router';
// // import { useUserStore } from '../../store/useUserStore';
// // import { Image } from 'expo-image';
// // import { Ionicons } from '@expo/vector-icons';
// // import useAudioFeedback from '../../hooks/useAudioFeedback';

// // export default function VerifyInfoScreen() {
// //  const params = useLocalSearchParams();
// //  const { getContactById } = useUserStore();
// //  const { playClickSound } = useAudioFeedback();
// //  const contact = getContactById(params.contactId);

// //  if (!contact) {
// //  return (
// //  	<View style={styles.loadingContainer}>
// //  		<ActivityIndicator size="large" color={Colors.primary} />
// //  	</View>
// //  );
// //  }

// //  return (
// //  <SafeAreaView style={styles.container} edges={['top']}>
// //  	<View style={styles.header}>
// //  		<TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// //  			<Ionicons name="chevron-back" size={40} color={Colors.text_on_dark} />
// //  			<Text style={styles.backButtonText}>Cancel</Text>
// //  		</TouchableOpacity>
// //  		<Text style={styles.headerTitle}>Security Check</Text>
// //  	</View>
// //  	<View style={styles.card}>
// //  		<View style={styles.content}>
// //  			<Text style={styles.subtitle}>To make sure this transaction is secure, please review this information.</Text>
// //  			<Image source={contact.profilePicture} placeholder={contact.initials} style={styles.profileBubble} contentFit="cover" />
// //  			<Text style={styles.profileName}>{contact.name}</Text>
// //  			<Text style={styles.profileHandle}>@{params.contactId}</Text>
// //  		</View>
// //  		<View style={styles.footer}>
// //  			<TouchableOpacity style={[styles.button, styles.shadow]} onPress={() => { playClickSound(); router.push({ pathname: '/(verify)/faceCheck', params }); }}>
// //  				<Text style={styles.buttonText}>Start Verification</Text>
// //  			</TouchableOpacity>
// //  		</View>
// //  	</View>
// //  </SafeAreaView>
// //  );
// // }

// // const styles = StyleSheet.create({
// //  container: { flex: 1, backgroundColor: Colors.primary },
// //  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
// //  header: {
// //  	paddingHorizontal: 10,
// //  	paddingVertical: 12,
// //  },
// //  backButton: {
// //  	flexDirection: 'row',
// //  	alignItems: 'center',
// //  	alignSelf: 'flex-start',
// //  },
// //  backButtonText: {
// //  	color: Colors.text_on_dark,
// //  	fontSize: 22,
// //  	fontFamily: 'Inter_500Medium',
// //  	marginLeft: -5,
// //  },
// //  headerTitle: {
// //  	fontFamily: 'Inter_700Bold',
// //  	fontSize: 32,
// //  	color: Colors.text_on_dark,
// //  	textAlign: 'center',
// //  	marginTop: 8,
// //  },
// //  card: {
// //  	flex: 1,
// //  	backgroundColor: Colors.background,
// //  	borderTopLeftRadius: 24,
// //  	borderTopRightRadius: 24,
// //  	justifyContent: 'space-between'
// //  },
// //  content: { 
// //  	flex: 1, 
// //  	paddingHorizontal: 20,
// //  	alignItems: 'center',
// //  	justifyContent: 'center',
// //  	paddingBottom: 40,
// //  },
// //  subtitle: { 
// //  	fontFamily: 'Inter_500Medium', 
// //  	fontSize: 20, 
// //  	textAlign: 'center', 
// //  	color: Colors.text_secondary, 
// //  	marginBottom: 30,
// //  	lineHeight: 28,
// //  },
// //  profileBubble: { 
// //  	width: 150, 
// //  	height: 150, 
// //  	borderRadius: 75, 
// //  	backgroundColor: Colors.card_bg, 
// //  	justifyContent: 'center', 
// //  	alignItems: 'center', 
// //  	marginBottom: 16, 
// //  	borderWidth: 2, 
// //  	borderColor: Colors.primary
// //  },
// //  profileName: { 
// //  	fontFamily: 'Inter_700Bold', 
// //  	fontSize: 28, 
// //  	textAlign: 'center', 
// //  	color: Colors.text_primary 
// //  },
// //  profileHandle: { 
// //  	fontFamily: 'Inter_500Medium', 
// //  	fontSize: 18, 
// //  	textAlign: 'center', 
// //  	color: Colors.text_secondary 
// //  },
// //  footer: {
// //  	padding: 20,
// //  	paddingBottom: 40,
// //  	borderTopWidth: 1,
// //  	borderTopColor: '#E5E7EB',
// //  },
// //  button: { 
// //  	backgroundColor: Colors.primary, 
// //  	padding: 18, 
// //  	borderRadius: 16, 
// //  	alignItems: 'center', 
// //  },
// //  buttonText: { 
// //  	fontFamily: 'Inter_600SemiBold', 
// //  	fontSize: 22, 
// //  	color: Colors.text_on_dark 
// //  },
// //  shadow: {
// //  	shadowColor: "#000",
// //  	shadowOffset: { width: 0, height: 2 },
// //  	shadowOpacity: 0.15,
// //  	shadowRadius: 3.84,
// //  	elevation: 5,
// //  },
// // });

// import React from 'react';
// import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator } from 'react-native';
// import { Colors } from '../../constants/Colors';
// import { useLocalSearchParams, router } from 'expo-router';
// import { useUserStore } from '../../store/useUserStore';
// import { Image } from 'expo-image';
// import { Ionicons } from '@expo/vector-icons';
// import useAudioFeedback from '../../hooks/useAudioFeedback';

// export default function VerifyInfoScreen() {
//  const params = useLocalSearchParams();
//  const { getContactById } = useUserStore();
//  const { playClickSound } = useAudioFeedback();
//  const contact = getContactById(params.contactId);

//  if (!contact) {
//  return (
//     <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color={Colors.primary} />
//     </View>
//  );
//  }

//  return (
//  <SafeAreaView style={styles.container} edges={['top']}>
//     <View style={styles.header}>
//         <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//             <Ionicons name="chevron-back" size={40} color={Colors.text_on_dark} />
//             <Text style={styles.backButtonText}>Cancel</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Security Check</Text>
//     </View>
//     <View style={styles.card}>
//         <View style={styles.content}>
//             <Text style={styles.subtitle}>To make sure this transaction is secure, please review this information.</Text>
//             <Image source={contact.profilePicture} placeholder={contact.initials} style={styles.profileBubble} contentFit="cover" />
//             <Text style={styles.profileName}>{contact.name}</Text>
//             <Text style={styles.profileHandle}>@{params.contactId}</Text>
//         </View>
//         <View style={styles.footer}>
//             <TouchableOpacity style={[styles.button, styles.shadow]} onPress={() => { playClickSound(); router.push({ pathname: '/(verify)/faceCheck', params }); }}>
//                 <Text style={styles.buttonText}>Start Verification</Text>
//             </TouchableOpacity>
//         </View>
//     </View>
//  </SafeAreaView>
//  );
// }

// const styles = StyleSheet.create({
//  container: { flex: 1, backgroundColor: Colors.primary },
//  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
//  header: {
//     paddingHorizontal: 10,
//     paddingVertical: 12,
//  },
//  backButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     alignSelf: 'flex-start',
//  },
//  backButtonText: {
//     color: Colors.text_on_dark,
//     fontSize: 22,
//     fontFamily: 'Inter_500Medium',
//     marginLeft: -5,
//  },
//  headerTitle: {
//     fontFamily: 'Inter_700Bold',
//     fontSize: 32,
//     color: Colors.text_on_dark,
//     textAlign: 'center',
//     marginTop: 8,
//  },
//  card: {
//     flex: 1,
//     backgroundColor: Colors.background,
//     borderTopLeftRadius: 24,
//     borderTopRightRadius: 24,
//     justifyContent: 'space-between'
//  },
//  content: { 
//     flex: 1, 
//     paddingHorizontal: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingBottom: 40,
//  },
//  subtitle: { 
//     fontFamily: 'Inter_500Medium', 
//     fontSize: 20, 
//     textAlign: 'center', 
//     color: Colors.text_secondary, 
//     marginBottom: 30,
//     lineHeight: 28,
//  },
//  profileBubble: { 
//     width: 150, 
//     height: 150, 
//     borderRadius: 75, 
//     backgroundColor: Colors.card_bg, 
//     justifyContent: 'center', 
//     alignItems: 'center', 
//     marginBottom: 16, 
//     borderWidth: 2, 
//     borderColor: Colors.primary
//  },
//  profileName: { 
//     fontFamily: 'Inter_700Bold', 
//     fontSize: 28, 
//     textAlign: 'center', 
//     color: Colors.text_primary 
//  },
//  profileHandle: { 
//     fontFamily: 'Inter_500Medium', 
//     fontSize: 18, 
//     textAlign: 'center', 
//     color: Colors.text_secondary 
//  },
//  footer: {
//     padding: 20,
//     paddingBottom: 40,
//     borderTopWidth: 1,
//     borderTopColor: '#E5E7EB',
//  },
//  button: { 
//     backgroundColor: Colors.primary, 
//     padding: 18, 
//     borderRadius: 16, 
//     alignItems: 'center', 
//  },
//  buttonText: { 
//     fontFamily: 'Inter_600SemiBold', 
//     fontSize: 22, 
//     color: Colors.text_on_dark 
//  },
//  shadow: {
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.15,
//     shadowRadius: 3.84,
//     elevation: 5,
//  },
// });

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { useLocalSearchParams, router } from 'expo-router';
import { useUserStore } from '../../store/useUserStore';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import useAudioFeedback from '../../hooks/useAudioFeedback';

export default function VerifyInfoScreen() {
 const params = useLocalSearchParams();
 const { getContactById } = useUserStore();
 const { playClickSound } = useAudioFeedback();
 const contact = getContactById(params.contactId);
 const insets = useSafeAreaInsets();

 if (!contact) {
 return (
    <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
    </View>
 );
 }

 return (
 <View style={[styles.container, { paddingTop: insets.top }]}>
    <View style={styles.header}>
        <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
            <Ionicons name="chevron-back" size={40} color={Colors.text_on_dark} />
            <Text style={styles.backButtonText}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Security Check</Text>
    </View>
    <View style={styles.card}>
        <View style={styles.content}>
            <Text style={styles.subtitle}>To make sure this transaction is secure, please review this information.</Text>
            <Image source={contact.profilePicture} placeholder={contact.initials} style={styles.profileBubble} contentFit="cover" />
            <Text style={styles.profileName}>{contact.name}</Text>
            <Text style={styles.profileHandle}>@{params.contactId}</Text>
        </View>
        <View style={styles.footer}>
            <TouchableOpacity style={[styles.button, styles.shadow]} onPress={() => { playClickSound(); router.push({ pathname: '/(verify)/faceCheck', params }); }}>
                <Text style={styles.buttonText}>Start Verification</Text>
            </TouchableOpacity>
        </View>
    </View>
 </View>
 );
}

const styles = StyleSheet.create({
 container: { flex: 1, backgroundColor: Colors.primary },
 loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
 header: {
    paddingHorizontal: 10,
    paddingVertical: 12,
 },
 backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
 },
 backButtonText: {
    color: Colors.text_on_dark,
    fontSize: 22,
    fontFamily: 'Inter_500Medium',
    marginLeft: -5,
 },
 headerTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 32,
    color: Colors.text_on_dark,
    textAlign: 'center',
    marginTop: 8,
 },
 card: {
    flex: 1,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    justifyContent: 'space-between'
 },
 content: { 
    flex: 1, 
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40,
 },
 subtitle: { 
    fontFamily: 'Inter_500Medium', 
    fontSize: 20, 
    textAlign: 'center', 
    color: Colors.text_secondary, 
    marginBottom: 30,
    lineHeight: 28,
 },
 profileBubble: { 
    width: 150, 
    height: 150, 
    borderRadius: 75, 
    backgroundColor: Colors.card_bg, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 16, 
    borderWidth: 2, 
    borderColor: Colors.primary
 },
 profileName: { 
    fontFamily: 'Inter_700Bold', 
    fontSize: 28, 
    textAlign: 'center', 
    color: Colors.text_primary 
 },
 profileHandle: { 
    fontFamily: 'Inter_500Medium', 
    fontSize: 18, 
    textAlign: 'center', 
    color: Colors.text_secondary 
 },
 footer: {
    padding: 20,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
 },
 button: { 
    backgroundColor: Colors.primary, 
    padding: 18, 
    borderRadius: 16, 
    alignItems: 'center', 
 },
 buttonText: { 
    fontFamily: 'Inter_600SemiBold', 
    fontSize: 22, 
    color: Colors.text_on_dark 
 },
 shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 5,
 },
});