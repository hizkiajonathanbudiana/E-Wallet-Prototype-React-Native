// // import React, { useState } from 'react';
// // import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
// // import { Colors } from '../../constants/Colors';
// // import { useLocalSearchParams, router } from 'expo-router';
// // import { useUserStore } from '../../store/useUserStore';
// // import { Ionicons } from '@expo/vector-icons';
// // import useAudioFeedback from '../../hooks/useAudioFeedback';

// // const CATEGORIES = [
// // { key: 'Food & Drink', label: 'Food', icon: 'fast-food-outline' },
// // { key: 'Shopping', label: 'Shopping', icon: 'cart-outline' },
// // { key: 'Transport', label: 'Transport', icon: 'bus-outline' },
// // { key: 'Transfer', label: 'Transfer', icon: 'swap-horizontal-outline' },
// // { key: 'Other', label: 'Others', icon: 'ellipsis-horizontal-outline' },
// // ];

// // export default function CategorizeScreen() {
// // const params = useLocalSearchParams();
// // const { updateTransactionCategory } = useUserStore();
// // const { playClickSound } = useAudioFeedback();
// // const [selectedCategory, setSelectedCategory] = useState(null);

// // const handleConfirm = () => {
// //  playClickSound();
// //  if (!selectedCategory) return;
// //  updateTransactionCategory(params.transactionId, selectedCategory);
// //  router.replace({
// //   pathname: '/(transaction)/receipt',
// //   params: { transactionId: params.transactionId }
// //  });
// // };

// // const handleSelectCategory = (category) => {
// //  playClickSound();
// //  setSelectedCategory(category);
// // };

// // return (
// //  <SafeAreaView style={styles.container} edges={['top']}>
// //   <View style={styles.header}>
// //   <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// //    <Ionicons name="chevron-back" size={40} color={Colors.primary} />
// //    <Text style={styles.backButtonText}>Back</Text>
// //   </TouchableOpacity>
// //   </View>
// //   <View style={styles.content}>
// //   <Text style={styles.title}>Sort this transaction as...</Text>
// //   <View style={styles.grid}>
// //    {CATEGORIES.map(cat => (
// //    <TouchableOpacity
// //     key={cat.key}
// //     style={[styles.catButton, selectedCategory === cat.key && styles.selectedCatButton]}
// //     onPress={() => handleSelectCategory(cat.key)}
// //    >
// //     <Ionicons name={cat.icon} size={40} color={selectedCategory === cat.key ? Colors.primary : Colors.text_primary} />
// //     <Text style={[styles.catLabel, selectedCategory === cat.key && styles.selectedCatLabel]}>{cat.label}</Text>
// //    </TouchableOpacity>
// //    ))}
// //   </View>
// //   </View>
// //   <View style={styles.footer}>
// //   <TouchableOpacity
// //    style={[styles.confirmButton, !selectedCategory && styles.disabledButton]}
// //    onPress={handleConfirm}
// //    disabled={!selectedCategory}
// //   >
// //    <Text style={[styles.confirmButtonText, !selectedCategory && {color: Colors.text_secondary}]}>Confirm</Text>
// //   </TouchableOpacity>
// //   </View>
// //  </SafeAreaView>
// // );
// // }

// // const styles = StyleSheet.create({
// // container: { flex: 1, backgroundColor: Colors.background },
// // header: {
// //  paddingHorizontal: 10,
// //  paddingVertical: 12,
// //  alignSelf: 'flex-start',
// // },
// // backButton: {
// //  flexDirection: 'row',
// //  alignItems: 'center'
// // },
// // backButtonText: {
// //  color: Colors.primary,
// //  fontSize: 22,
// //  fontFamily: 'Inter_500Medium',
// //  marginLeft: -5
// // },
// // content: {
// //  flex: 1,
// //  padding: 20,
// //  justifyContent: 'center'
// // },
// // title: {
// //  fontFamily: 'Inter_700Bold',
// //  fontSize: 32,
// //  textAlign: 'center',
// //  color: Colors.primary,
// //  marginBottom: 30,
// // },
// // grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
// // catButton: { width: '48%', aspectRatio: 1, backgroundColor: Colors.card_bg, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: '#EEE' },
// // selectedCatButton: { backgroundColor: Colors.highlight, borderColor: Colors.primary, borderWidth: 2 },
// // catLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_primary, marginTop: 10 },
// // selectedCatLabel: { color: Colors.primary },
// // footer: { padding: 20, backgroundColor: Colors.background, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
// // confirmButton: { backgroundColor: Colors.primary, padding: 18, borderRadius: 16, alignItems: 'center' },
// // disabledButton: { backgroundColor: '#F3F4F6', borderWidth: 1, borderColor: '#E5E7EB' },
// // confirmButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark },
// // });

