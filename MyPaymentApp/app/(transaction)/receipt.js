// import React, { useEffect, useState, useMemo } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Platform, ActivityIndicator, ScrollView } from 'react-native';
// import { Colors } from '../../constants/Colors';
// import { useLocalSearchParams, router } from 'expo-router';
// import { useUserStore } from '../../store/useUserStore';
// import { format } from 'date-fns';
// import * as Clipboard from 'expo-clipboard';
// import { Ionicons } from '@expo/vector-icons';
// import useAudioFeedback from '../../hooks/useAudioFeedback';
// import { Image } from 'expo-image';
// import { useAuth } from '../../context/AuthContext';
// import { SafeAreaView } from 'react-native-safe-area-context';

// export default function ReceiptScreen() {
//  const params = useLocalSearchParams();
//  const { user } = useAuth();
//  const { playSuccessSound, playClickSound } = useAudioFeedback();
//  const [isCopied, setIsCopied] = useState(false);

//  const { getTransactionById, getContactById } = useUserStore.getState();
//  const users = useUserStore(state => state.users);
//  const isInitialized = useUserStore(state => state.isInitialized);

//  const transaction = useMemo(() => {
//  if (!isInitialized || !params.transactionId) return null;
//  return getTransactionById(params.transactionId);
//  }, [isInitialized, users, params.transactionId]);
 
//  const contact = useMemo(() => {
//  if (!transaction) return null;
//  const fallbackContact = { name: "Deleted User", initials: "?", id: 'unknown', profilePicture: null };
//  return getContactById(transaction.contactId) || fallbackContact;
//  }, [transaction, users]);

//  useEffect(() => {
//  playSuccessSound();
//  }, []);

//  if (!isInitialized || !user || !transaction || !contact) {
//  return (
//  	<View style={styles.loadingContainer}>
//  		<ActivityIndicator size="large" color={Colors.primary} />
//  	</View>
//  );
//  }
 
//  const isReceived = transaction.type === 'received' || transaction.type === 'top-up';
//  const sender = isReceived ? contact : user;
//  const receiver = isReceived ? user : contact;

//  const copyToClipboard = async () => {
//  if (isCopied) return;
//  playClickSound();
//  await Clipboard.setStringAsync(transaction.id);
//  setIsCopied(true);
//  };

//  return (
//  <SafeAreaView style={styles.container} edges={['top']}>
//  	<View style={styles.header}>
//  		<Text style={styles.headerTitle}>Transaction Complete</Text>
//  		<Text style={[styles.headerAmount, isReceived ? styles.amountReceived : styles.amountSent]}>
//  			{isReceived ? '+' : '-'}{transaction.amount.toLocaleString()} 
//  			<Text style={styles.headerCurrency}> NTD$</Text>
//  		</Text>
//  	</View>

//  	<ScrollView style={styles.card} contentContainerStyle={styles.cardContent}>
//  		<View style={styles.transferPath}>
//  			<View style={styles.partyInfo}>
//  				<Image source={sender.profilePicture} placeholder={sender.name.charAt(0)} style={styles.avatar} contentFit="cover" />
//  				<Text style={styles.partyName} numberOfLines={1}>{sender.name}</Text>
//  				<Text style={styles.partyHandle}>@{sender.id}</Text>
//  			</View>
//  			<Ionicons name="arrow-forward" size={32} color={Colors.text_secondary} />
//  			<View style={styles.partyInfo}>
//  				<Image source={receiver.profilePicture} placeholder={receiver.name.charAt(0)} style={styles.avatar} contentFit="cover" />
//  				<Text style={styles.partyName} numberOfLines={1}>{receiver.name}</Text>
//  				<Text style={styles.partyHandle}>@{receiver.id}</Text>
//  			</View>
//  		</View>

