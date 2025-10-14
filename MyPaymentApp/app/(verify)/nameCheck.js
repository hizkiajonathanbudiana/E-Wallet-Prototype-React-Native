// import React from 'react';
// import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator } from 'react-native';
// import { Colors } from '../../constants/Colors';
// import { useLocalSearchParams, router } from 'expo-router';
// import { useUserStore } from '../../store/useUserStore';
// import { Ionicons } from '@expo/vector-icons';
// import { Image } from 'expo-image';
// import useAudioFeedback from '../../hooks/useAudioFeedback';

// export default function NameCheckScreen() {
// const params = useLocalSearchParams();
// const { getContactById } = useUserStore();
// const { playClickSound } = useAudioFeedback();
// const contact = getContactById(params.contactId);

// if (!contact) {
// return <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View>
// }

// const handleResponse = (nameCheckResponse) => {
// playClickSound();
// if (params.faceCheck === 'yes' && nameCheckResponse === 'yes') {
// router.push({ pathname: '/(verify)/success', params });
// } else {
// router.push({ pathname: '/(verify)/warning', params });
// }
// };

// return (
// <SafeAreaView style={styles.container} edges={['top']}>
// <View style={styles.header}>
// <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// <Ionicons name="chevron-back" size={40} color={Colors.text_on_dark} />
// <Text style={styles.backButtonText}>Back</Text>
// </TouchableOpacity>
// <Text style={styles.headerTitle}>Security Check</Text>
// </View>
// <View style={styles.card}>
// <View style={styles.content}>
// <Text style={styles.subtitle}>And do you recognize this name?</Text>
// <Image 
// source={contact.profilePicture} 
// placeholder={contact.initials} 
// style={styles.profileBubble} 
// contentFit="cover" 
// />
// <Text style={styles.profileName}>{contact.name}</Text>
// </View>
// <View style={styles.footer}>
// <View style={styles.buttonContainer}>
// <TouchableOpacity style={[styles.button, styles.noButton]} onPress={() => handleResponse('no')}>
// <Text style={[styles.buttonText, styles.noButtonText]}>NO</Text>
// </TouchableOpacity>
// <TouchableOpacity style={[styles.button, styles.yesButton]} onPress={() => handleResponse('yes')}>
// <Text style={styles.buttonText}>YES</Text>
// </TouchableOpacity>
// </View>
// </View>
// </View>
// </SafeAreaView>
// );
// }

// const styles = StyleSheet.create({
// container: { flex: 1, backgroundColor: Colors.primary },
// loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
// header: {
// paddingHorizontal: 10,
// paddingVertical: 12,
// },
// backButton: {
// flexDirection: 'row',
// alignItems: 'center',
// alignSelf: 'flex-start',
// },
// backButtonText: {
// color: Colors.text_on_dark,
// fontSize: 22,
// fontFamily: 'Inter_500Medium',
// marginLeft: -5,
// },
// headerTitle: {
// fontFamily: 'Inter_700Bold',
// fontSize: 32,
// color: Colors.text_on_dark,
// textAlign: 'center',
// marginTop: 8,
// },
// card: {
// flex: 1,
// backgroundColor: Colors.background,
// borderTopLeftRadius: 24,
// borderTopRightRadius: 24,
// justifyContent: 'space-between'
// },
// content: { 
// flex: 1, 
// paddingHorizontal: 20,
// alignItems: 'center',
// justifyContent: 'center',
// paddingBottom: 40,
// },
// subtitle: { 
// fontFamily: 'Inter_500Medium', 
// fontSize: 22, 
// textAlign: 'center', 
// color: Colors.text_secondary, 
// marginBottom: 30,
// lineHeight: 30,
// },
// profileBubble: { 
// width: 200, 
// height: 200, 
// borderRadius: 100, 
// backgroundColor: Colors.card_bg, 
// justifyContent: 'center', 
// alignItems: 'center', 
// borderWidth: 4, 
// borderColor: Colors.secondary,
// overflow: 'hidden',
// marginBottom: 24,
// },
// profileName: { 
// fontFamily: 'Inter_700Bold', 
// fontSize: 36, 
// textAlign: 'center', 
// color: Colors.text_primary 
// },
// footer: {
// padding: 20,
// paddingBottom: 40,
// borderTopWidth: 1,
// borderTopColor: '#E5E7EB',
// },
// buttonContainer: { 
// flexDirection: 'row', 
// justifyContent: 'space-between', 
// width: '100%', 
// },
// button: { 
// flex: 1, 
// paddingVertical: 18, 
// borderRadius: 16, 
// alignItems: 'center',
// shadowColor: "#000",
// shadowOffset: { width: 0, height: 2 },
// shadowOpacity: 0.15,
// shadowRadius: 3.84,
// elevation: 5,
// },
// yesButton: { 
// backgroundColor: Colors.primary, 
// marginLeft: 8 
// },
// noButton: { 
// backgroundColor: Colors.highlight, 
// marginRight: 8,
// },
// buttonText: { 
// fontFamily: 'Inter_700Bold', 
// fontSize: 24, 
// color: Colors.text_on_dark 
// },
// noButtonText: {
// color: Colors.primary,
// },
// });

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { useLocalSearchParams, router } from 'expo-router';
import { useUserStore } from '../../store/useUserStore';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import useAudioFeedback from '../../hooks/useAudioFeedback';

