

// // // // FILE: app/ai-assistant.js
// // // import React, { useState } from 'react';
// // // import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
// // // import { Colors } from '../constants/Colors';
// // // import { Ionicons } from '@expo/vector-icons';
// // // import { router } from 'expo-router';
// // // import { useUserStore } from '../store/useUserStore';
// // // import useAudioFeedback from '../hooks/useAudioFeedback';

// // // const PRESET_QUESTIONS = [
// // //   { key: 'LARGEST_EXPENSE', text: 'What was my biggest expense this month?' },
// // //   { key: 'FOOD_TOTAL', text: 'How much did I spend on food?' },
// // //   { key: 'LAST_5_TX', text: 'Show my last 5 transactions.' },
// // // ];

// // // export default function AiAssistantScreen() {
// // //   const { getAiAnswer } = useUserStore();
// // //   const { playClickSound } = useAudioFeedback();
// // //   const [messages, setMessages] = useState([
// // //     { sender: 'ai', text: 'Hello! How can I help you manage your finances today? Please select a question below.' },
// // //   ]);

// // //   const handleQuestionPress = (question) => {
// // //     playClickSound();
// // //     const userMessage = { sender: 'user', text: question.text };
// // //     const aiResponse = getAiAnswer(question.key);
// // //     const aiMessage = { sender: 'ai', text: aiResponse };
// // //     setMessages(prev => [...prev, userMessage, aiMessage]);
// // //   };

// // //   return (
// // //     <SafeAreaView style={styles.container}>
// // //       <View style={styles.header}>
// // //         <TouchableOpacity onPress={() => { playClickSound(); router.back(); }}>
// // //           <Ionicons name="chevron-back" size={28} color={Colors.text_primary} />
// // //         </TouchableOpacity>
// // //         <Text style={styles.headerTitle}>AI Assistant</Text>
// // //         <Ionicons name="sparkles-outline" size={24} color={Colors.primary} />
// // //       </View>

// // //       <ScrollView contentContainerStyle={styles.chatContainer}>
// // //         {messages.map((msg, index) => (
// // //           <View key={index} style={[styles.messageRow, msg.sender === 'user' ? styles.userRow : styles.aiRow]}>
// // //             <View style={[styles.bubble, msg.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
// // //               <Text style={msg.sender === 'user' ? styles.userText : styles.aiText}>{msg.text}</Text>
// // //             </View>
// // //           </View>
// // //         ))}
// // //       </ScrollView>

// // //       <View style={styles.questionsContainer}>
// // //         {PRESET_QUESTIONS.map((q) => (
// // //             <TouchableOpacity key={q.key} style={styles.questionButton} onPress={() => handleQuestionPress(q)}>
// // //                 <Text style={styles.questionButtonText}>{q.text}</Text>
// // //             </TouchableOpacity>
// // //         ))}
// // //       </View>
// // //     </SafeAreaView>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1, backgroundColor: Colors.background },
// // //   header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
// // //   headerTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary },
// // //   chatContainer: { flexGrow: 1, padding: 10 },
// // //   messageRow: { flexDirection: 'row', marginVertical: 5 },
// // //   userRow: { justifyContent: 'flex-end' },
// // //   aiRow: { justifyContent: 'flex-start' },
// // //   bubble: { padding: 14, borderRadius: 20, maxWidth: '85%' },
// // //   userBubble: { backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
// // //   aiBubble: { backgroundColor: Colors.card_bg, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#E5E7EB' },
// // //   userText: { color: Colors.text_on_dark, fontFamily: 'Inter_500Medium', fontSize: 16, lineHeight: 22 },
// // //   aiText: { color: Colors.text_primary, fontFamily: 'Inter_500Medium', fontSize: 16, lineHeight: 22 },
// // //   questionsContainer: { padding: 20, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
// // //   questionButton: {
// // //       backgroundColor: Colors.highlight,
// // //       paddingVertical: 16,
// // //       paddingHorizontal: 20,
// // //       borderRadius: 16,
// // //       marginBottom: 10,
// // //   },
// // //   questionButtonText: {
// // //       fontFamily: 'Inter_600SemiBold',
// // //       fontSize: 16,
// // //       color: Colors.primary,
// // //       textAlign: 'center',
// // //   },
// // // });
// // import React, { useState } from 'react';
// // import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
// // import { Colors } from '../constants/Colors';
// // import { Ionicons } from '@expo/vector-icons';
// // import { router } from 'expo-router';
// // import { useUserStore } from '../store/useUserStore';
// // import useAudioFeedback from '../hooks/useAudioFeedback';