//  		<View style={[styles.summaryContainer, styles.shadow]}>
//  			<View style={styles.detailRow}>
//  				<Text style={styles.detailLabel}>Amount</Text>
//  				<Text style={styles.detailValue}>NTD$ {transaction.amount.toLocaleString()}</Text>
//  			</View>
//  			<View style={styles.detailRow}>
//  				<Text style={styles.detailLabel}>Note</Text>
//  				<Text style={styles.detailValue}>"{transaction.note}"</Text>
//  			</View>
//  			<View style={styles.detailRow}>
//  				<Text style={styles.detailLabel}>Transaction ID</Text>
//  				<Text style={styles.detailValue} numberOfLines={1} ellipsizeMode='middle'>{transaction.id}</Text>
//  			</View>
//  			<View style={[styles.detailRow, { borderBottomWidth: 0 }]}>
//  				<Text style={styles.detailLabel}>Date</Text>
//  				<Text style={styles.detailValue}>{format(new Date(transaction.date), 'd MMMM yyyy, HH:mm')}</Text>
//  			</View>
//  			<TouchableOpacity 
//  				style={[styles.copyButton, isCopied && styles.copyButtonCopied]} 
//  				onPress={copyToClipboard}
//  				disabled={isCopied}
//  			>
//  				<Ionicons name={isCopied ? "checkmark-circle" : "copy-outline"} size={24} color={isCopied ? Colors.text_secondary : Colors.text_primary} />
//  				<Text style={[styles.copyButtonText, isCopied && styles.copyButtonTextCopied]}>
//  					{isCopied ? 'Copied!' : 'Copy Transaction ID'}
//  				</Text>
//  			</TouchableOpacity>
//  		</View>
//  	</ScrollView>
//  	<View style={styles.footer}>
//  		<TouchableOpacity style={[styles.doneButton, styles.shadow]} onPress={() => { playClickSound(); router.dismissAll(); }}>
//  			<Text style={styles.doneButtonText}>Done</Text>
//  		</TouchableOpacity>
//  	</View>
//  </SafeAreaView>
//  );
// }

// const styles = StyleSheet.create({
//  container: { flex: 1, backgroundColor: Colors.primary },
//  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
//  header: { 
//  	alignItems: 'center', 
//  	paddingHorizontal: 20, 
//  	paddingBottom: 24,
//  	paddingTop: 20,
//  },
//  headerTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_on_dark, opacity: 0.8, marginBottom: 8 },
//  headerAmount: { fontFamily: 'Inter_700Bold', fontSize: 48, color: Colors.text_on_dark },
//  amountReceived: { color: Colors.highlight },
//  amountSent: { color: Colors.text_on_dark },
//  headerCurrency: { fontSize: 28 },
//  card: { 
//  	flex: 1, 
//  	backgroundColor: Colors.background, 
//  	borderTopLeftRadius: 24, 
//  	borderTopRightRadius: 24 
//  },
//  cardContent: {
//  	padding: 20,
//  },
//  transferPath: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', width: '100%', marginTop: 20, marginBottom: 30 },
//  partyInfo: { alignItems: 'center', width: '40%' },
//  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.card_bg, justifyContent: 'center', alignItems: 'center', marginBottom: 8, borderWidth: 1, borderColor: '#E5E7EB' },
//  partyName: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_primary, textAlign: 'center' },
//  partyHandle: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_secondary },
//  summaryContainer: {
//  	borderRadius: 24,
//  	overflow: 'hidden',
//  	backgroundColor: Colors.secondary,
//  },
//  detailRow: { 
//  	flexDirection: 'row', 
//  	justifyContent: 'space-between', 
//  	alignItems: 'center', 
//  	padding: 20, 
//  	borderBottomWidth: 1, 
//  	borderBottomColor: 'rgba(255,255,255,0.2)' 
//  },
//  detailLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark, opacity: 0.8 },
//  detailValue: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark, flex: 1, textAlign: 'right' },
//  copyButton: {
//  	flexDirection: 'row',
//  	alignItems: 'center',
//  	justifyContent: 'center',
//  	backgroundColor: Colors.highlight,
//  	padding: 20,
//  },
//  copyButtonCopied: {
//  	backgroundColor: '#E5E7EB',
//  },
//  copyButtonText: {
//  	fontFamily: 'Inter_600SemiBold',
//  	fontSize: 20,
//  	color: Colors.text_primary,
//  	marginLeft: 10,
//  },
//  copyButtonTextCopied: {
//  	color: Colors.text_secondary,
//  },
//  footer: { 
//  	paddingHorizontal: 20,
//  	paddingTop: 12,
//  	paddingBottom: Platform.OS === 'ios' ? 34 : 12,
//  	backgroundColor: Colors.background,
//  	borderTopWidth: 1,
//  	borderTopColor: '#E5E7EB'
//  },
//  doneButton: { 
//  	backgroundColor: Colors.primary, 
//  	padding: 18, 
//  	borderRadius: 16, 
//  	alignItems: 'center' 
//  },
//  doneButtonText: { 
//  	fontFamily: 'Inter_600SemiBold', 
//  	fontSize: 22, 
//  	color: Colors.text_on_dark 
//  },
//  shadow: {
//  	shadowColor: "#000",
//  	shadowOffset: { width: 0, height: 2 },
//  	shadowOpacity: 0.1,
//  	shadowRadius: 3.84,
//  	elevation: 5,
//  },
// });

