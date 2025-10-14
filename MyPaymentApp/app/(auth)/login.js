
// FILE: app/(auth)/login.js
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { Colors } from '../../constants/Colors';
import { router } from 'expo-router';
import { useUserStore } from '../../store/useUserStore';
import { Ionicons } from '@expo/vector-icons';
import useAudioFeedback from '../../hooks/useAudioFeedback';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen() {
    const { users } = useUserStore();
    const { playClickSound } = useAudioFeedback();
    const { login } = useAuth(); // Ambil fungsi login dari AuthContext

    const handleSelectProfile = (userId) => {
        playClickSound();
        // Cukup panggil login di sini jika tidak ingin pakai biometrik,
        // atau arahkan ke verify.js jika ingin pakai biometrik
        // login(userId);
        router.push({ pathname: '/(auth)/verify', params: { userId } });
    };

    const UserLoginButton = ({ userId }) => {
        const user = users[userId];
        if (!user) return null;
        
        return (
            <TouchableOpacity style={styles.profileButton} onPress={() => handleSelectProfile(userId)}>
                <Image source={user.profilePicture} placeholder={user.name.charAt(0)} style={styles.avatar} contentFit="cover" />
                <View style={styles.textContainer}>
                    <Text style={styles.name}>{user.name}</Text>
                    <Text style={styles.phone}>{user.phone}</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={Colors.text_primary} />
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Image source={require('../../assets/images/icon.png')} style={styles.logo} />
                <Text style={styles.title}>Welcome to Anxin</Text>
                <Text style={styles.subtitle}>Please select your profile to continue.</Text>
            </View>
            <View style={styles.profileList}>
                <UserLoginButton userId="mrs_chen_123" />
                <UserLoginButton userId="david_456" />
            </View>
            <View style={styles.footer}>
                <Text style={styles.footerText}>Don't see your profile? Contact support.</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background, justifyContent: 'center' },
    header: { alignItems: 'center', padding: 20, marginBottom: 20 },
    logo: { width: 80, height: 80, marginBottom: 16 },
    title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.text_primary, marginBottom: 8 },
    subtitle: { fontFamily: 'Inter_500Medium', fontSize: 18, color: Colors.text_secondary },
    profileList: { paddingHorizontal: 20 },
    profileButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card_bg, padding: 20, borderRadius: 20, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 16 },
    avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: Colors.primary },
    textContainer: { flex: 1, marginLeft: 16 },
    name: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_primary },
    phone: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_secondary, marginTop: 4 },
    footer: { position: 'absolute', bottom: 40, alignSelf: 'center' },
    footerText: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_secondary },
});