// import React, { useState } from 'react';
// import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
// import { Colors } from '../../constants/Colors';
// import { useLocalSearchParams, router } from 'expo-router';
// import { useUserStore } from '../../store/useUserStore';
// import { Ionicons } from '@expo/vector-icons';
// import useAudioFeedback from '../../hooks/useAudioFeedback';

// const CATEGORIES = [
// { key: 'Food & Drink', label: 'Food', icon: 'fast-food-outline' },
// { key: 'Shopping', label: 'Shopping', icon: 'cart-outline' },
// { key: 'Transport', label: 'Transport', icon: 'bus-outline' },
// { key: 'Transfer', label: 'Transfer', icon: 'swap-horizontal-outline' },
// { key: 'Other', label: 'Others', icon: 'ellipsis-horizontal-outline' },
// ];

// export default function CategorizeScreen() {
// const params = useLocalSearchParams();
// const { updateTransactionCategory } = useUserStore();
// const { playClickSound } = useAudioFeedback();
// const [selectedCategory, setSelectedCategory] = useState(null);

// const handleConfirm = () => {
//  playClickSound();
//  if (!selectedCategory) return;
//  updateTransactionCategory(params.transactionId, selectedCategory);
//  router.replace({
//   pathname: '/(transaction)/receipt',
//   params: { transactionId: params.transactionId }
//  });
// };

// const handleSelectCategory = (category) => {
//  playClickSound();
//  setSelectedCategory(category);
// };

// return (
//  <SafeAreaView style={styles.container} edges={['top']}>
//   <View style={styles.header}>
//     <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//       <Ionicons name="chevron-back" size={40} color={Colors.primary} />
//       <Text style={styles.backButtonText}>Back</Text>
//     </TouchableOpacity>
//     <Text style={styles.title}>Sort this transaction as...</Text>
//     <View style={{ width: 90 }} />
//   </View>
//   <View style={styles.content}>
//   <View style={styles.grid}>
//    {CATEGORIES.map(cat => (
//    <TouchableOpacity
//     key={cat.key}
//     style={[styles.catButton, selectedCategory === cat.key && styles.selectedCatButton]}
//     onPress={() => handleSelectCategory(cat.key)}
//    >
//     <Ionicons name={cat.icon} size={40} color={selectedCategory === cat.key ? Colors.primary : Colors.text_primary} />
//     <Text style={[styles.catLabel, selectedCategory === cat.key && styles.selectedCatLabel]}>{cat.label}</Text>
//    </TouchableOpacity>
//    ))}
//   </View>
//   </View>
//   <View style={styles.footer}>
//   <TouchableOpacity
//    style={[styles.confirmButton, !selectedCategory && styles.disabledButton]}
//    onPress={handleConfirm}
//    disabled={!selectedCategory}
//   >
//    <Text style={[styles.confirmButtonText, !selectedCategory && {color: Colors.text_secondary}]}>Confirm</Text>
//   </TouchableOpacity>
//   </View>
//  </SafeAreaView>
// );
// }

// const styles = StyleSheet.create({
// container: { flex: 1, backgroundColor: Colors.background },
// header: {
//   flexDirection: 'row',
//   alignItems: 'center',
//   justifyContent: 'space-between',
//   paddingVertical: 12,
//   paddingHorizontal: 10,
// },
// backButton: {
//   flexDirection: 'row',
//   alignItems: 'center',
//   width: 90,
// },
// backButtonText: {
//   color: Colors.primary,
//   fontSize: 22,
//   fontFamily: 'Inter_500Medium',
//   marginLeft: -5
// },
// content: {
//   flex: 1,
//   padding: 20,
//   justifyContent: 'center'
// },
// title: {
//   flex: 1,
//   fontFamily: 'Inter_700Bold',
//   fontSize: 28,
//   textAlign: 'center',
//   color: Colors.primary,
// },
// grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
// catButton: { width: '48%', aspectRatio: 1, backgroundColor: Colors.card_bg, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: '#EEE' },
// selectedCatButton: { backgroundColor: Colors.highlight, borderColor: Colors.primary, borderWidth: 2 },
// catLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_primary, marginTop: 10 },
// selectedCatLabel: { color: Colors.primary },
// footer: { padding: 20, backgroundColor: Colors.background, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
// confirmButton: { backgroundColor: Colors.primary, padding: 18, borderRadius: 16, alignItems: 'center' },
// disabledButton: { backgroundColor: '#F3F4F6', borderWidth: 1, borderColor: '#E5E7EB' },
// confirmButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark },
// });

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { useLocalSearchParams, router } from 'expo-router';
import { useUserStore } from '../../store/useUserStore';
import { Ionicons } from '@expo/vector-icons';
import useAudioFeedback from '../../hooks/useAudioFeedback';

