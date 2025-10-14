import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useUserStore } from '../store/useUserStore';
import useAudioFeedback from '../hooks/useAudioFeedback';
import { Image } from 'expo-image';
import CustomAlertModal from './CustomAlertModal';
import CustomPromptModal from './CustomPromptModal';

export default function ContactList({ contacts, onContactPress, showActions = false, isSelectable = () => true }) {
    const { deleteContact, updateContactName, togglePinContact } = useUserStore();
    const { playClickSound } = useAudioFeedback();

    const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);
    const [contactToDelete, setContactToDelete] = useState(null);
    const [isEditModalVisible, setEditModalVisible] = useState(false);
    const [contactToEdit, setContactToEdit] = useState(null);

    const handleDeletePress = (contact) => { playClickSound(); setContactToDelete(contact); setDeleteModalVisible(true); };
    const handleEditPress = (contact) => { playClickSound(); setContactToEdit(contact); setEditModalVisible(true); };
    const handlePinPress = (contact) => { playClickSound(); togglePinContact(contact.id); };

    const confirmDelete = () => { if (contactToDelete) { deleteContact(contactToDelete.id); } setDeleteModalVisible(false); setContactToDelete(null); };
    const confirmEdit = (newNickname) => { if (contactToEdit) { const nameMatch = contactToEdit.name.match(/(.*) \((.*)\)/); const baseName = nameMatch ? nameMatch[1] : contactToEdit.name; const trimmedNickname = newNickname ? newNickname.trim() : ''; const finalName = trimmedNickname ? `${baseName} (${trimmedNickname})` : baseName; updateContactName(contactToEdit.id, finalName); } setEditModalVisible(false); setContactToEdit(null); };

    const nameMatch = contactToEdit?.name.match(/(.*) \((.*)\)/);
    const baseName = nameMatch ? nameMatch[1] : contactToEdit?.name;
    const currentNickname = nameMatch ? nameMatch[2] : '';
    
    const Avatar = ({ source, initials, style, textStyle }) => (
        <View style={style}>
            {source ? (
                <Image source={source} style={{width: '100%', height: '100%'}} contentFit="cover" />
            ) : (
                <Text style={textStyle}>{initials}</Text>
            )}
        </View>
    );

    const ContactItem = ({ item }) => {
        const selectable = isSelectable(item);
        return(
            <View style={styles.contactItemContainer}>
                <TouchableOpacity 
                    style={styles.contactItem} 
                    onPress={() => onContactPress(item)} 
                    disabled={!selectable && !showActions}
                >
                    <Avatar 
                        source={item.profilePicture} 
                        initials={item.initials}
                        style={[styles.avatarPlaceholder, !selectable && styles.disabled, { backgroundColor: item.color }]} 
                        textStyle={[styles.avatarPlaceholderText, { color: item.textColor }]}
                    />
                    <View style={styles.contactDetails}>
                        <Text style={[styles.contactName, !selectable && styles.disabledText]} numberOfLines={2}>
                            {item.name}{' '}
                            {item.isVerified && <Ionicons name="checkmark-circle" size={20} color={Colors.highlight} />}
                        </Text>
                        <Text style={[styles.contactHandle, !selectable && styles.disabledText]}>@{item.id}</Text>
                    </View>
                </TouchableOpacity>
                {showActions && (
                    <View style={styles.actionButtons}>
                        <TouchableOpacity onPress={() => handlePinPress(item)} style={styles.actionButton}>
                            <Ionicons name={item.isPinned ? "pin" : "pin-outline"} size={26} color={item.isPinned ? Colors.highlight : Colors.text_on_dark} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleEditPress(item)} style={styles.actionButton}>
                            <Ionicons name="pencil-outline" size={26} color={Colors.text_on_dark} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleDeletePress(item)} style={styles.actionButton}>
                            <Ionicons name="trash-outline" size={26} color={Colors.red} />
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        );
    };

    return (
        <>
            <CustomAlertModal visible={isDeleteModalVisible} title="Delete Contact" message={`Are you sure you want to delete ${contactToDelete?.name}?`} buttons={[{ text: "Cancel", onPress: () => setDeleteModalVisible(false) }, { text: "Delete", style: 'destructive', onPress: confirmDelete }]} onClose={() => setDeleteModalVisible(false)} />
            <CustomPromptModal visible={isEditModalVisible} title={`Edit Nickname`} message={`Enter a nickname for ${baseName}.`} initialValue={currentNickname} onSubmit={confirmEdit} onClose={() => setEditModalVisible(false)} />
            <View style={styles.card}>
                {contacts.length > 0 ? contacts.map((item, index) => (
                    <View key={item.id}>
                        <ContactItem item={item} />
                        {index < contacts.length - 1 && <View style={styles.divider} />}
                    </View>
                )) : (<Text style={styles.emptyText}>No contacts found.</Text>)}
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    card: { 
        backgroundColor: Colors.primary, 
        borderRadius: 16,
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.23,
                shadowRadius: 2.62,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    contactItemContainer: { 
        paddingHorizontal: 16, 
        paddingTop: 16,
        paddingBottom: 16, // <-- BUG FIX DI SINI: Menambahkan padding bawah
    },
    contactItem: { 
        flexDirection: 'row', 
        alignItems: 'center' 
    },
    avatarPlaceholder: { 
        width: 56, 
        height: 56, 
        borderRadius: 28, 
        marginRight: 16, 
        justifyContent: 'center', 
        alignItems: 'center', 
        overflow: 'hidden' 
    },
    avatarPlaceholderText: { 
        fontFamily: 'Inter_700Bold', 
        fontSize: 22 
    },
    contactDetails: { 
        flex: 1, 
        justifyContent: 'center' 
    },
    contactName: { 
        fontFamily: 'Inter_600SemiBold', 
        fontSize: 20, 
        color: Colors.text_on_dark, 
        flexWrap: 'wrap', 
        marginBottom: 4 
    },
    contactHandle: { 
        fontFamily: 'Inter_400Regular', 
        fontSize: 18, 
        color: Colors.text_on_dark, 
        opacity: 0.7 
    },
    actionButtons: { 
        flexDirection: 'row', 
        justifyContent: 'flex-end', 
        alignItems: 'center', 
        borderTopWidth: 1, 
        borderTopColor: Colors.secondary, 
        marginTop: 12, 
        paddingTop: 8, 
        marginHorizontal: -16, 
        paddingHorizontal: 4 
    },
    actionButton: { 
        padding: 12 
    },
    divider: { 
        height: 2, 
        backgroundColor: Colors.highlight, 
        // marginTop: 16 <--- INI DIHAPUS, karena padding sudah ditangani di container
    },
    emptyText: { 
        padding: 20, 
        textAlign: 'center', 
        fontFamily: 'Inter_500Medium', 
        color: Colors.text_on_dark, 
        opacity: 0.7 
    },
    disabled: { 
        opacity: 0.5 
    },
    disabledText: { 
        color: 'rgba(255,255,255,0.5)'
    },
});