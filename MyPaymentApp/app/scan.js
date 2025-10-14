import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Platform, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import QRCode from 'react-native-qrcode-svg';
import { useUserStore } from '../store/useUserStore';
import userDirectory from '../data/userDirectory.json'; // Import direktori

export default function ScanScreen() {
    const [mode, setMode] = useState('scan');
    const [permission, requestPermission] = useCameraPermissions();
    const { user } = useAuth();
    const { users } = useUserStore();
    const [scanned, setScanned] = useState(false);

    useEffect(() => {
        if (!permission?.granted) {
            requestPermission();
        }
    }, []);

    if (!user) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    const handleChooseFromGallery = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission required', 'You need to grant permission to access the gallery.');
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({ 
            mediaTypes: ImagePicker.MediaTypeOptions.Images, 
            quality: 1,
        });

        if (!result.canceled) {
            // --- LOGIKA SIMULASI DIUBAH DI SINI ---
            const merchants = userDirectory.filter(u => u.type === 'merchant');
            if (merchants.length === 0) {
                Alert.alert("Simulation Error", "No merchants found in the directory to simulate this payment.");
                return;
            }

            // Pilih satu merchant secara acak
            const randomMerchant = merchants[Math.floor(Math.random() * merchants.length)];

            Alert.alert(
                'Scan Simulated', 
                `QR code from gallery detected. Proceed to pay ${randomMerchant.name}?`, 
                [
                    { text: "Cancel", style: "cancel" },
                    { 
                        text: 'OK', 
                        onPress: () => router.replace({ 
                            pathname: '/(transaction)/send', 
                            params: { contactId: randomMerchant.id, isMerchant: 'true' } 
                        }) 
                    }
                ]
            );
        }
    };

    const onBarcodeScanned = (scanningResult) => {
        if (scanned) return; 
        setScanned(true);

        const fullData = scanningResult.data;
        const scannedId = fullData.replace(/^(ANXIN-WALLET-|ANXIN-QR-|ANXIN-BAR-)/, '');
        
        // Gabungkan data user dari store dan dari directory
        const allPossibleTargets = { ...users, ...userDirectory.reduce((acc, u) => ({ ...acc, [u.id]: u }), {}) };
        const target = allPossibleTargets[scannedId];

        if (target && scannedId !== user.id) {
            const isMerchant = target.type === 'merchant';
            Alert.alert(
                isMerchant ? 'Merchant Found!' : 'User Found!', 
                `Proceed to pay ${target.name}?`, 
                [
                    { text: 'Cancel', onPress: () => setScanned(false) },
                    { text: 'OK', onPress: () => router.replace({ pathname: '/(transaction)/send', params: { contactId: scannedId, isMerchant: isMerchant ? 'true' : 'false' } }) }
                ]
            );
        } else if (scannedId === user.id) {
            Alert.alert('Invalid QR Code', `You cannot send money to yourself.`, [{ text: 'OK', onPress: () => setScanned(false) }]);
        } else {
            Alert.alert('Invalid QR Code', `This QR code does not correspond to a valid user.`, [{ text: 'OK', onPress: () => setScanned(false) }]);
        }
    };

    const renderScanner = () => {
        if (!permission) return <View style={styles.content}><ActivityIndicator color={Colors.primary}/></View>;
        if (!permission.granted) {
            return (
                <View style={styles.permissionContainer}>
                    <Ionicons name="camera-outline" size={80} color={Colors.text_secondary} />
                    <Text style={styles.permissionTitle}>Camera Access Required</Text>
                    <Text style={styles.permissionText}>To scan QR codes for payments, please grant camera access.</Text>
                    <TouchableOpacity onPress={requestPermission} style={styles.permissionButton}>
                        <Text style={styles.permissionButtonText}>Grant Permission</Text>
                    </TouchableOpacity>
                </View>
            );
        }
        return (
            <CameraView style={StyleSheet.absoluteFillObject} facing="back" barcodeScannerSettings={{ barcodeTypes: ['qr'] }} onBarcodeScanned={scanned ? undefined : onBarcodeScanned}>
                <View style={styles.scannerOverlay}>
                    <Text style={styles.scannerHelpText}>Align QR code within the frame</Text>
                    <View style={styles.scannerBox} />
                </View>
            </CameraView>
        );
    };
    
    const qrCodeValue = `ANXIN-QR-${user.id}`;
    const barcodeValue = `ANXIN-BAR-${user.id}`;

    const renderMyQRCode = () => (
        <ScrollView contentContainerStyle={styles.qrScrollContent}>
            <Text style={styles.qrTitle}>Show this code to get paid</Text>
            <View style={[styles.codeContainer, styles.shadow]}>
                <Text style={styles.codeLabel}>Scan this QR Code</Text>
                <QRCode value={qrCodeValue} size={220} color={Colors.text_primary} backgroundColor="white" />
                <Text style={styles.codeText}>{qrCodeValue}</Text>
                <View style={styles.divider} />
                <Text style={styles.codeLabel}>Or this Barcode</Text>
                <Image source={require('../assets/images/barcode-placeholder.png')} style={styles.barcodeImage} />
                <Text style={styles.codeText}>{barcodeValue}</Text>
            </View>
        </ScrollView>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}><Ionicons name="close-outline" size={36} color={Colors.text_primary} /></TouchableOpacity>
                <Text style={styles.headerTitle}>Scan & Pay</Text>
                <View style={{ width: 36 }} />
            </View>
            <View style={styles.content}>{mode === 'scan' ? renderScanner() : renderMyQRCode()}</View>
            <View style={styles.footer}>
                <TouchableOpacity style={[styles.footerButton, styles.shadow]} onPress={() => setMode(mode === 'scan' ? 'my_qr' : 'scan')}>
                    <Ionicons name={mode === 'scan' ? "qr-code-outline" : "camera-outline"} size={28} color={Colors.primary} />
                    <Text style={styles.footerButtonText}>{mode === 'scan' ? 'Show My Code' : 'Scan Code'}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.footerButton, styles.shadow]} onPress={handleChooseFromGallery}>
                    <Ionicons name="image-outline" size={28} color={Colors.primary} />
                    <Text style={styles.footerButtonText}>Choose from Gallery</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
    container: { flex: 1, backgroundColor: Colors.background },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
    headerTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 22, color: Colors.primary },
    content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    permissionContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30, backgroundColor: Colors.background },
    permissionTitle: { fontFamily: 'Inter_700Bold', fontSize: 22, textAlign: 'center', color: Colors.text_primary, marginTop: 16, marginBottom: 8 },
    permissionText: { fontFamily: 'Inter_500Medium', fontSize: 16, textAlign: 'center', marginBottom: 24, color: Colors.text_secondary, lineHeight: 24 },
    permissionButton: { backgroundColor: Colors.primary, paddingVertical: 16, paddingHorizontal: 32, borderRadius: 16 },
    permissionButtonText: { color: Colors.text_on_dark, fontFamily: 'Inter_600SemiBold', fontSize: 18 },
    scannerOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
    scannerHelpText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: 'white', position: 'absolute', top: '25%' },
    scannerBox: { width: 280, height: 280, borderWidth: 2, borderColor: 'white', borderRadius: 24 },
    qrScrollContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    qrTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_secondary, textAlign: 'center', marginBottom: 24 },
    codeContainer: { paddingVertical: 24, paddingHorizontal: 12, backgroundColor: 'white', borderRadius: 24, alignItems: 'center', width: '100%', maxWidth: 350 },
    codeLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary, marginBottom: 16 },
    codeText: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_secondary, marginTop: 16, textAlign: 'center' },
    divider: { width: '90%', height: 1, backgroundColor: '#E5E7EB', marginVertical: 24 },
    barcodeImage: { width: 280, height: 100, resizeMode: 'contain' },
    footer: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: Platform.OS === 'ios' ? 30 : 20, borderTopWidth: 1, borderTopColor: '#E5E7EB', backgroundColor: Colors.background },
    footerButton: { backgroundColor: Colors.highlight, paddingVertical: 18, borderRadius: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
    footerButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_primary, marginLeft: 12 },
    shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3.84, elevation: 5 }
});