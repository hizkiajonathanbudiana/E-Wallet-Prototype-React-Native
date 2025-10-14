// import React from 'react';
// import { View, Text, StyleSheet, Modal, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
// import { Colors } from '../constants/Colors';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import useAudioFeedback from '../hooks/useAudioFeedback';
// import { useAuth } from '../context/AuthContext';

// const menuItems = [
//   { title: 'Main Navigation', data: [
//     { name: 'Home', icon: 'home-outline', path: '/' },
//     { name: 'History', icon: 'receipt-outline', path: '/history' },
//     { name: 'Wallet', icon: 'wallet-outline', path: '/wallet' },
//     { name: 'Profile', icon: 'person-circle-outline', path: '/profile' },
//   ]},
//   { title: 'Features', data: [
//     { name: 'Transfer', icon: 'swap-horizontal-outline', path: '/(transaction)/transfer' },
//     { name: 'Top Up', icon: 'add-circle-outline', path: '/top-up-method' },
//     { name: 'QR Scan & Pay', icon: 'qr-code-outline', path: '/scan' },
//     { name: 'Notifications', icon: 'notifications-outline', path: '/notifications' },
//     { name: 'AI Assistant', icon: 'sparkles-outline', path: '/ai-assistant' },
//     { name: 'Spending Report', icon: 'bar-chart-outline', path: '/chart' },
//   ]},
//   { title: 'Account', data: [
//     { name: 'Settings', icon: 'settings-outline', path: '/settings' },
//     { name: 'Help / Tutorial', icon: 'help-circle-outline', path: '/tutorial' },
//   ]},
// ];

// export default function MenuModal({ visible, onClose }) {
//   const { playClickSound } = useAudioFeedback();
//   const { logout } = useAuth();

//   const handleNavigate = (path) => {
//     playClickSound();
//     onClose();
//     setTimeout(() => router.push(path), 150);
//   };

//   const handleLogout = () => {
//     playClickSound();
//     onClose();
//     setTimeout(logout, 150);
//   };

//   const MenuItem = ({ item, isLogout = false }) => (
//     <TouchableOpacity
//       style={[styles.menuItem, isLogout && styles.logoutButton, styles.shadow]}
//       onPress={() => isLogout ? handleLogout() : handleNavigate(item.path)}
//     >
//       <Ionicons name={item.icon} size={28} color={isLogout ? Colors.red : Colors.text_on_dark} />
//       <Text style={[styles.menuItemText, isLogout && styles.logoutButtonText]}>{item.name}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
//       <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
//         <SafeAreaView style={styles.modalContainer}>
//           <TouchableOpacity activeOpacity={1} style={{ flex: 1 }}>
//             <View style={styles.header}>
//               <TouchableOpacity onPress={onClose} style={styles.closeButton}>
//                 <Ionicons name="close" size={32} color={Colors.primary} />
//               </TouchableOpacity>
//               <Text style={styles.headerTitle}>Menu</Text>
//               <View style={{ width: 48 }} />
//             </View>
//             <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
//               {menuItems.map((section) => (
//                 <View key={section.title} style={styles.section}>
//                   <Text style={styles.sectionTitle}>{section.title}</Text>
//                   {section.data.map((item) => <MenuItem key={item.name} item={item} />)}
//                 </View>
//               ))}
//               <View style={styles.section}>
//                 <MenuItem item={{ name: 'Log Out', icon: 'log-out-outline' }} isLogout={true} />
//               </View>
//             </ScrollView>
//           </TouchableOpacity>
//         </SafeAreaView>
//       </TouchableOpacity>
//     </Modal>
//   );
// }

// const styles = StyleSheet.create({
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
//   modalContainer: { height: '90%', backgroundColor: Colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, shadowColor: "#000", shadowOffset: { width: 0, height: -5 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 10, },
//   header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
//   headerTitle: { fontFamily: 'Inter_700Bold', fontSize: 24, color: Colors.primary },
//   closeButton: { width: 48, height: 48, justifyContent: 'center', alignItems: 'center' },
//   section: { marginTop: 24, paddingHorizontal: 20 },
//   sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.primary, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
//   menuItem: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: Colors.primary, borderRadius: 16, marginBottom: 12 },
//   menuItemText: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark, marginLeft: 16 },
//   logoutButton: { backgroundColor: '#FEE2E2' },
//   logoutButtonText: { color: Colors.red },
//   shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3.84, elevation: 5 },
// });