// // const PRESET_QUESTIONS = [
// // { key: 'LARGEST_EXPENSE', text: 'What was my biggest expense this month?' },
// // { key: 'FOOD_TOTAL', text: 'How much did I spend on food?' },
// // { key: 'LAST_5_TX', text: 'Show my last 5 transactions.' },
// // ];

// // export default function AiAssistantScreen() {
// // const { getAiAnswer } = useUserStore();
// // const { playClickSound } = useAudioFeedback();
// // const [messages, setMessages] = useState([
// //  { sender: 'ai', text: 'Hello! How can I help you manage your finances today? Please select a question below.' },
// // ]);

// // const handleQuestionPress = (question) => {
// //  playClickSound();
// //  const userMessage = { sender: 'user', text: question.text };
// //  const aiResponse = getAiAnswer(question.key);
// //  const aiMessage = { sender: 'ai', text: aiResponse };
// //  setMessages(prev => [...prev, userMessage, aiMessage]);
// // };

// // return (
// // <SafeAreaView style={styles.container} edges={['top']}>
// // <View style={styles.header}>
// // <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
// // <Ionicons name="chevron-back" size={40} color={Colors.primary} />
// // <Text style={styles.backButtonText}>Back</Text>
// // </TouchableOpacity>
// // </View>
// // <Text style={styles.title}>
// // <Ionicons name="sparkles-outline" size={32} color={Colors.primary} />
// // {' '}AI Assistant
// // </Text>
// // <ScrollView contentContainerStyle={styles.chatContainer}>
// // {messages.map((msg, index) => (
// // <View key={index} style={[styles.messageRow, msg.sender === 'user' ? styles.userRow : styles.aiRow]}>
// // <View style={[styles.bubble, msg.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
// // <Text style={msg.sender === 'user' ? styles.userText : styles.aiText}>{msg.text}</Text>
// // </View>
// // </View>
// // ))}
// // </ScrollView>

// // <View style={styles.questionsContainer}>
// // {PRESET_QUESTIONS.map((q) => (
// // <TouchableOpacity key={q.key} style={styles.questionButton} onPress={() => handleQuestionPress(q)}>
// // <Text style={styles.questionButtonText}>{q.text}</Text>
// // </TouchableOpacity>
// // ))}
// // </View>
// // </SafeAreaView>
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
// // title: {
// //  fontFamily: 'Inter_700Bold',
// //  fontSize: 32,
// //  color: Colors.primary,
// //  textAlign: 'center',
// //  marginBottom: 10,
// // },
// // chatContainer: { flexGrow: 1, padding: 10 },
// // messageRow: { flexDirection: 'row', marginVertical: 5 },
// // userRow: { justifyContent: 'flex-end' },
// // aiRow: { justifyContent: 'flex-start' },
// // bubble: { padding: 14, borderRadius: 20, maxWidth: '85%' },
// // userBubble: { backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
// // aiBubble: { backgroundColor: Colors.card_bg, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#E5E7EB' },
// // userText: { color: Colors.text_on_dark, fontFamily: 'Inter_500Medium', fontSize: 16, lineHeight: 22 },
// // aiText: { color: Colors.text_primary, fontFamily: 'Inter_500Medium', fontSize: 16, lineHeight: 22 },
// // questionsContainer: { padding: 20, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
// // questionButton: {
// //  backgroundColor: Colors.highlight,
// //  paddingVertical: 16,
// //  paddingHorizontal: 20,
// //  borderRadius: 16,
// //  marginBottom: 10,
// // },
// // questionButtonText: {
// //  fontFamily: 'Inter_600SemiBold',
// //  fontSize: 18,
// //  color: Colors.primary,
// //  textAlign: 'center',
// // },
// // });

// import React, { useState, useRef, useEffect } from 'react';
// import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useUserStore } from '../store/useUserStore';
// import useAudioFeedback from '../hooks/useAudioFeedback';

// const PRESET_QUESTIONS = [
//     { key: 'LARGEST_EXPENSE', text: 'What was my biggest transaction this month?' },
//     { key: 'FOOD_TOTAL', text: 'How much did I spend on Food?' },
//     { key: 'SHOPPING_TOTAL', text: 'How much did I spend on Shopping?' },
//     { key: 'TRANSPORT_TOTAL', text: 'How much did I spend on Transport?' },
//     { key: 'TRANSFER_TOTAL', text: 'How much did I spend on Transfers?' },
// ];

// export default function AiAssistantScreen() {
//     const { getAiAnswer } = useUserStore();
//     const { playClickSound } = useAudioFeedback();
//     const [messages, setMessages] = useState([
//         { sender: 'ai', text: 'Hello! How can I help you manage your finances today? Please select a question below.' },
//     ]);
//     const [showAllQuestions, setShowAllQuestions] = useState(false);
//     const scrollViewRef = useRef(null);

