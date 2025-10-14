// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform, ScrollView, Image } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useUserStore } from '../store/useUserStore';
// import useAudioFeedback from '../hooks/useAudioFeedback';
// import QRCode from 'react-native-qrcode-svg';
// import { useAuth } from '../context/AuthContext';

// export default function TopUpStoreScreen() {
//     const { addTransaction } = useUserStore();
//     const { playClickSound } = useAudioFeedback();
//     const { user } = useAuth();

//     const handleSimulatePayment = () => {
//         playClickSound();
//         Alert.prompt(
//             "Simulate Payment",
//             "How much did you pay to the cashier?",
//             [
//                 { text: "Cancel", style: "cancel" },
//                 { 
//                     text: "Confirm", 
//                     onPress: (amount) => {
//                         const numericAmount = parseFloat(amount);
//                         if (isNaN(numericAmount) || numericAmount <= 0) {
//                             Alert.alert("Invalid Amount", "Please enter a valid number.");
//                             return;
//                         }
//                         const tx = {
//                             id: `txn_${Date.now()}`,
//                             type: 'received',
//                             contactId: 'store_topup',
//                             amount: numericAmount,
//                             date: new Date().toISOString(),
//                             note: 'Top up from Convenience Store',
//                             category: 'Top Up'
//                         };
//                         addTransaction(tx); 
//                         router.replace({ pathname: '/top-up-receipt', params: { amount: numericAmount } });
//                     }
//                 }
//             ],
//             'plain-text',
//             '',
//             'numeric'
//         );
//     };

//     if (!user) {
//         return <SafeAreaView style={styles.container} />;
//     }

//     const qrCodeValue = `ANXIN-WALLET-${user.id}`;
//     const barcodeValue = `ANXIN-BAR-${user.id}`;

//     return (
//         <SafeAreaView style={styles.container}>
//             <View style={styles.header}>
//                 <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
//                     <Ionicons name="chevron-back" size={40} color={Colors.primary} />
//                     <Text style={styles.backButtonText}>Back</Text>
//                 </TouchableOpacity>
//             </View>

//             <ScrollView contentContainerStyle={styles.scrollContent}>
//                 <Text style={styles.title}>Top Up at Store</Text>
//                 <Text style={styles.instructions}>Show this code to the cashier to add money to your account.</Text>
                
//                 <View style={[styles.codeContainer, styles.shadow]}>
//                     <Text style={styles.codeLabel}>Scan this QR Code</Text>
//                     <QRCode
//                         value={qrCodeValue}
//                         size={220}
//                         color={Colors.text_primary}
//                         backgroundColor="white"
//                     />
//                     <Text style={styles.codeText}>{qrCodeValue}</Text>

//                     <View style={styles.divider} />

//                     <Text style={styles.codeLabel}>Or this Barcode</Text>
//                     <Image 
//                         source={require('../assets/images/barcode-placeholder.png')} 
//                         style={styles.barcodeImage}
//                     />
//                     <Text style={styles.codeText}>{barcodeValue}</Text>
//                 </View>

//                 <View style={styles.storeLogos}>
//                     <Text style={styles.supportedText}>Supported Stores:</Text>
//                     <Text style={styles.logoPlaceholder}>7-Eleven</Text>
//                     <Text style={styles.logoPlaceholder}>FamilyMart</Text>
//                 </View>
//             </ScrollView>

//             <View style={styles.footer}>
//                 <TouchableOpacity style={[styles.simulateButton, styles.shadow]} onPress={handleSimulatePayment}>
//                     <Text style={styles.simulateButtonText}>Simulate Cashier Scan</Text>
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
//         alignSelf: 'flex-start'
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
//     scrollContent: {
//         alignItems: 'center', 
//         paddingHorizontal: 20,
//         paddingBottom: 20,
//     },
//     title: {
//         fontFamily: 'Inter_700Bold', 
//         fontSize: 32, 
//         color: Colors.primary, 
//         textAlign: 'center',
//         marginBottom: 8,
//     },
//     instructions: { 
//         fontFamily: 'Inter_500Medium', 
//         fontSize: 20, 
//         color: Colors.text_secondary, 
//         textAlign: 'center', 
//         lineHeight: 28, 
//         marginBottom: 24,
//     },
//     codeContainer: { 
//         paddingVertical: 24,
//         paddingHorizontal: 12,
//         backgroundColor: 'white', 
//         borderRadius: 24, 
//         alignItems: 'center',
//         width: '100%',
//     },
//     codeLabel: {
//         fontFamily: 'Inter_600SemiBold',
//         fontSize: 18,
//         color: Colors.text_primary,
//         marginBottom: 16,
//     },
//     codeText: {
//         fontFamily: 'Inter_500Medium',
//         fontSize: 14,
//         color: Colors.text_secondary,
//         marginTop: 16,
//         textAlign: 'center',
//     },
//     divider: {
//         width: '90%',
//         height: 1,
//         backgroundColor: '#E5E7EB',
//         marginVertical: 24,
//     },
//     barcodeImage: {
//         width: 280,
//         height: 100,
//         resizeMode: 'contain',
//     },
//     storeLogos: { 
//         alignItems: 'center', 
//         marginTop: 30,
//         marginBottom: 20,
//     },
//     supportedText: {
//         fontFamily: 'Inter_500Medium',
//         fontSize: 18,
//         color: Colors.text_secondary,
//         marginBottom: 10,
//     },
//     logoPlaceholder: {
//         fontFamily: 'Inter_700Bold',
//         fontSize: 22,
//         color: Colors.text_secondary,
//         marginVertical: 4,
//     },
//     footer: { 
//         padding: 20, 
//         paddingBottom: Platform.OS === 'ios' ? 30 : 20,
//         backgroundColor: Colors.background,
//         borderTopWidth: 1,
//         borderTopColor: '#E5E7EB'
//     },
//     simulateButton: { 
//         backgroundColor: Colors.highlight, 
//         padding: 18, 
//         borderRadius: 16, 
//         alignItems: 'center' 
//     },
//     simulateButtonText: { 
//         fontFamily: 'Inter_600SemiBold', 
//         fontSize: 22, 
//         color: Colors.text_primary 
//     },
//     shadow: {
//         shadowColor: "#000",
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 3.84,
//         elevation: 5,
//     },
// });

