// import React, { useEffect } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { useLocalSearchParams, router } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import useAudioFeedback from '../hooks/useAudioFeedback';

// export default function TopUpReceiptScreen() {
//     const params = useLocalSearchParams();
//     const { playSuccessSound, playClickSound } = useAudioFeedback();

//     useEffect(() => {
//         playSuccessSound();
//     }, []);

//     const handleDone = () => {
//         playClickSound();
//         router.dismissAll();
//     };

//     return (
//         <SafeAreaView style={styles.container}>
//             <View style={styles.content}>
//                 <View style={styles.iconContainer}>
//                     <Ionicons name="checkmark-circle" size={90} color={Colors.text_on_dark} />
//                 </View>
//                 <Text style={styles.title}>Top Up Successful</Text>
//                 <Text style={styles.amount}>{parseFloat(params.amount).toLocaleString()} <Text style={styles.currency}>NTD$</Text></Text>
//                 <Text style={styles.subtitle}>has been added to your balance.</Text>
//             </View>
//             <View style={styles.footer}>
//                 <TouchableOpacity style={[styles.doneButton, styles.shadow]} onPress={handleDone}>
//                     <Text style={styles.doneButtonText}>Done</Text>
//                 </TouchableOpacity>
//             </View>
//         </SafeAreaView>
//     );
// }
// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: Colors.primary },
//     content: { 
//         flex: 1, 
//         justifyContent: 'center', 
//         alignItems: 'center',
//         padding: 20,
//     },
//     iconContainer: {
//         width: 140,
//         height: 140,
//         borderRadius: 70,
//         backgroundColor: 'rgba(255, 255, 255, 0.15)',
//         justifyContent: 'center',
//         alignItems: 'center',
//         marginBottom: 30,
//     },
//     title: { 
//         fontFamily: 'Inter_700Bold', 
//         fontSize: 32, 
//         color: Colors.text_on_dark
//     },
//     amount: { 
//         fontFamily: 'Inter_700Bold', 
//         fontSize: 55, 
//         color: Colors.text_on_dark,
//         marginVertical: 8,
//     },
//     currency: { 
//         fontFamily: 'Inter_500Medium', 
//         fontSize: 28 
//     },
//     subtitle: {
//         fontFamily: 'Inter_500Medium',
//         fontSize: 20,
//         color: Colors.text_on_dark,
//         opacity: 0.8,
//     },
//     footer: { 
//         padding: 20,
//         paddingBottom: 40,
//     },
//     doneButton: { 
//         backgroundColor: Colors.highlight, 
//         padding: 18, 
//         borderRadius: 16, 
//         alignItems: 'center' 
//     },
//     doneButtonText: { 
//         fontFamily: 'Inter_600SemiBold', 
//         fontSize: 22, 
//         color: Colors.text_primary 
//     },
//     shadow: {
//         shadowColor: "#000",
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.23,
//         shadowRadius: 2.62,
//         elevation: 4,
//     },
// });

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import useAudioFeedback from '../hooks/useAudioFeedback';

export default function TopUpReceiptScreen() {
    const params = useLocalSearchParams();
    const { playSuccessSound, playClickSound } = useAudioFeedback();

    useEffect(() => {
        playSuccessSound();
    }, []);

    const handleDone = () => {
        playClickSound();
        router.dismissAll();
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="checkmark-circle" size={90} color={Colors.text_on_dark} />
                </View>
                <Text style={styles.title}>Top Up Successful</Text>
                <Text style={styles.amount}>{parseFloat(params.amount).toLocaleString()} <Text style={styles.currency}>NTD$</Text></Text>
                <Text style={styles.subtitle}>has been added to your balance.</Text>
            </View>
            <View style={styles.footer}>
                <TouchableOpacity style={[styles.doneButton, styles.shadow]} onPress={handleDone}>
                    <Text style={styles.doneButtonText}>Done</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: Colors.primary,
        justifyContent: 'space-between'
    },
    content: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center',
        padding: 20,
    },
    iconContainer: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
    },
    title: { 
        fontFamily: 'Inter_700Bold', 
        fontSize: 32, 
        color: Colors.text_on_dark
    },
    amount: { 
        fontFamily: 'Inter_700Bold', 
        fontSize: 55, 
        color: Colors.text_on_dark,
        marginVertical: 8,
    },
    currency: { 
        fontFamily: 'Inter_500Medium', 
        fontSize: 28 
    },
    subtitle: {
        fontFamily: 'Inter_500Medium',
        fontSize: 20,
        color: Colors.text_on_dark,
        opacity: 0.8,
    },
    footer: { 
        padding: 20,
        paddingBottom: 40,
    },
    doneButton: { 
        backgroundColor: Colors.highlight, 
        padding: 18, 
        borderRadius: 16, 
        alignItems: 'center' 
    },
    doneButtonText: { 
        fontFamily: 'Inter_600SemiBold', 
        fontSize: 22, 
        color: Colors.text_primary 
    },
    shadow: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
        elevation: 4,
    },
});