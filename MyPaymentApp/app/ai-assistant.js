

// // FILE: app/ai-assistant.js
// import React, { useState } from 'react';
// import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useUserStore } from '../store/useUserStore';
// import useAudioFeedback from '../hooks/useAudioFeedback';

// const PRESET_QUESTIONS = [
//   { key: 'LARGEST_EXPENSE', text: 'What was my biggest expense this month?' },
//   { key: 'FOOD_TOTAL', text: 'How much did I spend on food?' },
//   { key: 'LAST_5_TX', text: 'Show my last 5 transactions.' },
// ];

// export default function AiAssistantScreen() {
//   const { getAiAnswer } = useUserStore();
//   const { playClickSound } = useAudioFeedback();
//   const [messages, setMessages] = useState([
//     { sender: 'ai', text: 'Hello! How can I help you manage your finances today? Please select a question below.' },
//   ]);

//   const handleQuestionPress = (question) => {
//     playClickSound();
//     const userMessage = { sender: 'user', text: question.text };
//     const aiResponse = getAiAnswer(question.key);
//     const aiMessage = { sender: 'ai', text: aiResponse };
//     setMessages(prev => [...prev, userMessage, aiMessage]);
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => { playClickSound(); router.back(); }}>
//           <Ionicons name="chevron-back" size={28} color={Colors.text_primary} />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>AI Assistant</Text>
//         <Ionicons name="sparkles-outline" size={24} color={Colors.primary} />
//       </View>

//       <ScrollView contentContainerStyle={styles.chatContainer}>
//         {messages.map((msg, index) => (
//           <View key={index} style={[styles.messageRow, msg.sender === 'user' ? styles.userRow : styles.aiRow]}>
//             <View style={[styles.bubble, msg.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
//               <Text style={msg.sender === 'user' ? styles.userText : styles.aiText}>{msg.text}</Text>
//             </View>
//           </View>
//         ))}
//       </ScrollView>

//       <View style={styles.questionsContainer}>
//         {PRESET_QUESTIONS.map((q) => (
//             <TouchableOpacity key={q.key} style={styles.questionButton} onPress={() => handleQuestionPress(q)}>
//                 <Text style={styles.questionButtonText}>{q.text}</Text>
//             </TouchableOpacity>
//         ))}
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: Colors.background },
//   header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
//   headerTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary },
//   chatContainer: { flexGrow: 1, padding: 10 },
//   messageRow: { flexDirection: 'row', marginVertical: 5 },
//   userRow: { justifyContent: 'flex-end' },
//   aiRow: { justifyContent: 'flex-start' },
//   bubble: { padding: 14, borderRadius: 20, maxWidth: '85%' },
//   userBubble: { backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
//   aiBubble: { backgroundColor: Colors.card_bg, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#E5E7EB' },
//   userText: { color: Colors.text_on_dark, fontFamily: 'Inter_500Medium', fontSize: 16, lineHeight: 22 },
//   aiText: { color: Colors.text_primary, fontFamily: 'Inter_500Medium', fontSize: 16, lineHeight: 22 },
//   questionsContainer: { padding: 20, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
//   questionButton: {
//       backgroundColor: Colors.highlight,
//       paddingVertical: 16,
//       paddingHorizontal: 20,
//       borderRadius: 16,
//       marginBottom: 10,
//   },
//   questionButtonText: {
//       fontFamily: 'Inter_600SemiBold',
//       fontSize: 16,
//       color: Colors.primary,
//       textAlign: 'center',
//   },
// });
import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useUserStore } from '../store/useUserStore';
import useAudioFeedback from '../hooks/useAudioFeedback';

const PRESET_QUESTIONS = [
{ key: 'LARGEST_EXPENSE', text: 'What was my biggest expense this month?' },
{ key: 'FOOD_TOTAL', text: 'How much did I spend on food?' },
{ key: 'LAST_5_TX', text: 'Show my last 5 transactions.' },
];

export default function AiAssistantScreen() {
const { getAiAnswer } = useUserStore();
const { playClickSound } = useAudioFeedback();
const [messages, setMessages] = useState([
 { sender: 'ai', text: 'Hello! How can I help you manage your finances today? Please select a question below.' },
]);

const handleQuestionPress = (question) => {
 playClickSound();
 const userMessage = { sender: 'user', text: question.text };
 const aiResponse = getAiAnswer(question.key);
 const aiMessage = { sender: 'ai', text: aiResponse };
 setMessages(prev => [...prev, userMessage, aiMessage]);
};

return (
<SafeAreaView style={styles.container} edges={['top']}>
<View style={styles.header}>
<TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
<Ionicons name="chevron-back" size={40} color={Colors.primary} />
<Text style={styles.backButtonText}>Back</Text>
</TouchableOpacity>
</View>
<Text style={styles.title}>
<Ionicons name="sparkles-outline" size={32} color={Colors.primary} />
{' '}AI Assistant
</Text>
<ScrollView contentContainerStyle={styles.chatContainer}>
{messages.map((msg, index) => (
<View key={index} style={[styles.messageRow, msg.sender === 'user' ? styles.userRow : styles.aiRow]}>
<View style={[styles.bubble, msg.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
<Text style={msg.sender === 'user' ? styles.userText : styles.aiText}>{msg.text}</Text>
</View>
</View>
))}
</ScrollView>

<View style={styles.questionsContainer}>
{PRESET_QUESTIONS.map((q) => (
<TouchableOpacity key={q.key} style={styles.questionButton} onPress={() => handleQuestionPress(q)}>
<Text style={styles.questionButtonText}>{q.text}</Text>
</TouchableOpacity>
))}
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
 marginBottom: 10,
},
chatContainer: { flexGrow: 1, padding: 10 },
messageRow: { flexDirection: 'row', marginVertical: 5 },
userRow: { justifyContent: 'flex-end' },
aiRow: { justifyContent: 'flex-start' },
bubble: { padding: 14, borderRadius: 20, maxWidth: '85%' },
userBubble: { backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
aiBubble: { backgroundColor: Colors.card_bg, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#E5E7EB' },
userText: { color: Colors.text_on_dark, fontFamily: 'Inter_500Medium', fontSize: 16, lineHeight: 22 },
aiText: { color: Colors.text_primary, fontFamily: 'Inter_500Medium', fontSize: 16, lineHeight: 22 },
questionsContainer: { padding: 20, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
questionButton: {
 backgroundColor: Colors.highlight,
 paddingVertical: 16,
 paddingHorizontal: 20,
 borderRadius: 16,
 marginBottom: 10,
},
questionButtonText: {
 fontFamily: 'Inter_600SemiBold',
 fontSize: 18,
 color: Colors.primary,
 textAlign: 'center',
},
});