// FILE: app/top-up-store.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useUserStore } from '../store/useUserStore';
import useAudioFeedback from '../hooks/useAudioFeedback';
import QRCode from 'react-native-qrcode-svg';
import { useAuth } from '../context/AuthContext';

export default function TopUpStoreScreen() {
    const { addTransaction } = useUserStore();
    const { playClickSound } = useAudioFeedback();
    const { user } = useAuth();

    const handleSimulatePayment = () => {
        playClickSound();
        Alert.prompt(
            "Simulate Payment",
            "How much did you pay to the cashier?",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Confirm", 
                    onPress: (amount) => {
                        const numericAmount = parseFloat(amount);
                        if (isNaN(numericAmount) || numericAmount <= 0) {
                            Alert.alert("Invalid Amount", "Please enter a valid number.");
                            return;
                        }
                        const tx = {
                            id: `txn_${Date.now()}`,
                            type: 'received',
                            contactId: 'store_topup',
                            amount: numericAmount,
                            date: new Date().toISOString(),
                            note: 'Top up from Convenience Store',
                            category: 'Top Up'
                        };
                        addTransaction(tx); 
                        router.replace({ pathname: '/top-up-receipt', params: { amount: numericAmount } });
                    }
                }
            ],
            'plain-text',
            '',
            'numeric'
        );
    };

    if (!user) {
        return <SafeAreaView style={styles.container} />;
    }

    const qrCodeValue = `ANXIN-WALLET-${user.id}`;
    const barcodeValue = `ANXIN-BAR-${user.id}`;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={40} color={Colors.primary} />
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Top Up at Store</Text>
                <Text style={styles.instructions}>Show this code to the cashier to add money to your account.</Text>
                
                <View style={[styles.codeContainer, styles.shadow]}>
                    <Text style={styles.codeLabel}>Scan this QR Code</Text>
                    <QRCode
                        value={qrCodeValue}
                        size={220}
                        color={Colors.text_primary}
                        backgroundColor="white"
                    />
                    <Text style={styles.codeText}>{qrCodeValue}</Text>

                    <View style={styles.divider} />

                    <Text style={styles.codeLabel}>Or this Barcode</Text>
                    <Image 
                        source={require('../assets/images/barcode-placeholder.png')} 
                        style={styles.barcodeImage}
                    />
                    <Text style={styles.codeText}>{barcodeValue}</Text>
                </View>

                <View style={styles.storeLogos}>
                    <Text style={styles.supportedText}>Supported Stores:</Text>
                    <Text style={styles.logoPlaceholder}>7-Eleven</Text>
                    <Text style={styles.logoPlaceholder}>FamilyMart</Text>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity style={[styles.simulateButton, styles.shadow]} onPress={handleSimulatePayment}>
                    <Text style={styles.simulateButtonText}>Simulate Cashier Scan</Text>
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
        alignSelf: 'flex-start'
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
    scrollContent: {
        alignItems: 'center', 
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    title: {
        fontFamily: 'Inter_700Bold', 
        fontSize: 32, 
        color: Colors.primary, 
        textAlign: 'center',
        marginBottom: 8,
    },
    instructions: { 
        fontFamily: 'Inter_500Medium', 
        fontSize: 20, 
        color: Colors.text_secondary, 
        textAlign: 'center', 
        lineHeight: 28, 
        marginBottom: 24,
    },
    codeContainer: { 
        paddingVertical: 24,
        paddingHorizontal: 12,
        backgroundColor: 'white', 
        borderRadius: 24, 
        alignItems: 'center',
        width: '100%',
    },
    codeLabel: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 18,
        color: Colors.text_primary,
        marginBottom: 16,
    },
    codeText: {
        fontFamily: 'Inter_500Medium',
        fontSize: 14,
        color: Colors.text_secondary,
        marginTop: 16,
        textAlign: 'center',
    },
    divider: {
        width: '90%',
        height: 1,
        backgroundColor: '#E5E7EB',
        marginVertical: 24,
    },
    barcodeImage: {
        width: 280,
        height: 100,
        resizeMode: 'contain',
    },
    storeLogos: { 
        alignItems: 'center', 
        marginTop: 30,
        marginBottom: 20,
    },
    supportedText: {
        fontFamily: 'Inter_500Medium',
        fontSize: 18,
        color: Colors.text_secondary,
        marginBottom: 10,
    },
    logoPlaceholder: {
        fontFamily: 'Inter_700Bold',
        fontSize: 22,
        color: Colors.text_secondary,
        marginVertical: 4,
    },
    footer: { 
        padding: 20, 
        paddingBottom: Platform.OS === 'ios' ? 30 : 20,
        backgroundColor: Colors.background,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB'
    },
    simulateButton: { 
        backgroundColor: Colors.highlight, 
        padding: 18, 
        borderRadius: 16, 
        alignItems: 'center' 
    },
    simulateButtonText: { 
        fontFamily: 'Inter_600SemiBold', 
        fontSize: 22, 
        color: Colors.text_primary 
    },
    shadow: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
});