export default function NameCheckScreen() {
const params = useLocalSearchParams();
const { getContactById } = useUserStore();
const { playClickSound } = useAudioFeedback();
const contact = getContactById(params.contactId);
const insets = useSafeAreaInsets();

if (!contact) {
return <View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View>
}

const handleResponse = (nameCheckResponse) => {
playClickSound();
if (params.faceCheck === 'yes' && nameCheckResponse === 'yes') {
router.push({ pathname: '/(verify)/success', params });
} else {
router.push({ pathname: '/(verify)/warning', params });
}
};

return (
<View style={[styles.container, { paddingTop: insets.top }]}>
<View style={styles.header}>
<TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
<Ionicons name="chevron-back" size={40} color={Colors.text_on_dark} />
<Text style={styles.backButtonText}>Back</Text>
</TouchableOpacity>
<Text style={styles.headerTitle}>Security Check</Text>
</View>
<View style={styles.card}>
<View style={styles.content}>
<Text style={styles.subtitle}>And do you recognize this name?</Text>
<Image 
source={contact.profilePicture} 
placeholder={contact.initials} 
style={styles.profileBubble} 
contentFit="cover" 
/>
<Text style={styles.profileName}>{contact.name}</Text>
</View>
<View style={styles.footer}>
<View style={styles.buttonContainer}>
<TouchableOpacity style={[styles.button, styles.noButton]} onPress={() => handleResponse('no')}>
<Text style={[styles.buttonText, styles.noButtonText]}>NO</Text>
</TouchableOpacity>
<TouchableOpacity style={[styles.button, styles.yesButton]} onPress={() => handleResponse('yes')}>
<Text style={styles.buttonText}>YES</Text>
</TouchableOpacity>
</View>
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
fontSize: 22, 
textAlign: 'center', 
color: Colors.text_secondary, 
marginBottom: 30,
lineHeight: 30,
},
profileBubble: { 
width: 200, 
height: 200, 
borderRadius: 100, 
backgroundColor: Colors.card_bg, 
justifyContent: 'center', 
alignItems: 'center', 
borderWidth: 4, 
borderColor: Colors.secondary,
overflow: 'hidden',
marginBottom: 24,
},
profileName: { 
fontFamily: 'Inter_700Bold', 
fontSize: 36, 
textAlign: 'center', 
color: Colors.text_primary 
},
footer: {
padding: 20,
paddingBottom: 40,
borderTopWidth: 1,
borderTopColor: '#E5E7EB',
},
buttonContainer: { 
flexDirection: 'row', 
justifyContent: 'space-between', 
width: '100%', 
},
button: { 
flex: 1, 
paddingVertical: 18, 
borderRadius: 16, 
alignItems: 'center',
shadowColor: "#000",
shadowOffset: { width: 0, height: 2 },
shadowOpacity: 0.15,
shadowRadius: 3.84,
elevation: 5,
},
yesButton: { 
backgroundColor: Colors.primary, 
marginLeft: 8 
},
noButton: { 
backgroundColor: Colors.highlight, 
marginRight: 8,
},
buttonText: { 
fontFamily: 'Inter_700Bold', 
fontSize: 24, 
color: Colors.text_on_dark 
},
noButtonText: {
color: Colors.primary,
},
});