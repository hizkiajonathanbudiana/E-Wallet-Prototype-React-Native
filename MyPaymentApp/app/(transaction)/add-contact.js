import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useUserStore } from '../../store/useUserStore';
import useAudioFeedback from '../../hooks/useAudioFeedback';
import userDirectory from '../../data/userDirectory.json';
import { Image } from 'expo-image';
import { useAuth } from '../../context/AuthContext';
import CustomPromptModal from '../../components/CustomPromptModal';
import CustomAlertModal from '../../components/CustomAlertModal';

export default function AddContactScreen() {
    const { user: authUser } = useAuth();
    const user = useUserStore(state => authUser ? state.users[authUser.id] : null);
    const { addContact } = useUserStore();
    const { playClickSound } = useAudioFeedback();
    const [searchQuery, setSearchQuery] = useState('');
    const params = useLocalSearchParams();
    const insets = useSafeAreaInsets();

    const [isPromptVisible, setPromptVisible] = useState(false);
    const [isAlertVisible, setAlertVisible] = useState(false);
    const [alertInfo, setAlertInfo] = useState({ title: '', message: '' });
    const [contactToAdd, setContactToAdd] = useState(null);

    if (!user) {
        return <ActivityIndicator style={{ flex: 1 }} />;
    }

    const availableUsers = useMemo(() => {
        const existingContactIds = new Set(user.contacts.map(c => c.id));
        const filteredDirectory = userDirectory.filter(u => u.id !== user.id && !existingContactIds.has(u.id));
        if (!searchQuery) { return filteredDirectory; }
        return filteredDirectory.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [searchQuery, user.contacts, user.id]);

    const handleAdd = (contact) => {
        playClickSound();
        setContactToAdd(contact);
        setPromptVisible(true);
    };

    const confirmAddContact = (nickname) => {
        if (!contactToAdd) return;
        const trimmedNickname = nickname ? nickname.trim() : '';
        const finalName = trimmedNickname ? `${contactToAdd.name} (${trimmedNickname})` : contactToAdd.name;

        addContact(contactToAdd, finalName);
        setPromptVisible(false);
        setContactToAdd(null);

        setAlertInfo({
            title: "Contact Added",
            message: `${finalName} has been successfully added.`
        });
        setAlertVisible(true);
    };

    const onAlertDismiss = () => {
        setAlertVisible(false);
        if (params.returnTo) {
            router.replace(params.returnTo);
        } else {
            router.back();
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.contactItem}>
            <Image source={item.profilePicture} placeholder={item.initials} style={[styles.avatar, { backgroundColor: item.color }]} contentFit="cover" />
            <Text style={styles.contactName}>{item.name}</Text>
            <TouchableOpacity style={styles.addButton} onPress={() => handleAdd(item)}>
                <Ionicons name="add" size={24} color={Colors.primary} />
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <CustomPromptModal
                visible={isPromptVisible}
                title="Add Nickname (Optional)"
                message={`You can add a nickname for ${contactToAdd?.name} to make it easier to recognize.`}
                initialValue=""
                onSubmit={confirmAddContact}
                onClose={() => { setPromptVisible(false); setContactToAdd(null); }}
            />
            <CustomAlertModal
                visible={isAlertVisible}
                title={alertInfo.title}
                message={alertInfo.message}
                buttons={[{ text: "OK", onPress: onAlertDismiss }]}
                onClose={onAlertDismiss}
            />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={40} color={Colors.primary} />
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
            </View>
            <FlatList
                data={availableUsers}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={{ paddingHorizontal: 20 }}
                ListHeaderComponent={
                    <>
                        <Text style={styles.title}>Add from Directory</Text>
                        <View style={styles.searchContainer}>
                            <Ionicons name="search" size={22} color={Colors.text_secondary} style={styles.searchIcon} />
                            <TextInput placeholder="Search by name..." placeholderTextColor={Colors.text_secondary} style={styles.searchInput} value={searchQuery} onChangeText={setSearchQuery} />
                        </View>
                    </>
                }
                ListEmptyComponent={<View style={styles.emptyContainer}><Text style={styles.emptyText}>No users found or all users have been added.</Text></View>}
            />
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
    searchContainer: { paddingVertical: 10, marginBottom: 10 },
    searchInput: { backgroundColor: Colors.card_bg, borderRadius: 12, paddingVertical: 14, paddingHorizontal: 16, paddingLeft: 45, fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_primary, borderWidth: 1, borderColor: '#E5E7EB' },
    searchIcon: { position: 'absolute', left: 14, top: 25, zIndex: 1 },
    contactItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.card_bg, padding: 12, borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 12 },
    avatar: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 12, overflow: 'hidden' },
    contactName: { flex: 1, fontFamily: 'Inter_600SemiBold', fontSize: 18, color: Colors.text_primary },
    addButton: { padding: 8, backgroundColor: Colors.highlight, borderRadius: 20 },
    emptyContainer: { alignItems: 'center', marginTop: 50 },
    emptyText: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_secondary },
});