import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, ActivityIndicator, ScrollView } from 'react-native';
import { Colors } from '../../constants/Colors';
import { useLocalSearchParams, router } from 'expo-router';
import { useUserStore } from '../../store/useUserStore';
import { format } from 'date-fns';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import useAudioFeedback from '../../hooks/useAudioFeedback';
import { Image } from 'expo-image';
import { useAuth } from '../../context/AuthContext';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ReceiptScreen() {
const params = useLocalSearchParams();
const { user } = useAuth();
const { playSuccessSound, playClickSound } = useAudioFeedback();
const [isCopied, setIsCopied] = useState(false);

const { getTransactionById, getContactById } = useUserStore.getState();
const users = useUserStore(state => state.users);
const isInitialized = useUserStore(state => state.isInitialized);

const transaction = useMemo(() => {
 if (!isInitialized || !params.transactionId) return null;
 return getTransactionById(params.transactionId);
}, [isInitialized, users, params.transactionId]);

const contact = useMemo(() => {
 if (!transaction) return null;
 const fallbackContact = { name: "Deleted User", initials: "?", id: 'unknown', profilePicture: null };
 return getContactById(transaction.contactId) || fallbackContact;
}, [transaction, users]);

useEffect(() => {
 playSuccessSound();
}, []);

if (!isInitialized || !user || !transaction || !contact) {
 return (
  <View style={styles.loadingContainer}>
  <ActivityIndicator size="large" color={Colors.primary} />
  </View>
 );
}

const isReceived = transaction.type === 'received' || transaction.type === 'top-up';
const sender = isReceived ? contact : user;
const receiver = isReceived ? user : contact;

const copyToClipboard = async () => {
 if (isCopied) return;
 playClickSound();
 await Clipboard.setStringAsync(transaction.id);
 setIsCopied(true);
};

return (
 <SafeAreaView style={styles.container} edges={['top']}>
  <View style={styles.header}>
  <Text style={styles.headerTitle}>Transaction Complete</Text>
  <Text style={[styles.headerAmount, isReceived ? styles.amountReceived : styles.amountSent]}>
   {isReceived ? '+' : '-'}{transaction.amount.toLocaleString()}
   <Text style={styles.headerCurrency}> NTD$</Text>
  </Text>
  </View>

  <ScrollView style={styles.card} contentContainerStyle={styles.cardContent}>
  <View style={styles.transferPath}>
   <View style={styles.partyInfo}>
   <Image source={sender.profilePicture} placeholder={sender.name.charAt(0)} style={styles.avatar} contentFit="cover" />
   <Text style={styles.partyName} numberOfLines={1}>{sender.name}</Text>
   <Text style={styles.partyHandle}>@{sender.id}</Text>
   </View>
   <Ionicons name="arrow-forward" size={32} color={Colors.text_secondary} />
   <View style={styles.partyInfo}>
   <Image source={receiver.profilePicture} placeholder={receiver.name.charAt(0)} style={styles.avatar} contentFit="cover" />
   <Text style={styles.partyName} numberOfLines={1}>{receiver.name}</Text>
   <Text style={styles.partyHandle}>@{receiver.id}</Text>
   </View>
  </View>

  <View style={[styles.summaryContainer, styles.shadow]}>
   <View style={styles.detailRow}>
   <Text style={styles.detailLabel}>Amount</Text>
   <Text style={styles.detailValue}>NTD$ {transaction.amount.toLocaleString()}</Text>
   </View>
   <View style={styles.detailRow}>
   <Text style={styles.detailLabel}>Category</Text>
   <Text style={styles.detailValue}>{transaction.category || 'Not Set'}</Text>
   </View>
   <View style={styles.detailRow}>
   <Text style={styles.detailLabel}>Note</Text>
   <Text style={styles.detailValue}>"{transaction.note}"</Text>
   </View>
   <View style={styles.detailRow}>
   <Text style={styles.detailLabel}>Transaction ID</Text>
   <Text style={styles.detailValue} numberOfLines={1} ellipsizeMode='middle'>{transaction.id}</Text>
   </View>
   <View style={[styles.detailRow, { borderBottomWidth: 0 }]}>
   <Text style={styles.detailLabel}>Date</Text>
   <Text style={styles.detailValue}>{format(new Date(transaction.date), 'd MMMM yyyy, HH:mm')}</Text>
   </View>
   <TouchableOpacity
   style={[styles.copyButton, isCopied && styles.copyButtonCopied]}
   onPress={copyToClipboard}
   disabled={isCopied}
   >
   <Ionicons name={isCopied ? "checkmark-circle" : "copy-outline"} size={24} color={isCopied ? Colors.text_secondary : Colors.text_primary} />
   <Text style={[styles.copyButtonText, isCopied && styles.copyButtonTextCopied]}>
    {isCopied ? 'Copied!' : 'Copy Transaction ID'}
   </Text>
   </TouchableOpacity>
  </View>
  </ScrollView>
  <View style={styles.footer}>
  <TouchableOpacity style={[styles.doneButton, styles.shadow]} onPress={() => { playClickSound(); router.dismissAll(); }}>
   <Text style={styles.doneButtonText}>Done</Text>
  </TouchableOpacity>
  </View>
 </SafeAreaView>
);
}