const CATEGORIES = [
{ key: 'Food & Drink', label: 'Food', icon: 'fast-food-outline' },
{ key: 'Shopping', label: 'Shopping', icon: 'cart-outline' },
{ key: 'Transport', label: 'Transport', icon: 'bus-outline' },
{ key: 'Transfer', label: 'Transfer', icon: 'swap-horizontal-outline' },
{ key: 'Other', label: 'Others', icon: 'ellipsis-horizontal-outline' },
];

export default function CategorizeScreen() {
const params = useLocalSearchParams();
const { updateTransactionCategory } = useUserStore();
const { playClickSound } = useAudioFeedback();
const [selectedCategory, setSelectedCategory] = useState(null);
const insets = useSafeAreaInsets();

const handleConfirm = () => {
 playClickSound();
 if (!selectedCategory) return;
 updateTransactionCategory(params.transactionId, selectedCategory);
 router.replace({
  pathname: '/(transaction)/receipt',
  params: { transactionId: params.transactionId }
 });
};

const handleSelectCategory = (category) => {
 playClickSound();
 setSelectedCategory(category);
};

return (
 <View style={[styles.container, { paddingTop: insets.top }]}>
  <View style={styles.header}>
    <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
      <Ionicons name="chevron-back" size={40} color={Colors.primary} />
      <Text style={styles.backButtonText}>Back</Text>
    </TouchableOpacity>
  </View>
  <View style={styles.content}>
  <Text style={styles.title}>Sort this transaction as...</Text>
    <View style={styles.gridContainer}>
      <View style={styles.grid}>
      {CATEGORIES.map(cat => (
      <TouchableOpacity
        key={cat.key}
        style={[styles.catButton, selectedCategory === cat.key && styles.selectedCatButton]}
        onPress={() => handleSelectCategory(cat.key)}
      >
        <Ionicons name={cat.icon} size={40} color={selectedCategory === cat.key ? Colors.primary : Colors.text_primary} />
        <Text style={[styles.catLabel, selectedCategory === cat.key && styles.selectedCatLabel]}>{cat.label}</Text>
      </TouchableOpacity>
      ))}
      </View>
    </View>
  </View>
  <View style={[styles.footer, { paddingBottom: insets.bottom > 0 ? insets.bottom : 20 }]}>
  <TouchableOpacity
   style={[styles.confirmButton, !selectedCategory && styles.disabledButton]}
   onPress={handleConfirm}
   disabled={!selectedCategory}
  >
   <Text style={[styles.confirmButtonText, !selectedCategory && {color: Colors.text_secondary}]}>Confirm</Text>
  </TouchableOpacity>
  </View>
 </View>
);
}

const styles = StyleSheet.create({
container: { flex: 1, backgroundColor: Colors.background },
header: {
  paddingVertical: 12,
  paddingHorizontal: 10,
  alignSelf: 'flex-start'
},
backButton: {
  flexDirection: 'row',
  alignItems: 'center',
},
backButtonText: {
  color: Colors.primary,
  fontSize: 22,
  fontFamily: 'Inter_500Medium',
  marginLeft: -5
},
content: {
  flex: 1,
  padding: 20,
  paddingTop: 0,
},
title: {
  fontFamily: 'Inter_700Bold',
  fontSize: 32,
  textAlign: 'center',
  color: Colors.primary,
  marginBottom: 30,
},
gridContainer: {
  flex: 1,
  justifyContent: 'center',
  width: '100%',
  alignItems: 'center',
},
grid: { 
  width: '100%',
  maxWidth: 500,
  flexDirection: 'row', 
  flexWrap: 'wrap', 
  justifyContent: 'space-around' 
},
catButton: { 
  width: '45%', 
  aspectRatio: 1, 
  backgroundColor: Colors.card_bg, 
  borderRadius: 24, 
  justifyContent: 'center', 
  alignItems: 'center', 
  marginBottom: 20, 
  borderWidth: 1, 
  borderColor: '#E5E7EB' 
},
selectedCatButton: { 
  backgroundColor: Colors.highlight, 
  borderColor: Colors.primary, 
  borderWidth: 2 
},
catLabel: { 
  fontFamily: 'Inter_600SemiBold', 
  fontSize: 20, 
  color: Colors.text_primary, 
  marginTop: 10 
},
selectedCatLabel: { color: Colors.primary },
footer: { 
  padding: 20, 
  backgroundColor: Colors.background, 
  borderTopWidth: 1, 
  borderTopColor: '#E5E7EB' 
},
confirmButton: { 
  backgroundColor: Colors.primary, 
  padding: 18, 
  borderRadius: 16, 
  alignItems: 'center' 
},
disabledButton: { 
  backgroundColor: '#F3F4F6', 
  borderWidth: 1, 
  borderColor: '#E5E7EB' 
},
confirmButtonText: { 
  fontFamily: 'Inter_600SemiBold', 
  fontSize: 20, 
  color: Colors.text_on_dark 
},
});