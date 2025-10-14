// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import useAudioFeedback from '../hooks/useAudioFeedback';

// export default function TopUpMethodScreen() {
//     const { playClickSound } = useAudioFeedback();

//     const handleSelect = (path) => {
//         playClickSound();
//         router.push(path);
//     };

//     return (
//         <SafeAreaView style={styles.container}>
//             <View style={styles.header}>
//                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//                     <Ionicons name="chevron-back" size={40} color={Colors.primary} />
//                     <Text style={styles.backButtonText}>Back</Text>
//                 </TouchableOpacity>
//             </View>

//             <View style={styles.content}>
//                 <Text style={styles.title}>Top Up Balance</Text>
//                 <Text style={styles.subtitle}>How would you like to top up?</Text>
                
//                 <TouchableOpacity style={[styles.optionButton, styles.shadow]} onPress={() => handleSelect('/top-up')}>
//                     <Ionicons name="card-outline" size={48} color={Colors.text_on_dark} />
//                     <Text style={styles.optionText}>From Bank Card</Text>
//                     <Ionicons name="chevron-forward" size={32} color={Colors.text_on_dark} />
//                 </TouchableOpacity>

//                 <TouchableOpacity style={[styles.optionButton, styles.shadow]} onPress={() => handleSelect('/top-up-store')}>
//                     <Ionicons name="storefront-outline" size={48} color={Colors.text_on_dark} />
//                     <Text style={styles.optionText}>At Convenience Store</Text>
//                     <Ionicons name="chevron-forward" size={32} color={Colors.text_on_dark} />
//                 </TouchableOpacity>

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
//     content: {
//         flex: 1,
//         padding: 20,
//         justifyContent: 'center', // Center content vertically
//     },
//     title: {
//         fontFamily: 'Inter_700Bold',
//         fontSize: 32,
//         color: Colors.primary,
//         marginBottom: 8,
//         textAlign: 'center',
//     },
//     subtitle: {
//         fontFamily: 'Inter_500Medium',
//         fontSize: 20,
//         color: Colors.text_secondary,
//         marginBottom: 40,
//         textAlign: 'center',
//     },
//     optionButton: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         backgroundColor: Colors.primary,
//         padding: 24,
//         borderRadius: 20,
//         marginBottom: 20,
//     },
//     optionText: {
//         flex: 1,
//         fontFamily: 'Inter_600SemiBold',
//         fontSize: 22,
//         color: Colors.text_on_dark,
//         marginLeft: 20,
//     },
//     shadow: { 
//         shadowColor: "#000", 
//         shadowOffset: { width: 0, height: 2 }, 
//         shadowOpacity: 0.23, 
//         shadowRadius: 2.62, 
//         elevation: 4, 
//     },
// });

// FILE: app/top-up-method.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import useAudioFeedback from '../hooks/useAudioFeedback';

export default function TopUpMethodScreen() {
    const { playClickSound } = useAudioFeedback();

    const handleSelect = (path) => {
        playClickSound();
        router.push(path);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={40} color={Colors.primary} />
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <Text style={styles.title}>Top Up Balance</Text>
                <Text style={styles.subtitle}>How would you like to top up?</Text>
                
                <TouchableOpacity style={[styles.optionButton, styles.shadow]} onPress={() => handleSelect('/top-up')}>
                    <Ionicons name="card-outline" size={48} color={Colors.text_on_dark} />
                    <Text style={styles.optionText}>From Bank Card</Text>
                    <Ionicons name="chevron-forward" size={32} color={Colors.text_on_dark} />
                </TouchableOpacity>

                <TouchableOpacity style={[styles.optionButton, styles.shadow]} onPress={() => handleSelect('/top-up-store')}>
                    <Ionicons name="storefront-outline" size={48} color={Colors.text_on_dark} />
                    <Text style={styles.optionText}>At Convenience Store</Text>
                    <Ionicons name="chevron-forward" size={32} color={Colors.text_on_dark} />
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
        padding: 20,
        justifyContent: 'center',
    },
    title: {
        fontFamily: 'Inter_700Bold',
        fontSize: 32,
        color: Colors.primary,
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontFamily: 'Inter_500Medium',
        fontSize: 20,
        color: Colors.text_secondary,
        marginBottom: 40,
        textAlign: 'center',
    },
    optionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary,
        padding: 24,
        borderRadius: 20,
        marginBottom: 20,
    },
    optionText: {
        flex: 1,
        fontFamily: 'Inter_600SemiBold',
        fontSize: 22,
        color: Colors.text_on_dark,
        marginLeft: 20,
    },
    shadow: { 
        shadowColor: "#000", 
        shadowOffset: { width: 0, height: 2 }, 
        shadowOpacity: 0.23, 
        shadowRadius: 2.62, 
        elevation: 4, 
    },
});