const styles = StyleSheet.create({
container: { flex: 1, backgroundColor: Colors.primary },
loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
header: {
 alignItems: 'center',
 paddingHorizontal: 20,
 paddingBottom: 24,
 paddingTop: 20,
},
headerTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_on_dark, opacity: 0.8, marginBottom: 8 },
headerAmount: { fontFamily: 'Inter_700Bold', fontSize: 48, color: Colors.text_on_dark },
amountReceived: { color: Colors.highlight },
amountSent: { color: Colors.text_on_dark },
headerCurrency: { fontSize: 28 },
card: {
 flex: 1,
 backgroundColor: Colors.background,
 borderTopLeftRadius: 24,
 borderTopRightRadius: 24
},
cardContent: {
 padding: 20,
},
transferPath: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', width: '100%', marginTop: 20, marginBottom: 30 },
partyInfo: { alignItems: 'center', width: '40%' },
avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.card_bg, justifyContent: 'center', alignItems: 'center', marginBottom: 8, borderWidth: 1, borderColor: '#E5E7EB' },
partyName: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_primary, textAlign: 'center' },
partyHandle: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_secondary },
summaryContainer: {
 borderRadius: 24,
 overflow: 'hidden',
 backgroundColor: Colors.secondary,
},
detailRow: {
 flexDirection: 'row',
 justifyContent: 'space-between',
 alignItems: 'center',
 padding: 20,
 borderBottomWidth: 1,
 borderBottomColor: 'rgba(255,255,255,0.2)'
},
detailLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark, opacity: 0.8 },
detailValue: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark, flex: 1, textAlign: 'right' },
copyButton: {
 flexDirection: 'row',
 alignItems: 'center',
 justifyContent: 'center',
 backgroundColor: Colors.highlight,
 padding: 20,
},
copyButtonCopied: {
 backgroundColor: '#E5E7EB',
},
copyButtonText: {
 fontFamily: 'Inter_600SemiBold',
 fontSize: 20,
 color: Colors.text_primary,
 marginLeft: 10,
},
copyButtonTextCopied: {
 color: Colors.text_secondary,
},
footer: {
 paddingHorizontal: 20,
 paddingTop: 12,
 paddingBottom: Platform.OS === 'ios' ? 34 : 12,
 backgroundColor: Colors.background,
 borderTopWidth: 1,
 borderTopColor: '#E5E7EB'
},
doneButton: {
 backgroundColor: Colors.primary,
 padding: 18,
 borderRadius: 16,
 alignItems: 'center'
},
doneButtonText: {
 fontFamily: 'Inter_600SemiBold',
 fontSize: 22,
 color: Colors.text_on_dark
},
shadow: {
 shadowColor: "#000",
 shadowOffset: { width: 0, height: 2 },
 shadowOpacity: 0.1,
 shadowRadius: 3.84,
 elevation: 5,
},
});