//     const handleQuestionPress = (question) => {
//         playClickSound();
//         const userMessage = { sender: 'user', text: question.text };
//         const aiResponse = getAiAnswer(question.key);
//         const aiMessage = { sender: 'ai', text: aiResponse };
//         setMessages(prev => [...prev, userMessage, aiMessage]);
//         setShowAllQuestions(false);
//     };

//     useEffect(() => {
//         scrollViewRef.current?.scrollToEnd({ animated: true });
//     }, [messages]);

//     return (
//         <SafeAreaView style={styles.container} edges={['top']}>
//             <View style={styles.header}>
//                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//                     <Ionicons name="chevron-back" size={40} color={Colors.primary} />
//                     <Text style={styles.backButtonText}>Back</Text>
//                 </TouchableOpacity>
//             </View>
//             <Text style={styles.title}>
//                 <Ionicons name="sparkles-outline" size={32} color={Colors.primary} />
//                 {' '}AI Assistant
//             </Text>
//             <ScrollView 
//                 ref={scrollViewRef}
//                 contentContainerStyle={styles.chatContainer}
//             >
//                 {messages.map((msg, index) => (
//                     <View key={index} style={[styles.messageRow, msg.sender === 'user' ? styles.userRow : styles.aiRow]}>
//                         <View style={[styles.bubble, msg.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
//                             <Text style={msg.sender === 'user' ? styles.userText : styles.aiText}>{msg.text}</Text>
//                         </View>
//                     </View>
//                 ))}
//             </ScrollView>

//             <View style={styles.questionsContainer}>
//                 <TouchableOpacity style={styles.questionButton} onPress={() => handleQuestionPress(PRESET_QUESTIONS[0])}>
//                     <Text style={styles.questionButtonText}>{PRESET_QUESTIONS[0].text}</Text>
//                 </TouchableOpacity>

//                 {showAllQuestions && (
//                     PRESET_QUESTIONS.slice(1).map((q) => (
//                         <TouchableOpacity key={q.key} style={styles.questionButton} onPress={() => handleQuestionPress(q)}>
//                             <Text style={styles.questionButtonText}>{q.text}</Text>
//                         </TouchableOpacity>
//                     ))
//                 )}
                
//                 {!showAllQuestions && PRESET_QUESTIONS.length > 1 && (
//                     <TouchableOpacity style={styles.showMoreButton} onPress={() => { playClickSound(); setShowAllQuestions(true); }}>
//                         <Text style={styles.showMoreButtonText}>Show More Options...</Text>
//                     </TouchableOpacity>
//                 )}
//             </View>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: Colors.background },
//     header: {
//         paddingHorizontal: 10,
//         paddingVertical: 12,
//         alignSelf: 'flex-start',
//     },
//     backButton: {
//         flexDirection: 'row',
//         alignItems: 'center'
//     },
//     backButtonText: {
//         color: Colors.primary,
//         fontSize: 22,
//         fontFamily: 'Inter_500Medium',
//         marginLeft: -5
//     },
//     title: {
//         fontFamily: 'Inter_700Bold',
//         fontSize: 32,
//         color: Colors.primary,
//         textAlign: 'center',
//         marginBottom: 10,
//     },
//     chatContainer: { flexGrow: 1, padding: 20 },
//     messageRow: { flexDirection: 'row', marginVertical: 8 },
//     userRow: { justifyContent: 'flex-end' },
//     aiRow: { justifyContent: 'flex-start' },
//     bubble: { padding: 16, borderRadius: 20, maxWidth: '85%' },
//     userBubble: { backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
//     aiBubble: { backgroundColor: Colors.card_bg, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#E5E7EB' },
//     userText: { color: Colors.text_on_dark, fontFamily: 'Inter_500Medium', fontSize: 18, lineHeight: 26 },
//     aiText: { color: Colors.text_primary, fontFamily: 'Inter_500Medium', fontSize: 18, lineHeight: 26 },
//     questionsContainer: { padding: 20, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
//     questionButton: {
//         backgroundColor: Colors.highlight,
//         paddingVertical: 18,
//         paddingHorizontal: 20,
//         borderRadius: 16,
//         marginBottom: 12,
//     },
//     questionButtonText: {
//         fontFamily: 'Inter_600SemiBold',
//         fontSize: 20,
//         color: Colors.text_primary,
//         textAlign: 'center',
//     },
//     showMoreButton: {
//         backgroundColor: Colors.card_bg,
//         borderWidth: 1.5,
//         borderColor: Colors.primary,
//         borderStyle: 'dashed',
//         paddingVertical: 18,
//         paddingHorizontal: 20,
//         borderRadius: 16,
//     },
//     showMoreButtonText: {
//         fontFamily: 'Inter_600SemiBold',
//         fontSize: 20,
//         color: Colors.primary,
//         textAlign: 'center',
//     },
// });

