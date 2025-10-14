
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, SectionList, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useUserStore } from '../store/useUserStore';
import { format } from 'date-fns';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { useAuth } from '../context/AuthContext';
import useAudioFeedback from '../hooks/useAudioFeedback';

export default function HistoryScreen() {
  const { user } = useAuth();
  const getContactById = useUserStore((state) => state.getContactById);
  const { playClickSound } = useAudioFeedback();
  const [searchQuery, setSearchQuery] = React.useState('');

  if (!user) {
    return (<View style={styles.loadingContainer}><ActivityIndicator size="large" color={Colors.primary} /></View>);
  }

  const transactions = user.transactions;

  const processedData = useMemo(() => {
    const filteredTxs = !searchQuery ? transactions : transactions.filter(tx => { const contact = getContactById(tx.contactId); const query = searchQuery.toLowerCase(); if (!contact) return tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); return contact.name.toLowerCase().includes(query) || tx.note.toLowerCase().includes(query) || (tx.category || '').toLowerCase().includes(query); });
    const groupedByMonth = filteredTxs.reduce((acc, tx) => { const monthKey = format(new Date(tx.date), 'MMMM yyyy'); if (!acc[monthKey]) acc[monthKey] = []; acc[monthKey].push(tx); return acc; }, {});
    const sections = Object.keys(groupedByMonth).map(month => ({ title: month, data: groupedByMonth[month], })).sort((a, b) => new Date(b.data[0].date) - new Date(a.data[0].date));
    return { sections };
  }, [transactions, searchQuery, getContactById]);

  const Avatar = ({ source, initials, style, textStyle }) => (
    <View style={style}>
      {source ? (
        <Image source={source} style={{ width: '100%', height: '100%' }} contentFit="cover" />
      ) : (
        <Text style={textStyle}>{initials}</Text>
      )}
    </View>
  );

  const renderTransactionItem = ({ item }) => {
    const fallbackContact = { name: "System", initials: "S", profilePicture: null, color: Colors.highlight, textColor: Colors.primary };
    const contact = getContactById(item.contactId) || fallbackContact;
    const isReceived = item.type === 'received' || item.type === 'top-up';

    return (
      <TouchableOpacity style={[styles.transactionItem, styles.shadow]} onPress={() => { playClickSound(); router.push({ pathname: '/transaction-detail', params: { transactionId: item.id } }) }}>
        <Avatar
          source={contact.profilePicture}
          initials={contact.initials}
          style={[styles.avatar, { backgroundColor: contact.color }]}
          textStyle={[styles.avatarText, { color: contact.textColor }]}
        />
        <View style={styles.transactionDetails}>
          <Text style={styles.transactionTitle} numberOfLines={1}>{contact.name}</Text>
          <Text style={styles.transactionSubtitle} numberOfLines={1}>{isReceived ? `Money received` : `Money sent`}</Text>
          <Text style={styles.transactionNote} numberOfLines={1}>"{item.note}"</Text>
        </View>
        <View style={styles.amountContainer}>
          <Text style={[styles.transactionAmount, isReceived ? styles.amountReceived : styles.amountSent]}>
            {isReceived ? '+' : '-'}{item.amount.toLocaleString()} NTD$
          </Text>
          <Text style={styles.transactionDate}>{format(new Date(item.date), 'd MMM yyyy')}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const ListHeader = () => (
    <>
      <Text style={styles.title}>History</Text>
      <View style={[styles.searchContainer, styles.shadow]}>
        <Ionicons name="search" size={28} color={Colors.text_on_dark} style={styles.searchIcon} />
        <TextInput placeholder="Search" placeholderTextColor={'rgba(255,255,255,0.7)'} style={styles.searchInput} value={searchQuery} onChangeText={setSearchQuery} />
      </View>

      <View style={styles.shortcutWrapper}>
        <TouchableOpacity style={[styles.shortcutButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/chart'); }}>
          <Ionicons name="bar-chart-outline" size={30} color={Colors.primary} />
          <Text style={styles.shortcutText}>Spending Report</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.shortcutButton, styles.shadow]} onPress={() => { playClickSound(); router.push('/ai-assistant'); }}>
          <Ionicons name="sparkles-outline" size={30} color={Colors.primary} />
          <Text style={styles.shortcutText}>AI Assistant</Text>
        </TouchableOpacity>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => { playClickSound(); router.back(); }} style={styles.backButton}>
          <Ionicons name="chevron-back" size={40} color={Colors.primary} />
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
      <SectionList
        sections={processedData.sections}
        keyExtractor={(item, index) => item.id + index}
        renderItem={renderTransactionItem}
        renderSectionHeader={({ section: { title } }) => <Text style={styles.sectionHeader}>{title}</Text>}
        ListHeaderComponent={ListHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20 }}
        stickySectionHeadersEnabled={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingHorizontal: 10,
    paddingVertical: 12,
    alignSelf: 'flex-start',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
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
    marginBottom: 16,
    textAlign: 'center'
  },
  searchContainer: {
    marginBottom: 24,
  },
  searchInput: {
    backgroundColor: Colors.primary,
    color: Colors.text_on_dark,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 20,
    paddingLeft: 60,
    fontFamily: 'Inter_500Medium',
    fontSize: 24
  },
  searchIcon: {
    position: 'absolute',
    left: 20,
    top: 20,
    zIndex: 1,
    opacity: 0.8,
  },
  shortcutWrapper: {
    marginBottom: 24,
  },
  shortcutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.highlight,
    borderRadius: 16,
    padding: 18,
    justifyContent: 'flex-start',
    paddingLeft: 20,
    marginBottom: 16,
  },
  shortcutText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 22,
    color: Colors.text_primary,
    marginLeft: 12
  },
  sectionHeader: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 22,
    color: Colors.primary,
    marginBottom: 12,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: Colors.secondary,
    borderRadius: 16,
    marginBottom: 12,
  },
  avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 16, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontFamily: 'Inter_700Bold', fontSize: 22 },
  transactionDetails: { flex: 1 },
  transactionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 20, color: Colors.text_on_dark },
  transactionSubtitle: { fontFamily: 'Inter_500Medium', fontSize: 16, color: Colors.text_on_dark, opacity: 0.8, marginTop: 2, },
  transactionNote: { fontFamily: 'Inter_400Regular', fontSize: 16, color: Colors.text_on_dark, marginTop: 4, fontStyle: 'italic' },

  amountContainer: { alignItems: 'flex-end', justifyContent: 'center' },
  transactionAmount: { fontFamily: 'Inter_700Bold', fontSize: 20, color: Colors.text_on_dark },
  transactionDate: { fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.text_on_dark, opacity: 0.7, marginTop: 4 },
  amountReceived: { color: Colors.highlight },

  shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2, },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
});