import React from 'react';
import { View, Text, StyleSheet, Modal, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { useAuth } from '../context/AuthContext';

const menuItems = [
    {
        title: 'Main Navigation', data: [
            { name: 'Home', icon: 'home-outline', path: '/' },
            { name: 'History', icon: 'receipt-outline', path: '/history' },
            { name: 'Wallet', icon: 'wallet-outline', path: '/wallet' },
            { name: 'Profile', icon: 'person-circle-outline', path: '/profile' },
        ]
    },
    {
        title: 'Features', data: [
            { name: 'Transfer', icon: 'swap-horizontal-outline', path: '/(transaction)/transfer' },
            { name: 'Top Up', icon: 'add-circle-outline', path: '/top-up-method' },
            { name: 'QR Scan & Pay', icon: 'qr-code-outline', path: '/scan' },
            { name: 'Notifications', icon: 'notifications-outline', path: '/notifications' },
            { name: 'AI Assistant', icon: 'sparkles-outline', path: '/ai-assistant' },
            { name: 'Spending Report', icon: 'bar-chart-outline', path: '/chart' },
        ]
    },
    {
        title: 'Account', data: [
            { name: 'Daily Limit Setting', icon: 'options-outline', path: '/settings' },
            { name: 'Account Settings', icon: 'settings-outline', disabled: true, label: 'Coming Soon' },
            { name: 'Become a Verified User', icon: 'checkmark-circle-outline', disabled: true, label: 'You are already verified' },
            { name: 'Help / Tutorial', icon: 'help-circle-outline', path: '/tutorial' },
        ]
    },
];

export default function MenuModal({ visible, onClose }) {
    const { playClickSound } = useAudioFeedback();
    const { logout } = useAuth();

    const handleNavigate = (path) => {
        playClickSound();
        onClose();
        setTimeout(() => router.push(path), 150);
    };

    const handleLogout = () => {
        playClickSound();
        onClose();
        setTimeout(logout, 150);
    };

    const MenuItem = ({ item, isLogout = false }) => (
        <TouchableOpacity
            style={[styles.menuItem, isLogout && styles.logoutButton, styles.shadow]}
            onPress={() => isLogout ? handleLogout() : handleNavigate(item.path)}
        >
            <Ionicons name={item.icon} size={28} color={isLogout ? Colors.red : Colors.text_on_dark} />
            <Text style={[styles.menuItemText, isLogout && styles.logoutButtonText]}>{item.name}</Text>
        </TouchableOpacity>
    );

    const DisabledMenuItem = ({ item }) => (
        <View style={[styles.menuItem, styles.disabledButton, styles.shadow]}>
            <Ionicons name={item.icon} size={28} color={Colors.text_secondary} />
            <View style={{ flex: 1, marginLeft: 16 }}>
                <Text style={[styles.menuItemText, styles.disabledText]}>{item.name}</Text>
                {item.label && <Text style={styles.disabledLabel}>{item.label}</Text>}
            </View>
        </View>
    );

    return (
        <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
            <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
                <SafeAreaView style={styles.modalContainer}>
                    <TouchableOpacity activeOpacity={1} style={{ flex: 1 }}>
                        <View style={styles.header}>
                            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                                <Ionicons name="close" size={32} color={Colors.primary} />
                            </TouchableOpacity>
                            <Text style={styles.headerTitle}>Menu</Text>
                            <View style={{ width: 48 }} />
                        </View>
                        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                            {menuItems.map((section) => (
                                <View key={section.title} style={styles.section}>
                                    <Text style={styles.sectionTitle}>{section.title}</Text>
                                    {section.data.map((item) =>
                                        item.disabled ? (
                                            <DisabledMenuItem key={item.name} item={item} />
                                        ) : (
                                            <MenuItem key={item.name} item={item} />
                                        )
                                    )}
                                </View>
                            ))}
                            <View style={styles.section}>
                                <MenuItem item={{ name: 'Log Out', icon: 'log-out-outline' }} isLogout={true} />
                            </View>
                        </ScrollView>
                    </TouchableOpacity>
                </SafeAreaView>
            </TouchableOpacity>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
    modalContainer: { height: '90%', backgroundColor: Colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, shadowColor: "#000", shadowOffset: { width: 0, height: -5 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 10, },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
    headerTitle: { fontFamily: 'Inter_700Bold', fontSize: 24, color: Colors.primary },
    closeButton: { width: 48, height: 48, justifyContent: 'center', alignItems: 'center' },
    section: { marginTop: 24, paddingHorizontal: 20 },
    sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.primary, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
    menuItem: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: Colors.primary, borderRadius: 16, marginBottom: 12 },
    menuItemText: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark, marginLeft: 16 },
    logoutButton: { backgroundColor: '#FEE2E2' },
    logoutButtonText: { color: Colors.red },
    shadow: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3.84, elevation: 5 },
    disabledButton: {
        backgroundColor: '#F3F4F6',
        borderColor: '#E5E7EB',
        borderWidth: 1,
    },
    disabledText: {
        color: Colors.text_secondary
    },
    disabledLabel: {
        fontFamily: 'Inter_500Medium',
        fontSize: 14,
        color: Colors.text_secondary,
        marginTop: 2
    },
});