import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useUserStore } from '../store/useUserStore';
import useAudioFeedback from '../hooks/useAudioFeedback';

const PRESET_QUESTIONS = [
    { key: 'LARGEST_EXPENSE', text: 'What was my biggest transaction this month?' },
    { key: 'FOOD_TOTAL', text: 'How much did I spend on Food?' },
    { key: 'SHOPPING_TOTAL', text: 'How much did I spend on Shopping?' },
    { key: 'TRANSPORT_TOTAL', text: 'How much did I spend on Transport?' },
    { key: 'TRANSFER_TOTAL', text: 'How much did I spend on Transfers?' },
];

export default function AiAssistantScreen() {
    const { getAiAnswer } = useUserStore();
    const { playClickSound } = useAudioFeedback();
    const [messages, setMessages] = useState([
        { sender: 'ai', text: 'Hello! How can I help you manage your finances today? Please select a question below.' },
    ]);
    const [showAllQuestions, setShowAllQuestions] = useState(false);
    const scrollViewRef = useRef(null);
    const insets = useSafeAreaInsets();

    const handleQuestionPress = (question) => {
        playClickSound();
        const userMessage = { sender: 'user', text: question.text };
        const aiResponse = getAiAnswer(question.key);
        const aiMessage = { sender: 'ai', text: aiResponse };
        setMessages(prev => [...prev, userMessage, aiMessage]);
        setShowAllQuestions(false);
    };

    useEffect(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }, [messages]);

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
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
            <ScrollView 
                ref={scrollViewRef}
                contentContainerStyle={styles.chatContainer}
            >
                {messages.map((msg, index) => (
                    <View key={index} style={[styles.messageRow, msg.sender === 'user' ? styles.userRow : styles.aiRow]}>
                        <View style={[styles.bubble, msg.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
                            <Text style={msg.sender === 'user' ? styles.userText : styles.aiText}>{msg.text}</Text>
                        </View>
                    </View>
                ))}
            </ScrollView>

            <View style={styles.questionsContainer}>
                <TouchableOpacity style={styles.questionButton} onPress={() => handleQuestionPress(PRESET_QUESTIONS[0])}>
                    <Text style={styles.questionButtonText}>{PRESET_QUESTIONS[0].text}</Text>
                </TouchableOpacity>

                {showAllQuestions && (
                    PRESET_QUESTIONS.slice(1).map((q) => (
                        <TouchableOpacity key={q.key} style={styles.questionButton} onPress={() => handleQuestionPress(q)}>
                            <Text style={styles.questionButtonText}>{q.text}</Text>
                        </TouchableOpacity>
                    ))
                )}
                
                {!showAllQuestions && PRESET_QUESTIONS.length > 1 && (
                    <TouchableOpacity style={styles.showMoreButton} onPress={() => { playClickSound(); setShowAllQuestions(true); }}>
                        <Text style={styles.showMoreButtonText}>Show More Options...</Text>
                    </TouchableOpacity>
                )}
            </View>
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
    chatContainer: { flexGrow: 1, padding: 20 },
    messageRow: { flexDirection: 'row', marginVertical: 8 },
    userRow: { justifyContent: 'flex-end' },
    aiRow: { justifyContent: 'flex-start' },
    bubble: { padding: 16, borderRadius: 20, maxWidth: '85%' },
    userBubble: { backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
    aiBubble: { backgroundColor: Colors.card_bg, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#E5E7EB' },
    userText: { color: Colors.text_on_dark, fontFamily: 'Inter_500Medium', fontSize: 18, lineHeight: 26 },
    aiText: { color: Colors.text_primary, fontFamily: 'Inter_500Medium', fontSize: 18, lineHeight: 26 },
    questionsContainer: { padding: 20, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
    questionButton: {
        backgroundColor: Colors.highlight,
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderRadius: 16,
        marginBottom: 12,
    },
    questionButtonText: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 20,
        color: Colors.text_primary,
        textAlign: 'center',
    },
    showMoreButton: {
        backgroundColor: Colors.card_bg,
        borderWidth: 1.5,
        borderColor: Colors.primary,
        borderStyle: 'dashed',
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderRadius: 16,
    },
    showMoreButtonText: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 20,
        color: Colors.primary,
        textAlign: 'center',
    },
});