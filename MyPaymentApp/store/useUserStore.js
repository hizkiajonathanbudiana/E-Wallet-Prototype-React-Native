

// // // // // // // // // FILE: store/useUserStore.js
// // // // // // // // import { create } from 'zustand';
// // // // // // // // import { persist, createJSONStorage } from 'zustand/middleware';
// // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // import initialData from '../data/multiUserData.json';
// // // // // // // // import { isToday, isThisMonth, format } from 'date-fns';
// // // // // // // // import { scheduleLocalNotification } from '../services/notificationService';
// // // // // // // // import { Alert } from 'react-native';
// // // // // // // // import { router } from 'expo-router';

// // // // // // // // const TAIWAN_BANKS = ['CTBC Bank', 'E.Sun Bank', 'Cathay United Bank', 'Fubon Bank', 'Bank of Taiwan', 'Mega Bank', 'First Bank', 'Chang Hwa Bank', 'Hua Nan Bank', 'Land Bank of Taiwan'];

// // // // // // // // for (const key in initialData) {
// // // // // // // //     const user = initialData[key];
// // // // // // // //     user.pendingNotifications = user.pendingNotifications || [];
// // // // // // // //     user.guardianRequests = user.guardianRequests || [];
// // // // // // // //     user.alerts = user.alerts || [];
// // // // // // // //     user.cards = user.cards || [];
// // // // // // // //     user.contacts = user.contacts || [];
// // // // // // // //     user.transactions = user.transactions || [];
// // // // // // // //     if (user.guardian === undefined) {
// // // // // // // //         user.guardian = { id: null, status: 'none' };
// // // // // // // //     }
// // // // // // // // }

// // // // // // // // export const useUserStore = create(
// // // // // // // //   persist(
// // // // // // // //     (set, get) => ({
// // // // // // // //       currentUser: null,
// // // // // // // //       users: initialData,
// // // // // // // //       isInitialized: false,

// // // // // // // //       setInitialized: () => set({ isInitialized: true }),
// // // // // // // //       login: (userId) => { if (get().users[userId]) { set({ currentUser: userId }); return true; } return false; },
// // // // // // // //       logout: () => set({ currentUser: null }),
// // // // // // // //       _resetState: () => { set({ users: initialData, currentUser: null }); console.log("APP STATE HAS BEEN FORCE RESET!"); },

// // // // // // // //       addTransaction: (transaction) => {
// // // // // // // //         set((state) => {
// // // // // // // //           const { users, currentUser } = state;
// // // // // // // //           if (!currentUser) return state;
      
// // // // // // // //           const txWithRead = { ...transaction, id: transaction.id || `txn_${Date.now()}`, date: new Date().toISOString(), read: false };
      
// // // // // // // //           let updatedUsers = { ...users };
// // // // // // // //           const sender = users[currentUser];
      
// // // // // // // //           if (txWithRead.type === 'top-up' || (txWithRead.type === 'received' && (txWithRead.contactId === 'system_topup' || txWithRead.contactId === 'store_topup'))) {
// // // // // // // //             const updatedUser = { ...sender, balance: sender.balance + txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
// // // // // // // //             scheduleLocalNotification({ title: "💰 Top Up Successful!", body: `You added ${txWithRead.amount.toLocaleString()} NTD$ to your balance.` });
// // // // // // // //             return { users: { ...users, [currentUser]: updatedUser } };
// // // // // // // //           }
      
// // // // // // // //           const contactInfo = get().getContactById(txWithRead.contactId);
// // // // // // // //           if (!contactInfo) { console.error("Contact info not found for ID:", txWithRead.contactId); return state; }
      
// // // // // // // //           updatedUsers[currentUser] = { ...sender, balance: sender.balance - txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
      
// // // // // // // //           const receiverIsInternalUser = !!users[txWithRead.contactId];
// // // // // // // //           if (receiverIsInternalUser) {
// // // // // // // //             const receiver = users[txWithRead.contactId];
// // // // // // // //             const receiverNotification = { title: "✅ Money Received!", body: `You received ${txWithRead.amount.toLocaleString()} NTD$ from ${sender.name}.` };
// // // // // // // //             const receiverTx = { id: `txn_${Date.now()}_received`, type: 'received', contactId: currentUser, amount: txWithRead.amount, date: txWithRead.date, note: txWithRead.note, category: 'Transfer In', read: false };
// // // // // // // //             updatedUsers[txWithRead.contactId] = { ...receiver, balance: receiver.balance + txWithRead.amount, transactions: [receiverTx, ...receiver.transactions], pendingNotifications: [...(receiver.pendingNotifications || []), receiverNotification] };
// // // // // // // //           }
      
// // // // // // // //           if (sender.guardian && sender.guardian.status === 'approved' && sender.guardian.id) {
// // // // // // // //             const guardian = users[sender.guardian.id];
// // // // // // // //             const limitTrigger = sender.dailyLimit * 0.5;
// // // // // // // //             // ### BUG FIX: Changed > to >= to include transactions equal to the limit trigger ###
// // // // // // // //             if (guardian && txWithRead.amount >= limitTrigger) {
// // // // // // // //               const alertMessage = `ALERT: A large transaction of ${txWithRead.amount.toLocaleString()} NTD$ was made from ${sender.name}'s account.`;
// // // // // // // //               const newAlert = { id: `alert_${Date.now()}`, message: alertMessage, date: new Date().toISOString(), read: false };
// // // // // // // //               const guardianUser = updatedUsers[sender.guardian.id] || users[sender.guardian.id];
// // // // // // // //               updatedUsers[sender.guardian.id] = { ...guardianUser, alerts: [...(guardianUser.alerts || []), newAlert] };
// // // // // // // //             }
// // // // // // // //           }
      
// // // // // // // //           scheduleLocalNotification({ title: "💸 Money Sent!", body: `You sent ${txWithRead.amount.toLocaleString()} NTD$ to ${contactInfo.name}.` });
// // // // // // // //           return { users: updatedUsers };
// // // // // // // //         });
// // // // // // // //       },
      
// // // // // // // //       requestGuardian: (guardianId) => {
// // // // // // // //         set((state) => {
// // // // // // // //             const { currentUser, users } = state;
// // // // // // // //             const sender = users[currentUser];
// // // // // // // //             const guardian = users[guardianId];
    
// // // // // // // //             if (!guardian) { Alert.alert("Invalid Contact", "This contact is not a registered user and cannot be assigned as a guardian."); return state; }
// // // // // // // //             if (!sender || guardianId === currentUser) { Alert.alert("Invalid Selection", "You cannot select yourself as a guardian."); return state; }
// // // // // // // //             if (guardian.guardianRequests?.some(req => req.fromId === currentUser)) { Alert.alert("Request Already Sent", `You have already sent a guardian request to ${guardian.name}.`); return state; }

// // // // // // // //             const updatedUsers = { ...users, [currentUser]: { ...sender, guardian: { id: guardianId, status: 'pending' } }, [guardianId]: { ...guardian, guardianRequests: [...(guardian.guardianRequests || []), { fromId: currentUser, fromName: sender.name }] } };
// // // // // // // //             Alert.alert("Request Sent", `Your guardian request has been sent to ${guardian.name}.`, [{ text: "OK", onPress: () => router.back() }]);
// // // // // // // //             return { users: updatedUsers };
// // // // // // // //         });
// // // // // // // //       },
      
// // // // // // // //       stopGuarding: (wardId) => {
// // // // // // // //           set((state) => {
// // // // // // // //               const { currentUser, users } = state;
// // // // // // // //               const ward = users[wardId];
// // // // // // // //               if (!ward || !currentUser || ward.guardian?.id !== currentUser) { Alert.alert("Error", "Unable to stop guarding this user."); return state; }
// // // // // // // //               const updatedWard = { ...ward, guardian: { id: null, status: 'none' } };
// // // // // // // //               return { users: { ...users, [wardId]: updatedWard } };
// // // // // // // //           });
// // // // // // // //       },

// // // // // // // //       respondToGuardianRequest: (requesterId, response) => { set((state) => { const { currentUser, users } = state; const guardian = users[currentUser]; const requester = users[requesterId]; if (!guardian || !requester) return state; const updatedRequester = { ...requester, guardian: { ...requester.guardian, status: response === 'approved' ? 'approved' : 'none', id: response === 'approved' ? currentUser : null } }; const updatedGuardian = { ...guardian, guardianRequests: guardian.guardianRequests.filter(req => req.fromId !== requesterId) }; return { users: { ...users, [requesterId]: updatedRequester, [currentUser]: updatedGuardian } }; }); },
// // // // // // // //       removeGuardian: () => { set((state) => { const { currentUser, users } = state; const user = users[currentUser]; if (!user || !user.guardian || user.guardian.status === 'none') return state; return { users: { ...users, [currentUser]: { ...user, guardian: { id: null, status: 'none' } } } }; }); },
// // // // // // // //       clearPendingNotifications: (userId) => { set((state) => { if (!state.users[userId]) return state; return { users: { ...state.users, [userId]: { ...state.users[userId], pendingNotifications: [] } } } }); },
// // // // // // // //       setHasSeenTutorial: () => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], hasSeenTutorial: true } } } }); },
// // // // // // // //       updateProfilePicture: (url) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], profilePicture: url } } } }); },
// // // // // // // //       setDailyLimit: (limit) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], dailyLimit: limit } } } }); },
      
// // // // // // // //       addCard: (newCard) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const randomBank = TAIWAN_BANKS[Math.floor(Math.random() * TAIWAN_BANKS.length)]; const cardWithBank = { ...newCard, bank: randomBank }; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, cards: [...user.cards, cardWithBank] } } }; }); },
// // // // // // // //       deleteCard: (cardId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedCards = user.cards.filter(card => card.id !== cardId); return { users: { ...users, [currentUser]: { ...user, cards: updatedCards } } }; }); },
// // // // // // // //       addContact: (contact) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; if (user.contacts.some(c => c.id === contact.id)) { Alert.alert("Contact Exists", `${contact.name} is already in your contact list.`); return state; } const newContact = { ...contact, profilePicture: users[contact.id]?.profilePicture || null, isPinned: false }; return { users: { ...users, [currentUser]: { ...user, contacts: [...user.contacts, newContact] } } }; }); },
// // // // // // // //       deleteContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, contacts: user.contacts.filter(c => c.id !== contactId) } } }; }); },
// // // // // // // //       updateContactName: (contactId, newName) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, name: newName } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // // // // // //       updateTransactionCategory: (transactionId, category) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedTransactions = user.transactions.map(tx => tx.id === transactionId ? { ...tx, category } : tx); return { users: { ...users, [currentUser]: { ...user, transactions: updatedTransactions } } }; }); },
// // // // // // // //       togglePinContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, isPinned: !c.isPinned } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
      
// // // // // // // //       getUnreadCount: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; const user = users[currentUser]; const unreadTransactions = (user.transactions || []).filter(tx => tx.read === false).length; const unreadAlerts = (user.alerts || []).filter(alert => alert.read === false).length; return unreadTransactions + unreadAlerts; },
// // // // // // // //       markAllAsRead: () => { const unreadCount = get().getUnreadCount(); if (unreadCount === 0) return; set((state) => { const { users, currentUser } = state; if (!currentUser || !users[currentUser]) return state; const user = users[currentUser]; const readTransactions = (user.transactions || []).map(tx => ({ ...tx, read: true })); const readAlerts = (user.alerts || []).map(alert => ({ ...alert, read: true })); return { users: { ...users, [currentUser]: { ...user, transactions: readTransactions, alerts: readAlerts } } }; }); },
      
// // // // // // // //       getContactById: (contactId) => { const { users, currentUser } = get(); if (!currentUser) return null; const user = users[currentUser]; if (!user) return null; if (contactId === 'system_topup') return { id: 'system_topup', name: 'Top Up from Card', initials: 'TU', profilePicture: null, color: '#D1FAE5' }; if (contactId === 'store_topup') return { id: 'store_topup', name: 'Top Up at Store', initials: 'TU', profilePicture: null, color: '#D1FAE5' }; const personalContact = user.contacts.find(c => c.id === contactId); if (personalContact) { const globalData = users[contactId]; return globalData ? { ...globalData, ...personalContact } : personalContact; } return users[contactId] || null; },
// // // // // // // //       getTransactionById: (transactionId) => { const { users, currentUser } = get(); if (!currentUser) return null; return users[currentUser]?.transactions.find(tx => tx.id === transactionId); },
// // // // // // // //       getTodaySpending: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; return users[currentUser].transactions.filter(tx => tx.type === 'sent' && isToday(new Date(tx.date))).reduce((sum, tx) => sum + tx.amount, 0); },
// // // // // // // //       getAiAnswer: (questionKey) => { const { users, currentUser } = get(); const user = users[currentUser]; if (!user) return "Please log in to use the assistant."; const { transactions } = user; const fallbackName = "an unknown contact"; switch (questionKey) { case 'LARGEST_EXPENSE': { const sentThisMonth = transactions.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date))); if (sentThisMonth.length === 0) return "You have no expenses this month."; const largestTx = sentThisMonth.reduce((max, tx) => tx.amount > max.amount ? tx : max); const contact = get().getContactById(largestTx.contactId); const contactName = contact ? contact.name : fallbackName; return `Your largest expense this month was ${largestTx.amount.toLocaleString()} NTD$ for "${largestTx.note}" paid to ${contactName}.`; } case 'FOOD_TOTAL': { const foodTotal = transactions.filter(tx => tx.category === 'Food & Drink' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0); if (foodTotal === 0) return "You haven't spent any money on food and drinks yet."; return `You have spent a total of ${foodTotal.toLocaleString()} NTD$ on food and drinks.`; } case 'LAST_5_TX': { if (transactions.length === 0) return "You have no transactions yet."; const last5 = transactions.slice(0, 5); const formattedList = last5.map(tx => { const contact = get().getContactById(tx.contactId); const contactName = contact ? contact.name : fallbackName; const type = tx.type === 'sent' ? 'Sent' : 'Received'; const date = format(new Date(tx.date), 'MMM d'); return `\n- ${type} ${tx.amount.toLocaleString()} NTD$ ${tx.type === 'sent' ? 'to' : 'from'} ${contactName} on ${date}.`; }).join(''); return `Here are your last 5 transactions:${formattedList}`; } default: return "I'm sorry, I can't answer that question yet."; } },
// // // // // // // //       getUserOrMerchantById: (id) => {
// // // // // // // //         const { users } = get();
// // // // // // // //         // Cek di data user utama (Mrs. Chen, David)
// // // // // // // //         if (users[id]) {
// // // // // // // //             return users[id];
// // // // // // // //         }
// // // // // // // //         // Cek di direktori (untuk merchant dan user yang belum jadi kontak)
// // // // // // // //         const fromDirectory = userDirectory.find(u => u.id === id);
// // // // // // // //         return fromDirectory || null;
// // // // // // // //       },
// // // // // // // //     }),
// // // // // // // //     {
// // // // // // // //       name: 'user-multi-storage',
// // // // // // // //       storage: createJSONStorage(() => AsyncStorage),
// // // // // // // //       onRehydrateStorage: () => (state) => {
// // // // // // // //         if (state) {
// // // // // // // //             state.setInitialized();
// // // // // // // //         }
// // // // // // // //       },
// // // // // // // //     }
// // // // // // // //   )
// // // // // // // // );



// // // // // // // // // FILE: store/useUserStore.js
// // // // // // // // import { create } from 'zustand';
// // // // // // // // import { persist, createJSONStorage } from 'zustand/middleware';
// // // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // // import initialData from '../data/multiUserData.json';
// // // // // // // // import { isToday, isThisMonth, format } from 'date-fns';
// // // // // // // // import { scheduleLocalNotification } from '../services/notificationService';
// // // // // // // // import { Alert } from 'react-native';
// // // // // // // // import { router } from 'expo-router';

// // // // // // // // const TAIWAN_BANKS = ['CTBC Bank', 'E.Sun Bank', 'Cathay United Bank', 'Fubon Bank', 'Bank of Taiwan', 'Mega Bank', 'First Bank', 'Chang Hwa Bank', 'Hua Nan Bank', 'Land Bank of Taiwan'];

// // // // // // // // for (const key in initialData) {
// // // // // // // //     const user = initialData[key];
// // // // // // // //     user.pendingNotifications = user.pendingNotifications || [];
// // // // // // // //     user.guardianRequests = user.guardianRequests || [];
// // // // // // // //     user.alerts = user.alerts || [];
// // // // // // // //     user.cards = user.cards || [];
// // // // // // // //     user.contacts = user.contacts || [];
// // // // // // // //     user.transactions = user.transactions || [];
// // // // // // // //     if (user.guardian === undefined) {
// // // // // // // //         user.guardian = { id: null, status: 'none' };
// // // // // // // //     }
// // // // // // // // }

// // // // // // // // export const useUserStore = create(
// // // // // // // //   persist(
// // // // // // // //     (set, get) => ({
// // // // // // // //       currentUser: null,
// // // // // // // //       users: initialData,
// // // // // // // //       isInitialized: false,

// // // // // // // //       setInitialized: () => set({ isInitialized: true }),
// // // // // // // //       login: (userId) => { if (get().users[userId]) { set({ currentUser: userId }); return true; } return false; },
// // // // // // // //       logout: () => set({ currentUser: null }),
// // // // // // // //       _resetState: () => { set({ users: initialData, currentUser: null }); console.log("APP STATE HAS BEEN FORCE RESET!"); },

// // // // // // // //       addTransaction: (transaction) => {
// // // // // // // //         set((state) => {
// // // // // // // //           const { users, currentUser } = state;
// // // // // // // //           if (!currentUser) return state;
      
// // // // // // // //           const txWithRead = { ...transaction, id: transaction.id || `txn_${Date.now()}`, date: new Date().toISOString(), read: false };
      
// // // // // // // //           let updatedUsers = { ...users };
// // // // // // // //           const sender = users[currentUser];
      
// // // // // // // //           if (txWithRead.type === 'top-up' || (txWithRead.type === 'received' && (txWithRead.contactId === 'system_topup' || txWithRead.contactId === 'store_topup'))) {
// // // // // // // //             const updatedUser = { ...sender, balance: sender.balance + txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
// // // // // // // //             scheduleLocalNotification({ title: "💰 Top Up Successful!", body: `You added ${txWithRead.amount.toLocaleString()} NTD$ to your balance.` });
// // // // // // // //             return { users: { ...users, [currentUser]: updatedUser } };
// // // // // // // //           }
      
// // // // // // // //           const contactInfo = get().getContactById(txWithRead.contactId);
// // // // // // // //           if (!contactInfo) { console.error("Contact info not found for ID:", txWithRead.contactId); return state; }
      
// // // // // // // //           updatedUsers[currentUser] = { ...sender, balance: sender.balance - txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
      
// // // // // // // //           const receiverIsInternalUser = !!users[txWithRead.contactId];
// // // // // // // //           if (receiverIsInternalUser) {
// // // // // // // //             const receiver = users[txWithRead.contactId];
// // // // // // // //             const receiverNotification = { title: "✅ Money Received!", body: `You received ${txWithRead.amount.toLocaleString()} NTD$ from ${sender.name}.` };
// // // // // // // //             const receiverTx = { id: `txn_${Date.now()}_received`, type: 'received', contactId: currentUser, amount: txWithRead.amount, date: txWithRead.date, note: txWithRead.note, category: 'Transfer In', read: false };
// // // // // // // //             updatedUsers[txWithRead.contactId] = { ...receiver, balance: receiver.balance + txWithRead.amount, transactions: [receiverTx, ...receiver.transactions], pendingNotifications: [...(receiver.pendingNotifications || []), receiverNotification] };
// // // // // // // //           }
      
// // // // // // // //           if (sender.guardian && sender.guardian.status === 'approved' && sender.guardian.id) {
// // // // // // // //             const guardian = users[sender.guardian.id];
// // // // // // // //             const limitTrigger = sender.dailyLimit * 0.5;
// // // // // // // //             // ### BUG FIX: Changed > to >= to include transactions equal to the limit trigger ###
// // // // // // // //             if (guardian && txWithRead.amount >= limitTrigger) {
// // // // // // // //               const alertMessage = `ALERT: A large transaction of ${txWithRead.amount.toLocaleString()} NTD$ was made from ${sender.name}'s account.`;
// // // // // // // //               const newAlert = { id: `alert_${Date.now()}`, message: alertMessage, date: new Date().toISOString(), read: false };
// // // // // // // //               const guardianUser = updatedUsers[sender.guardian.id] || users[sender.guardian.id];
// // // // // // // //               updatedUsers[sender.guardian.id] = { ...guardianUser, alerts: [...(guardianUser.alerts || []), newAlert] };
// // // // // // // //             }
// // // // // // // //           }
      
// // // // // // // //           scheduleLocalNotification({ title: "💸 Money Sent!", body: `You sent ${txWithRead.amount.toLocaleString()} NTD$ to ${contactInfo.name}.` });
// // // // // // // //           return { users: updatedUsers };
// // // // // // // //         });
// // // // // // // //       },
      
// // // // // // // //       requestGuardian: (guardianId) => {
// // // // // // // //         set((state) => {
// // // // // // // //             const { currentUser, users } = state;
// // // // // // // //             const sender = users[currentUser];
// // // // // // // //             const guardian = users[guardianId];
    
// // // // // // // //             if (!guardian) { Alert.alert("Invalid Contact", "This contact is not a registered user and cannot be assigned as a guardian."); return state; }
// // // // // // // //             if (!sender || guardianId === currentUser) { Alert.alert("Invalid Selection", "You cannot select yourself as a guardian."); return state; }
// // // // // // // //             if (guardian.guardianRequests?.some(req => req.fromId === currentUser)) { Alert.alert("Request Already Sent", `You have already sent a guardian request to ${guardian.name}.`); return state; }

// // // // // // // //             const updatedUsers = { ...users, [currentUser]: { ...sender, guardian: { id: guardianId, status: 'pending' } }, [guardianId]: { ...guardian, guardianRequests: [...(guardian.guardianRequests || []), { fromId: currentUser, fromName: sender.name }] } };
// // // // // // // //             Alert.alert("Request Sent", `Your guardian request has been sent to ${guardian.name}.`, [{ text: "OK", onPress: () => router.back() }]);
// // // // // // // //             return { users: updatedUsers };
// // // // // // // //         });
// // // // // // // //       },
      
// // // // // // // //       stopGuarding: (wardId) => {
// // // // // // // //           set((state) => {
// // // // // // // //               const { currentUser, users } = state;
// // // // // // // //               const ward = users[wardId];
// // // // // // // //               if (!ward || !currentUser || ward.guardian?.id !== currentUser) { Alert.alert("Error", "Unable to stop guarding this user."); return state; }
// // // // // // // //               const updatedWard = { ...ward, guardian: { id: null, status: 'none' } };
// // // // // // // //               return { users: { ...users, [wardId]: updatedWard } };
// // // // // // // //           });
// // // // // // // //       },

// // // // // // // //       respondToGuardianRequest: (requesterId, response) => { set((state) => { const { currentUser, users } = state; const guardian = users[currentUser]; const requester = users[requesterId]; if (!guardian || !requester) return state; const updatedRequester = { ...requester, guardian: { ...requester.guardian, status: response === 'approved' ? 'approved' : 'none', id: response === 'approved' ? currentUser : null } }; const updatedGuardian = { ...guardian, guardianRequests: guardian.guardianRequests.filter(req => req.fromId !== requesterId) }; return { users: { ...users, [requesterId]: updatedRequester, [currentUser]: updatedGuardian } }; }); },
// // // // // // // //       removeGuardian: () => { set((state) => { const { currentUser, users } = state; const user = users[currentUser]; if (!user || !user.guardian || user.guardian.status === 'none') return state; return { users: { ...users, [currentUser]: { ...user, guardian: { id: null, status: 'none' } } } }; }); },
// // // // // // // //       clearPendingNotifications: (userId) => { set((state) => { if (!state.users[userId]) return state; return { users: { ...state.users, [userId]: { ...state.users[userId], pendingNotifications: [] } } } }); },
// // // // // // // //       setHasSeenTutorial: () => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], hasSeenTutorial: true } } } }); },
// // // // // // // //       updateProfilePicture: (url) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], profilePicture: url } } } }); },
// // // // // // // //       setDailyLimit: (limit) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], dailyLimit: limit } } } }); },
      
// // // // // // // //       addCard: (newCard) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const randomBank = TAIWAN_BANKS[Math.floor(Math.random() * TAIWAN_BANKS.length)]; const cardWithBank = { ...newCard, bank: randomBank }; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, cards: [...user.cards, cardWithBank] } } }; }); },
// // // // // // // //       deleteCard: (cardId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedCards = user.cards.filter(card => card.id !== cardId); return { users: { ...users, [currentUser]: { ...user, cards: updatedCards } } }; }); },
// // // // // // // //       addContact: (contact) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; if (user.contacts.some(c => c.id === contact.id)) { Alert.alert("Contact Exists", `${contact.name} is already in your contact list.`); return state; } const newContact = { ...contact, profilePicture: users[contact.id]?.profilePicture || null, isPinned: false }; return { users: { ...users, [currentUser]: { ...user, contacts: [...user.contacts, newContact] } } }; }); },
// // // // // // // //       deleteContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, contacts: user.contacts.filter(c => c.id !== contactId) } } }; }); },
// // // // // // // //       updateContactName: (contactId, newName) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, name: newName } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // // // // // //       updateTransactionCategory: (transactionId, category) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedTransactions = user.transactions.map(tx => tx.id === transactionId ? { ...tx, category } : tx); return { users: { ...users, [currentUser]: { ...user, transactions: updatedTransactions } } }; }); },
// // // // // // // //       togglePinContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, isPinned: !c.isPinned } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
      
// // // // // // // //       getUnreadCount: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; const user = users[currentUser]; const unreadTransactions = (user.transactions || []).filter(tx => tx.read === false).length; const unreadAlerts = (user.alerts || []).filter(alert => alert.read === false).length; return unreadTransactions + unreadAlerts; },
// // // // // // // //       markAllAsRead: () => { const unreadCount = get().getUnreadCount(); if (unreadCount === 0) return; set((state) => { const { users, currentUser } = state; if (!currentUser || !users[currentUser]) return state; const user = users[currentUser]; const readTransactions = (user.transactions || []).map(tx => ({ ...tx, read: true })); const readAlerts = (user.alerts || []).map(alert => ({ ...alert, read: true })); return { users: { ...users, [currentUser]: { ...user, transactions: readTransactions, alerts: readAlerts } } }; }); },
      
// // // // // // // //       getContactById: (contactId) => { const { users, currentUser } = get(); if (!currentUser) return null; const user = users[currentUser]; if (!user) return null; if (contactId === 'system_topup') return { id: 'system_topup', name: 'Top Up from Card', initials: 'TU', profilePicture: null, color: '#D1FAE5' }; if (contactId === 'store_topup') return { id: 'store_topup', name: 'Top Up at Store', initials: 'TU', profilePicture: null, color: '#D1FAE5' }; const personalContact = user.contacts.find(c => c.id === contactId); if (personalContact) { const globalData = users[contactId]; return globalData ? { ...globalData, ...personalContact } : personalContact; } return users[contactId] || null; },
// // // // // // // //       getTransactionById: (transactionId) => { const { users, currentUser } = get(); if (!currentUser) return null; return users[currentUser]?.transactions.find(tx => tx.id === transactionId); },
// // // // // // // //       getTodaySpending: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; return users[currentUser].transactions.filter(tx => tx.type === 'sent' && isToday(new Date(tx.date))).reduce((sum, tx) => sum + tx.amount, 0); },
// // // // // // // //       getAiAnswer: (questionKey) => { const { users, currentUser } = get(); const user = users[currentUser]; if (!user) return "Please log in to use the assistant."; const { transactions } = user; const fallbackName = "an unknown contact"; switch (questionKey) { case 'LARGEST_EXPENSE': { const sentThisMonth = transactions.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date))); if (sentThisMonth.length === 0) return "You have no expenses this month."; const largestTx = sentThisMonth.reduce((max, tx) => tx.amount > max.amount ? tx : max); const contact = get().getContactById(largestTx.contactId); const contactName = contact ? contact.name : fallbackName; return `Your largest expense this month was ${largestTx.amount.toLocaleString()} NTD$ for "${largestTx.note}" paid to ${contactName}.`; } case 'FOOD_TOTAL': { const foodTotal = transactions.filter(tx => tx.category === 'Food & Drink' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0); if (foodTotal === 0) return "You haven't spent any money on food and drinks yet."; return `You have spent a total of ${foodTotal.toLocaleString()} NTD$ on food and drinks.`; } case 'LAST_5_TX': { if (transactions.length === 0) return "You have no transactions yet."; const last5 = transactions.slice(0, 5); const formattedList = last5.map(tx => { const contact = get().getContactById(tx.contactId); const contactName = contact ? contact.name : fallbackName; const type = tx.type === 'sent' ? 'Sent' : 'Received'; const date = format(new Date(tx.date), 'MMM d'); return `\n- ${type} ${tx.amount.toLocaleString()} NTD$ ${tx.type === 'sent' ? 'to' : 'from'} ${contactName} on ${date}.`; }).join(''); return `Here are your last 5 transactions:${formattedList}`; } default: return "I'm sorry, I can't answer that question yet."; } },
// // // // // // // //       getUserOrMerchantById: (id) => {
// // // // // // // //         const { users } = get();
// // // // // // // //         // Cek di data user utama (Mrs. Chen, David)
// // // // // // // //         if (users[id]) {
// // // // // // // //             return users[id];
// // // // // // // //         }
// // // // // // // //         // Cek di direktori (untuk merchant dan user yang belum jadi kontak)
// // // // // // // //         const fromDirectory = userDirectory.find(u => u.id === id);
// // // // // // // //         return fromDirectory || null;
// // // // // // // //       },
// // // // // // // //     }),
// // // // // // // //     {
// // // // // // // //       name: 'user-multi-storage',
// // // // // // // //       storage: createJSONStorage(() => AsyncStorage),
// // // // // // // //       onRehydrateStorage: () => (state) => {
// // // // // // // //         if (state) {
// // // // // // // //             state.setInitialized();
// // // // // // // //         }
// // // // // // // //       },
// // // // // // // //     }
// // // // // // // //   )
// // // // // // // // );

// // // // // // // import { create } from 'zustand';
// // // // // // // import { persist, createJSONStorage } from 'zustand/middleware';
// // // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // // import initialData from '../data/multiUserData.json';
// // // // // // // import userDirectory from '../data/userDirectory.json';
// // // // // // // import { isToday, isThisMonth, format } from 'date-fns';
// // // // // // // import { scheduleLocalNotification } from '../services/notificationService';
// // // // // // // import { Alert } from 'react-native';
// // // // // // // import { router } from 'expo-router';

// // // // // // // const TAIWAN_BANKS = ['CTBC Bank', 'E.Sun Bank', 'Cathay United Bank', 'Fubon Bank', 'Bank of Taiwan', 'Mega Bank', 'First Bank', 'Chang Hwa Bank', 'Hua Nan Bank', 'Land Bank of Taiwan'];

// // // // // // // for (const key in initialData) {
// // // // // // //   const user = initialData[key];
// // // // // // //   user.pendingNotifications = user.pendingNotifications || [];
// // // // // // //   user.guardianRequests = user.guardianRequests || [];
// // // // // // //   user.alerts = user.alerts || [];
// // // // // // //   user.cards = user.cards || [];
// // // // // // //   user.contacts = user.contacts || [];
// // // // // // //   user.transactions = user.transactions || [];
// // // // // // //   if (user.guardian === undefined) {
// // // // // // //     user.guardian = { id: null, status: 'none' };
// // // // // // //   }
// // // // // // // }

// // // // // // // export const useUserStore = create(
// // // // // // //  persist(
// // // // // // //   (set, get) => ({
// // // // // // //    currentUser: null,
// // // // // // //    users: initialData,
// // // // // // //    isInitialized: false,
// // // // // // //    setInitialized: () => set({ isInitialized: true }),
// // // // // // //    login: (userId) => { if (get().users[userId]) { set({ currentUser: userId }); return true; } return false; },
// // // // // // //    logout: () => set({ currentUser: null }),
// // // // // // //    _resetState: () => { set({ users: initialData, currentUser: null }); console.log("APP STATE HAS BEEN FORCE RESET!"); },

// // // // // // //    addTransaction: (transaction) => {
// // // // // // //     set((state) => {
// // // // // // //      const { users, currentUser } = state;
// // // // // // //      if (!currentUser) return state;
  
// // // // // // //      const txWithRead = { ...transaction, id: transaction.id || `txn_${Date.now()}`, date: new Date().toISOString(), read: false };
  
// // // // // // //      let updatedUsers = { ...users };
// // // // // // //      const sender = users[currentUser];
  
// // // // // // //      if (txWithRead.type === 'top-up' || (txWithRead.type === 'received' && (txWithRead.contactId === 'system_topup' || txWithRead.contactId === 'store_topup'))) {
// // // // // // //       const updatedUser = { ...sender, balance: sender.balance + txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
// // // // // // //       scheduleLocalNotification({ title: "💰 Top Up Successful!", body: `You added ${txWithRead.amount.toLocaleString()} NTD$ to your balance.` });
// // // // // // //       return { users: { ...users, [currentUser]: updatedUser } };
// // // // // // //      }
  
// // // // // // //      const contactInfo = get().getUserOrMerchantById(txWithRead.contactId);
// // // // // // //      if (!contactInfo) { console.error("Contact info not found for ID:", txWithRead.contactId); return state; }
  
// // // // // // //      updatedUsers[currentUser] = { ...sender, balance: sender.balance - txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
  
// // // // // // //      const receiverIsInternalUser = !!users[txWithRead.contactId];
// // // // // // //      if (receiverIsInternalUser) {
// // // // // // //       const receiver = users[txWithRead.contactId];
// // // // // // //       const receiverNotification = { title: "✅ Money Received!", body: `You received ${txWithRead.amount.toLocaleString()} NTD$ from ${sender.name}.` };
// // // // // // //       const receiverTx = { id: `txn_${Date.now()}_received`, type: 'received', contactId: currentUser, amount: txWithRead.amount, date: txWithRead.date, note: txWithRead.note, category: 'Transfer In', read: false };
// // // // // // //       updatedUsers[txWithRead.contactId] = { ...receiver, balance: receiver.balance + txWithRead.amount, transactions: [receiverTx, ...receiver.transactions], pendingNotifications: [...(receiver.pendingNotifications || []), receiverNotification] };
// // // // // // //      }
  
// // // // // // //      if (sender.guardian && sender.guardian.status === 'approved' && sender.guardian.id) {
// // // // // // //       const guardian = users[sender.guardian.id];
// // // // // // //       const limitTrigger = sender.dailyLimit * 0.5;
// // // // // // //       if (guardian && txWithRead.amount >= limitTrigger) {
// // // // // // //        const alertMessage = `ALERT: A large transaction of ${txWithRead.amount.toLocaleString()} NTD$ was made from ${sender.name}'s account.`;
// // // // // // //        const newAlert = { id: `alert_${Date.now()}`, message: alertMessage, date: new Date().toISOString(), read: false };
// // // // // // //        const guardianUser = updatedUsers[sender.guardian.id] || users[sender.guardian.id];
// // // // // // //        updatedUsers[sender.guardian.id] = { ...guardianUser, alerts: [...(guardianUser.alerts || []), newAlert] };
// // // // // // //       }
// // // // // // //      }
  
// // // // // // //      scheduleLocalNotification({ title: "💸 Money Sent!", body: `You sent ${txWithRead.amount.toLocaleString()} NTD$ to ${contactInfo.name}.` });
// // // // // // //      return { users: updatedUsers };
// // // // // // //     });
// // // // // // //    },
  
// // // // // // //    requestGuardian: (guardianId) => { set((state) => { const { currentUser, users } = state; const sender = users[currentUser]; const guardian = users[guardianId]; if (!guardian) { Alert.alert("Invalid Contact", "This contact is not a registered user and cannot be assigned as a guardian."); return state; } if (!sender || guardianId === currentUser) { Alert.alert("Invalid Selection", "You cannot select yourself as a guardian."); return state; } if (guardian.guardianRequests?.some(req => req.fromId === currentUser)) { Alert.alert("Request Already Sent", `You have already sent a guardian request to ${guardian.name}.`); return state; } const updatedUsers = { ...users, [currentUser]: { ...sender, guardian: { id: guardianId, status: 'pending' } }, [guardianId]: { ...guardian, guardianRequests: [...(guardian.guardianRequests || []), { fromId: currentUser, fromName: sender.name }] } }; Alert.alert("Request Sent", `Your guardian request has been sent to ${guardian.name}.`, [{ text: "OK", onPress: () => router.back() }]); return { users: updatedUsers }; }); },
// // // // // // //    stopGuarding: (wardId) => { set((state) => { const { currentUser, users } = state; const ward = users[wardId]; if (!ward || !currentUser || ward.guardian?.id !== currentUser) { Alert.alert("Error", "Unable to stop guarding this user."); return state; } const updatedWard = { ...ward, guardian: { id: null, status: 'none' } }; return { users: { ...users, [wardId]: updatedWard } }; }); },
// // // // // // //    respondToGuardianRequest: (requesterId, response) => { set((state) => { const { currentUser, users } = state; const guardian = users[currentUser]; const requester = users[requesterId]; if (!guardian || !requester) return state; const updatedRequester = { ...requester, guardian: { ...requester.guardian, status: response === 'approved' ? 'approved' : 'none', id: response === 'approved' ? currentUser : null } }; const updatedGuardian = { ...guardian, guardianRequests: guardian.guardianRequests.filter(req => req.fromId !== requesterId) }; return { users: { ...users, [requesterId]: updatedRequester, [currentUser]: updatedGuardian } }; }); },
// // // // // // //    removeGuardian: () => { set((state) => { const { currentUser, users } = state; const user = users[currentUser]; if (!user || !user.guardian || user.guardian.status === 'none') return state; return { users: { ...users, [currentUser]: { ...user, guardian: { id: null, status: 'none' } } } }; }); },
// // // // // // //    clearPendingNotifications: (userId) => { set((state) => { if (!state.users[userId]) return state; return { users: { ...state.users, [userId]: { ...state.users[userId], pendingNotifications: [] } } } }); },
// // // // // // //    setHasSeenTutorial: () => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], hasSeenTutorial: true } } } }); },
// // // // // // //    updateProfilePicture: (url) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], profilePicture: url } } } }); },
// // // // // // //    setDailyLimit: (limit) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], dailyLimit: limit } } } }); },
// // // // // // //    addCard: (newCard) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const randomBank = TAIWAN_BANKS[Math.floor(Math.random() * TAIWAN_BANKS.length)]; const cardWithBank = { ...newCard, bank: randomBank }; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, cards: [...user.cards, cardWithBank] } } }; }); },
// // // // // // //    deleteCard: (cardId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedCards = user.cards.filter(card => card.id !== cardId); return { users: { ...users, [currentUser]: { ...user, cards: updatedCards } } }; }); },
// // // // // // //    addContact: (contact) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; if (user.contacts.some(c => c.id === contact.id)) { Alert.alert("Contact Exists", `${contact.name} is already in your contact list.`); return state; } const newContact = { ...contact, profilePicture: users[contact.id]?.profilePicture || null, isPinned: false }; return { users: { ...users, [currentUser]: { ...user, contacts: [...user.contacts, newContact] } } }; }); },
// // // // // // //    deleteContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, contacts: user.contacts.filter(c => c.id !== contactId) } } }; }); },
// // // // // // //    updateContactName: (contactId, newName) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, name: newName } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // // // // //    updateTransactionCategory: (transactionId, category) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedTransactions = user.transactions.map(tx => tx.id === transactionId ? { ...tx, category } : tx); return { users: { ...users, [currentUser]: { ...user, transactions: updatedTransactions } } }; }); },
// // // // // // //    togglePinContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, isPinned: !c.isPinned } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // // // // //    getUnreadCount: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; const unreadTransactions = (users[currentUser].transactions || []).filter(tx => tx.read === false).length; const unreadAlerts = (users[currentUser].alerts || []).filter(alert => alert.read === false).length; return unreadTransactions + unreadAlerts; },
// // // // // // //    markAllAsRead: () => { const unreadCount = get().getUnreadCount(); if (unreadCount === 0) return; set((state) => { const { users, currentUser } = state; if (!currentUser || !users[currentUser]) return state; const user = users[currentUser]; const readTransactions = (user.transactions || []).map(tx => ({ ...tx, read: true })); const readAlerts = (user.alerts || []).map(alert => ({ ...alert, read: true })); return { users: { ...users, [currentUser]: { ...user, transactions: readTransactions, alerts: readAlerts } } }; }); },
  
// // // // // // //    getUserOrMerchantById: (id) => {
// // // // // // //     const { users } = get();
// // // // // // //     if (users[id]) {
// // // // // // //       return users[id];
// // // // // // //     }
// // // // // // //     const fromDirectory = userDirectory.find(u => u.id === id);
// // // // // // //     return fromDirectory || null;
// // // // // // //    },

// // // // // // //    getContactById: (contactId) => { const { users, currentUser } = get(); if (!currentUser) return null; const user = users[currentUser]; if (!user) return null; if (contactId === 'system_topup') return { id: 'system_topup', name: 'Top Up from Card', initials: 'TU', profilePicture: null, color: '#D1FAE5' }; if (contactId === 'store_topup') return { id: 'store_topup', name: 'Top Up at Store', initials: 'TU', profilePicture: null, color: '#D1FAE5' }; const personalContact = user.contacts.find(c => c.id === contactId); if (personalContact) { const globalData = get().getUserOrMerchantById(contactId); return globalData ? { ...globalData, ...personalContact } : personalContact; } return get().getUserOrMerchantById(contactId) || null; },
// // // // // // //    getTransactionById: (transactionId) => { const { users, currentUser } = get(); if (!currentUser) return null; return users[currentUser]?.transactions.find(tx => tx.id === transactionId); },
// // // // // // //    getTodaySpending: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; return users[currentUser].transactions.filter(tx => tx.type === 'sent' && isToday(new Date(tx.date))).reduce((sum, tx) => sum + tx.amount, 0); },
// // // // // // //    getAiAnswer: (questionKey) => { const { users, currentUser } = get(); const user = users[currentUser]; if (!user) return "Please log in to use the assistant."; const { transactions } = user; const fallbackName = "an unknown contact"; switch (questionKey) { case 'LARGEST_EXPENSE': { const sentThisMonth = transactions.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date))); if (sentThisMonth.length === 0) return "You have no expenses this month."; const largestTx = sentThisMonth.reduce((max, tx) => tx.amount > max.amount ? tx : max); const contact = get().getContactById(largestTx.contactId); const contactName = contact ? contact.name : fallbackName; return `Your largest expense this month was ${largestTx.amount.toLocaleString()} NTD$ for "${largestTx.note}" paid to ${contactName}.`; } case 'FOOD_TOTAL': { const foodTotal = transactions.filter(tx => tx.category === 'Food & Drink' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0); if (foodTotal === 0) return "You haven't spent any money on food and drinks yet."; return `You have spent a total of ${foodTotal.toLocaleString()} NTD$ on food and drinks.`; } case 'LAST_5_TX': { if (transactions.length === 0) return "You have no transactions yet."; const last5 = transactions.slice(0, 5); const formattedList = last5.map(tx => { const contact = get().getContactById(tx.contactId); const contactName = contact ? contact.name : fallbackName; const type = tx.type === 'sent' ? 'Sent' : 'Received'; const date = format(new Date(tx.date), 'MMM d'); return `\n- ${type} ${tx.amount.toLocaleString()} NTD$ ${tx.type === 'sent' ? 'to' : 'from'} ${contactName} on ${date}.`; }).join(''); return `Here are your last 5 transactions:${formattedList}`; } default: return "I'm sorry, I can't answer that question yet."; } },
// // // // // // //   }),
// // // // // // //   {
// // // // // // //    name: 'user-multi-storage',
// // // // // // //    storage: createJSONStorage(() => AsyncStorage),
// // // // // // //    onRehydrateStorage: () => (state) => {
// // // // // // //     if (state) {
// // // // // // //       state.setInitialized();
// // // // // // //     }
// // // // // // //    },
// // // // // // //   }
// // // // // // //  )
// // // // // // // );

// // // // // // import { create } from 'zustand';
// // // // // // import { persist, createJSONStorage } from 'zustand/middleware';
// // // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // // import initialData from '../data/multiUserData.json';
// // // // // // import userDirectory from '../data/userDirectory.json';
// // // // // // import { isToday, isThisMonth, format } from 'date-fns';
// // // // // // import { scheduleLocalNotification } from '../services/notificationService';
// // // // // // import { Alert } from 'react-native';
// // // // // // import { router } from 'expo-router';

// // // // // // const TAIWAN_BANKS = ['CTBC Bank', 'E.Sun Bank', 'Cathay United Bank', 'Fubon Bank', 'Bank of Taiwan', 'Mega Bank', 'First Bank', 'Chang Hwa Bank', 'Hua Nan Bank', 'Land Bank of Taiwan'];

// // // // // // for (const key in initialData) {
// // // // // //  const user = initialData[key];
// // // // // //  user.pendingNotifications = user.pendingNotifications || [];
// // // // // //  user.guardianRequests = user.guardianRequests || [];
// // // // // //  user.alerts = user.alerts || [];
// // // // // //  user.cards = user.cards || [];
// // // // // //  user.contacts = user.contacts || [];
// // // // // //  user.transactions = user.transactions || [];
// // // // // //  if (user.guardian === undefined) {
// // // // // //   user.guardian = { id: null, status: 'none' };
// // // // // //  }
// // // // // // }

// // // // // // export const useUserStore = create(
// // // // // // persist(
// // // // // //  (set, get) => ({
// // // // // //  currentUser: null,
// // // // // //  users: initialData,
// // // // // //  isInitialized: false,
// // // // // //  setInitialized: () => set({ isInitialized: true }),
// // // // // //  login: (userId) => { if (get().users[userId]) { set({ currentUser: userId }); return true; } return false; },
// // // // // //  logout: () => set({ currentUser: null }),
// // // // // //  _resetState: () => { set({ users: initialData, currentUser: null }); console.log("APP STATE HAS BEEN FORCE RESET!"); },

// // // // // //  addTransaction: (transaction) => {
// // // // // //   set((state) => {
// // // // // //   const { users, currentUser } = state;
// // // // // //   if (!currentUser) return state;

// // // // // //   const txWithRead = { ...transaction, id: transaction.id || `txn_${Date.now()}`, date: new Date().toISOString(), read: false };

// // // // // //   let updatedUsers = { ...users };
// // // // // //   const sender = users[currentUser];

// // // // // //   if (txWithRead.type === 'top-up' || (txWithRead.type === 'received' && (txWithRead.contactId === 'system_topup' || txWithRead.contactId === 'store_topup'))) {
// // // // // //    const updatedUser = { ...sender, balance: sender.balance + txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
// // // // // //    scheduleLocalNotification({ title: "💰 Top Up Successful!", body: `You added ${txWithRead.amount.toLocaleString()} NTD$ to your balance.` });
// // // // // //    return { users: { ...users, [currentUser]: updatedUser } };
// // // // // //   }

// // // // // //   const contactInfo = get().getContactById(txWithRead.contactId);
// // // // // //   if (!contactInfo) { console.error("Contact info not found for ID:", txWithRead.contactId); return state; }

// // // // // //   updatedUsers[currentUser] = { ...sender, balance: sender.balance - txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };

// // // // // //   const receiverIsInternalUser = !!users[txWithRead.contactId];
// // // // // //   if (receiverIsInternalUser) {
// // // // // //    const receiver = users[txWithRead.contactId];
// // // // // //    const receiverNotification = { title: "✅ Money Received!", body: `You received ${txWithRead.amount.toLocaleString()} NTD$ from ${sender.name}.` };
// // // // // //    const receiverTx = { id: `txn_${Date.now()}_received`, type: 'received', contactId: currentUser, amount: txWithRead.amount, date: txWithRead.date, note: txWithRead.note, category: 'Transfer In', read: false };
// // // // // //    updatedUsers[txWithRead.contactId] = { ...receiver, balance: receiver.balance + txWithRead.amount, transactions: [receiverTx, ...receiver.transactions], pendingNotifications: [...(receiver.pendingNotifications || []), receiverNotification] };
// // // // // //   }

// // // // // //   if (sender.guardian && sender.guardian.status === 'approved' && sender.guardian.id) {
// // // // // //    const guardian = users[sender.guardian.id];
// // // // // //    const limitTrigger = sender.dailyLimit * 0.5;
// // // // // //    if (guardian && txWithRead.amount >= limitTrigger) {
// // // // // //    const alertMessage = `ALERT: A large transaction of ${txWithRead.amount.toLocaleString()} NTD$ was made from ${sender.name}'s account.`;
// // // // // //    const newAlert = { id: `alert_${Date.now()}`, message: alertMessage, date: new Date().toISOString(), read: false };
// // // // // //    const guardianUser = updatedUsers[sender.guardian.id] || users[sender.guardian.id];
// // // // // //    updatedUsers[sender.guardian.id] = { ...guardianUser, alerts: [...(guardianUser.alerts || []), newAlert] };
// // // // // //    }
// // // // // //   }

// // // // // //   scheduleLocalNotification({ title: "💸 Money Sent!", body: `You sent ${txWithRead.amount.toLocaleString()} NTD$ to ${contactInfo.name}.` });
// // // // // //   return { users: updatedUsers };
// // // // // //   });
// // // // // //  },

// // // // // //  requestGuardian: (guardianId) => { set((state) => { const { currentUser, users } = state; const sender = users[currentUser]; const guardian = users[guardianId]; if (!guardian) { Alert.alert("Invalid Contact", "This contact is not a registered user and cannot be assigned as a guardian."); return state; } if (!sender || guardianId === currentUser) { Alert.alert("Invalid Selection", "You cannot select yourself as a guardian."); return state; } if (guardian.guardianRequests?.some(req => req.fromId === currentUser)) { Alert.alert("Request Already Sent", `You have already sent a guardian request to ${guardian.name}.`); return state; } const updatedUsers = { ...users, [currentUser]: { ...sender, guardian: { id: guardianId, status: 'pending' } }, [guardianId]: { ...guardian, guardianRequests: [...(guardian.guardianRequests || []), { fromId: currentUser, fromName: sender.name }] } }; Alert.alert("Request Sent", `Your guardian request has been sent to ${guardian.name}.`, [{ text: "OK", onPress: () => router.back() }]); return { users: updatedUsers }; }); },
// // // // // //  stopGuarding: (wardId) => { set((state) => { const { currentUser, users } = state; const ward = users[wardId]; if (!ward || !currentUser || ward.guardian?.id !== currentUser) { Alert.alert("Error", "Unable to stop guarding this user."); return state; } const updatedWard = { ...ward, guardian: { id: null, status: 'none' } }; return { users: { ...users, [wardId]: updatedWard } }; }); },
// // // // // //  respondToGuardianRequest: (requesterId, response) => { set((state) => { const { currentUser, users } = state; const guardian = users[currentUser]; const requester = users[requesterId]; if (!guardian || !requester) return state; const updatedRequester = { ...requester, guardian: { ...requester.guardian, status: response === 'approved' ? 'approved' : 'none', id: response === 'approved' ? currentUser : null } }; const updatedGuardian = { ...guardian, guardianRequests: guardian.guardianRequests.filter(req => req.fromId !== requesterId) }; return { users: { ...users, [requesterId]: updatedRequester, [currentUser]: updatedGuardian } }; }); },
// // // // // //  removeGuardian: () => { set((state) => { const { currentUser, users } = state; const user = users[currentUser]; if (!user || !user.guardian || user.guardian.status === 'none') return state; return { users: { ...users, [currentUser]: { ...user, guardian: { id: null, status: 'none' } } } }; }); },
// // // // // //  clearPendingNotifications: (userId) => { set((state) => { if (!state.users[userId]) return state; return { users: { ...state.users, [userId]: { ...state.users[userId], pendingNotifications: [] } } } }); },
// // // // // //  setHasSeenTutorial: () => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], hasSeenTutorial: true } } } }); },
// // // // // //  updateProfilePicture: (url) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], profilePicture: url } } } }); },
// // // // // //  setDailyLimit: (limit) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], dailyLimit: limit } } } }); },
// // // // // //  addCard: (newCard) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const randomBank = TAIWAN_BANKS[Math.floor(Math.random() * TAIWAN_BANKS.length)]; const cardWithBank = { ...newCard, bank: randomBank }; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, cards: [...user.cards, cardWithBank] } } }; }); },
// // // // // //  deleteCard: (cardId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedCards = user.cards.filter(card => card.id !== cardId); return { users: { ...users, [currentUser]: { ...user, cards: updatedCards } } }; }); },
// // // // // //  addContact: (contact) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; if (user.contacts.some(c => c.id === contact.id)) { Alert.alert("Contact Exists", `${contact.name} is already in your contact list.`); return state; } const newContact = { ...contact, profilePicture: users[contact.id]?.profilePicture || null, isPinned: false }; return { users: { ...users, [currentUser]: { ...user, contacts: [...user.contacts, newContact] } } }; }); },
// // // // // //  deleteContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, contacts: user.contacts.filter(c => c.id !== contactId) } } }; }); },
// // // // // //  updateContactName: (contactId, newName) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, name: newName } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // // // //  updateTransactionCategory: (transactionId, category) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedTransactions = user.transactions.map(tx => tx.id === transactionId ? { ...tx, category } : tx); return { users: { ...users, [currentUser]: { ...user, transactions: updatedTransactions } } }; }); },
// // // // // //  togglePinContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, isPinned: !c.isPinned } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // // // //  getUnreadCount: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; const unreadTransactions = (users[currentUser].transactions || []).filter(tx => tx.read === false).length; const unreadAlerts = (users[currentUser].alerts || []).filter(alert => alert.read === false).length; return unreadTransactions + unreadAlerts; },
// // // // // //  markAllAsRead: () => { const unreadCount = get().getUnreadCount(); if (unreadCount === 0) return; set((state) => { const { users, currentUser } = state; if (!currentUser || !users[currentUser]) return state; const user = users[currentUser]; const readTransactions = (user.transactions || []).map(tx => ({ ...tx, read: true })); const readAlerts = (user.alerts || []).map(alert => ({ ...alert, read: true })); return { users: { ...users, [currentUser]: { ...user, transactions: readTransactions, alerts: readAlerts } } }; }); },

// // // // // //  getUserOrMerchantById: (id) => {
// // // // // //   const { users } = get();
// // // // // //   if (users[id]) {
// // // // // //    return users[id];
// // // // // //   }
// // // // // //   const fromDirectory = userDirectory.find(u => u.id === id);
// // // // // //   return fromDirectory || null;
// // // // // //  },

// // // // // //  // ====================================================================
// // // // // //  // ========= PERBAIKAN LOGIKA UTAMA ADA DI FUNGSI DI BAWAH INI ========
// // // // // //  // ====================================================================
// // // // // //  getContactById: (contactId) => {
// // // // // //   const { users, currentUser } = get();
// // // // // //   if (!currentUser || !users[currentUser]) return null;
// // // // // //   const user = users[currentUser];

// // // // // //   if (contactId === 'system_topup') return { id: 'system_topup', name: 'Top Up from Card', initials: 'TU', profilePicture: null, color: '#D1FAE5' };
// // // // // //   if (contactId === 'store_topup') return { id: 'store_topup', name: 'Top Up at Store', initials: 'TU', profilePicture: null, color: '#D1FAE5' };

// // // // // //   const personalContact = user.contacts.find(c => c.id === contactId);
// // // // // //   const globalData = get().getUserOrMerchantById(contactId);

// // // // // //   // Jika kontak ada di daftar personal dan juga ada datanya di global
// // // // // //   if (personalContact && globalData) {
// // // // // //    // Gabungkan keduanya, tapi secara eksplisit pertahankan data yang benar
// // // // // //    return {
// // // // // //     ...globalData, // Ambil semua data global sebagai dasar
// // // // // //     ...personalContact, // Timpa dengan data personal (seperti isPinned)
// // // // // //     name: personalContact.name, // Pastikan nama panggilan (nickname) yang dipakai
// // // // // //     profilePicture: globalData.profilePicture // Pastikan foto profil dari data global yang dipakai
// // // // // //    };
// // // // // //   }
  
// // // // // //   // Jika salah satu tidak ada, kembalikan yang ada
// // // // // //   return personalContact || globalData || null;
// // // // // //  },

// // // // // //  getTransactionById: (transactionId) => { const { users, currentUser } = get(); if (!currentUser) return null; return users[currentUser]?.transactions.find(tx => tx.id === transactionId); },
// // // // // //  getTodaySpending: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; return users[currentUser].transactions.filter(tx => tx.type === 'sent' && isToday(new Date(tx.date))).reduce((sum, tx) => sum + tx.amount, 0); },
// // // // // //  getAiAnswer: (questionKey) => { const { users, currentUser } = get(); const user = users[currentUser]; if (!user) return "Please log in to use the assistant."; const { transactions } = user; const fallbackName = "an unknown contact"; switch (questionKey) { case 'LARGEST_EXPENSE': { const sentThisMonth = transactions.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date))); if (sentThisMonth.length === 0) return "You have no expenses this month."; const largestTx = sentThisMonth.reduce((max, tx) => tx.amount > max.amount ? tx : max); const contact = get().getContactById(largestTx.contactId); const contactName = contact ? contact.name : fallbackName; return `Your largest expense this month was ${largestTx.amount.toLocaleString()} NTD$ for "${largestTx.note}" paid to ${contactName}.`; } case 'FOOD_TOTAL': { const foodTotal = transactions.filter(tx => tx.category === 'Food & Drink' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0); if (foodTotal === 0) return "You haven't spent any money on food and drinks yet."; return `You have spent a total of ${foodTotal.toLocaleString()} NTD$ on food and drinks.`; } case 'LAST_5_TX': { if (transactions.length === 0) return "You have no transactions yet."; const last5 = transactions.slice(0, 5); const formattedList = last5.map(tx => { const contact = get().getContactById(tx.contactId); const contactName = contact ? contact.name : fallbackName; const type = tx.type === 'sent' ? 'Sent' : 'Received'; const date = format(new Date(tx.date), 'MMM d'); return `\n- ${type} ${tx.amount.toLocaleString()} NTD$ ${tx.type === 'sent' ? 'to' : 'from'} ${contactName} on ${date}.`; }).join(''); return `Here are your last 5 transactions:${formattedList}`; } default: return "I'm sorry, I can't answer that question yet."; } },
// // // // // //  }),
// // // // // //  {
// // // // // //  name: 'user-multi-storage',
// // // // // //  storage: createJSONStorage(() => AsyncStorage),
// // // // // //  onRehydrateStorage: () => (state) => {
// // // // // //   if (state) {
// // // // // //    state.setInitialized();
// // // // // //   }
// // // // // //  },
// // // // // //  }
// // // // // // )
// // // // // // );

// // // // // import { create } from 'zustand';
// // // // // import { persist, createJSONStorage } from 'zustand/middleware';
// // // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // // import initialData from '../data/multiUserData.json';
// // // // // import userDirectory from '../data/userDirectory.json';
// // // // // import { isToday, isThisMonth, format } from 'date-fns';
// // // // // import { scheduleLocalNotification } from '../services/notificationService';
// // // // // import { Alert } from 'react-native';
// // // // // import { router } from 'expo-router';

// // // // // const TAIWAN_BANKS = ['CTBC Bank', 'E.Sun Bank', 'Cathay United Bank', 'Fubon Bank', 'Bank of Taiwan', 'Mega Bank', 'First Bank', 'Chang Hwa Bank', 'Hua Nan Bank', 'Land Bank of Taiwan'];

// // // // // for (const key in initialData) {
// // // // //  const user = initialData[key];
// // // // //  user.pendingNotifications = user.pendingNotifications || [];
// // // // //  user.guardianRequests = user.guardianRequests || [];
// // // // //  user.alerts = user.alerts || [];
// // // // //  user.cards = user.cards || [];
// // // // //  user.contacts = user.contacts || [];
// // // // //  user.transactions = user.transactions || [];
// // // // //  if (user.guardian === undefined) {
// // // // //   user.guardian = { id: null, status: 'none' };
// // // // //  }
// // // // // }

// // // // // export const useUserStore = create(
// // // // // persist(
// // // // //  (set, get) => ({
// // // // //  currentUser: null,
// // // // //  users: initialData,
// // // // //  isInitialized: false,
// // // // //  setInitialized: () => set({ isInitialized: true }),
// // // // //  login: (userId) => { if (get().users[userId]) { set({ currentUser: userId }); return true; } return false; },
// // // // //  logout: () => set({ currentUser: null }),
// // // // //  _resetState: () => { set({ users: initialData, currentUser: null }); console.log("APP STATE HAS BEEN FORCE RESET!"); },

// // // // //  addTransaction: (transaction) => {
// // // // //   set((state) => {
// // // // //   const { users, currentUser } = state;
// // // // //   if (!currentUser) return state;

// // // // //   const txWithRead = { ...transaction, id: transaction.id || `txn_${Date.now()}`, date: new Date().toISOString(), read: false };

// // // // //   let updatedUsers = { ...users };
// // // // //   const sender = users[currentUser];

// // // // //   if (txWithRead.type === 'top-up' || (txWithRead.type === 'received' && (txWithRead.contactId === 'system_topup' || txWithRead.contactId === 'store_topup'))) {
// // // // //    const updatedUser = { ...sender, balance: sender.balance + txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
// // // // //    scheduleLocalNotification({ title: "💰 Top Up Successful!", body: `You added ${txWithRead.amount.toLocaleString()} NTD$ to your balance.` });
// // // // //    return { users: { ...users, [currentUser]: updatedUser } };
// // // // //   }

// // // // //   const contactInfo = get().getContactById(txWithRead.contactId);
// // // // //   if (!contactInfo) { console.error("Contact info not found for ID:", txWithRead.contactId); return state; }

// // // // //   updatedUsers[currentUser] = { ...sender, balance: sender.balance - txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };

// // // // //   const receiverIsInternalUser = !!users[txWithRead.contactId];
// // // // //   if (receiverIsInternalUser) {
// // // // //    const receiver = users[txWithRead.contactId];
// // // // //    const receiverNotification = { title: "✅ Money Received!", body: `You received ${txWithRead.amount.toLocaleString()} NTD$ from ${sender.name}.` };
// // // // //    const receiverTx = { id: `txn_${Date.now()}_received`, type: 'received', contactId: currentUser, amount: txWithRead.amount, date: txWithRead.date, note: txWithRead.note, category: 'Transfer In', read: false };
// // // // //    updatedUsers[txWithRead.contactId] = { ...receiver, balance: receiver.balance + txWithRead.amount, transactions: [receiverTx, ...receiver.transactions], pendingNotifications: [...(receiver.pendingNotifications || []), receiverNotification] };
// // // // //   }

// // // // //   if (sender.guardian && sender.guardian.status === 'approved' && sender.guardian.id) {
// // // // //    const guardian = users[sender.guardian.id];
// // // // //    const limitTrigger = sender.dailyLimit * 0.5;
// // // // //    if (guardian && txWithRead.amount >= limitTrigger) {
// // // // //    const alertMessage = `ALERT: A large transaction of ${txWithRead.amount.toLocaleString()} NTD$ was made from ${sender.name}'s account.`;
// // // // //    const newAlert = { id: `alert_${Date.now()}`, message: alertMessage, date: new Date().toISOString(), read: false };
// // // // //    const guardianUser = updatedUsers[sender.guardian.id] || users[sender.guardian.id];
// // // // //    updatedUsers[sender.guardian.id] = { ...guardianUser, alerts: [...(guardianUser.alerts || []), newAlert] };
// // // // //    }
// // // // //   }

// // // // //   scheduleLocalNotification({ title: "💸 Money Sent!", body: `You sent ${txWithRead.amount.toLocaleString()} NTD$ to ${contactInfo.name}.` });
// // // // //   return { users: updatedUsers };
// // // // //   });
// // // // //  },

// // // // //  requestGuardian: (guardianId) => { set((state) => { const { currentUser, users } = state; const sender = users[currentUser]; const guardian = users[guardianId]; if (!guardian) { Alert.alert("Invalid Contact", "This contact is not a registered user and cannot be assigned as a guardian."); return state; } if (!sender || guardianId === currentUser) { Alert.alert("Invalid Selection", "You cannot select yourself as a guardian."); return state; } if (guardian.guardianRequests?.some(req => req.fromId === currentUser)) { Alert.alert("Request Already Sent", `You have already sent a guardian request to ${guardian.name}.`); return state; } const updatedUsers = { ...users, [currentUser]: { ...sender, guardian: { id: guardianId, status: 'pending' } }, [guardianId]: { ...guardian, guardianRequests: [...(guardian.guardianRequests || []), { fromId: currentUser, fromName: sender.name }] } }; Alert.alert("Request Sent", `Your guardian request has been sent to ${guardian.name}.`, [{ text: "OK", onPress: () => router.back() }]); return { users: updatedUsers }; }); },
// // // // //  stopGuarding: (wardId) => { set((state) => { const { currentUser, users } = state; const ward = users[wardId]; if (!ward || !currentUser || ward.guardian?.id !== currentUser) { Alert.alert("Error", "Unable to stop guarding this user."); return state; } const updatedWard = { ...ward, guardian: { id: null, status: 'none' } }; return { users: { ...users, [wardId]: updatedWard } }; }); },
// // // // //  respondToGuardianRequest: (requesterId, response) => { set((state) => { const { currentUser, users } = state; const guardian = users[currentUser]; const requester = users[requesterId]; if (!guardian || !requester) return state; const updatedRequester = { ...requester, guardian: { ...requester.guardian, status: response === 'approved' ? 'approved' : 'none', id: response === 'approved' ? currentUser : null } }; const updatedGuardian = { ...guardian, guardianRequests: guardian.guardianRequests.filter(req => req.fromId !== requesterId) }; return { users: { ...users, [requesterId]: updatedRequester, [currentUser]: updatedGuardian } }; }); },
// // // // //  removeGuardian: () => { set((state) => { const { currentUser, users } = state; const user = users[currentUser]; if (!user || !user.guardian || user.guardian.status === 'none') return state; return { users: { ...users, [currentUser]: { ...user, guardian: { id: null, status: 'none' } } } }; }); },
// // // // //  clearPendingNotifications: (userId) => { set((state) => { if (!state.users[userId]) return state; return { users: { ...state.users, [userId]: { ...state.users[userId], pendingNotifications: [] } } } }); },
// // // // //  setHasSeenTutorial: () => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], hasSeenTutorial: true } } } }); },
// // // // //  updateProfilePicture: (url) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], profilePicture: url } } } }); },
// // // // //  setDailyLimit: (limit) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], dailyLimit: limit } } } }); },
// // // // //  addCard: (newCard) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const randomBank = TAIWAN_BANKS[Math.floor(Math.random() * TAIWAN_BANKS.length)]; const cardWithBank = { ...newCard, bank: randomBank }; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, cards: [...user.cards, cardWithBank] } } }; }); },
// // // // //  deleteCard: (cardId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedCards = user.cards.filter(card => card.id !== cardId); return { users: { ...users, [currentUser]: { ...user, cards: updatedCards } } }; }); },
// // // // //  addContact: (contact) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; if (user.contacts.some(c => c.id === contact.id)) { Alert.alert("Contact Exists", `${contact.name} is already in your contact list.`); return state; } const newContact = { ...contact, profilePicture: users[contact.id]?.profilePicture || null, isPinned: false }; return { users: { ...users, [currentUser]: { ...user, contacts: [...user.contacts, newContact] } } }; }); },
// // // // //  deleteContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, contacts: user.contacts.filter(c => c.id !== contactId) } } }; }); },
// // // // //  updateContactName: (contactId, newName) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, name: newName } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // // //  updateTransactionCategory: (transactionId, category) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedTransactions = user.transactions.map(tx => tx.id === transactionId ? { ...tx, category } : tx); return { users: { ...users, [currentUser]: { ...user, transactions: updatedTransactions } } }; }); },
// // // // //  togglePinContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, isPinned: !c.isPinned } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // // //  getUnreadCount: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; const unreadTransactions = (users[currentUser].transactions || []).filter(tx => tx.read === false).length; const unreadAlerts = (users[currentUser].alerts || []).filter(alert => alert.read === false).length; return unreadTransactions + unreadAlerts; },
// // // // //  markAllAsRead: () => { const unreadCount = get().getUnreadCount(); if (unreadCount === 0) return; set((state) => { const { users, currentUser } = state; if (!currentUser || !users[currentUser]) return state; const user = users[currentUser]; const readTransactions = (user.transactions || []).map(tx => ({ ...tx, read: true })); const readAlerts = (user.alerts || []).map(alert => ({ ...alert, read: true })); return { users: { ...users, [currentUser]: { ...user, transactions: readTransactions, alerts: readAlerts } } }; }); },

// // // // //  getUserOrMerchantById: (id) => {
// // // // //   const { users } = get();
// // // // //   if (users[id]) {
// // // // //    return users[id];
// // // // //   }
// // // // //   const fromDirectory = userDirectory.find(u => u.id === id);
// // // // //   return fromDirectory || null;
// // // // //  },

// // // // //  getContactById: (contactId) => {
// // // // //   const { users, currentUser } = get();
// // // // //   if (!currentUser || !users[currentUser]) return null;
// // // // //   const user = users[currentUser];

// // // // //   if (contactId === 'system_topup') return { id: 'system_topup', name: 'Top Up from Card', initials: 'TU', profilePicture: null, color: '#D1FAE5' };
// // // // //   if (contactId === 'store_topup') return { id: 'store_topup', name: 'Top Up at Store', initials: 'TU', profilePicture: null, color: '#D1FAE5' };

// // // // //   const personalContact = user.contacts.find(c => c.id === contactId);
// // // // //   const globalData = get().getUserOrMerchantById(contactId);

// // // // //   if (personalContact && globalData) {
// // // // //    return {
// // // // //     ...globalData,
// // // // //     ...personalContact,
// // // // //     name: personalContact.name,
// // // // //     profilePicture: globalData.profilePicture
// // // // //    };
// // // // //   }
  
// // // // //   return personalContact || globalData || null;
// // // // //  },

// // // // //  getTransactionById: (transactionId) => { const { users, currentUser } = get(); if (!currentUser) return null; return users[currentUser]?.transactions.find(tx => tx.id === transactionId); },
// // // // //  getTodaySpending: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; return users[currentUser].transactions.filter(tx => tx.type === 'sent' && isToday(new Date(tx.date))).reduce((sum, tx) => sum + tx.amount, 0); },
// // // // //  getAiAnswer: (questionKey) => { const { users, currentUser } = get(); const user = users[currentUser]; if (!user) return "Please log in to use the assistant."; const { transactions } = user; const fallbackName = "an unknown contact"; switch (questionKey) { case 'LARGEST_EXPENSE': { const sentThisMonth = transactions.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date))); if (sentThisMonth.length === 0) return "You have no expenses this month."; const largestTx = sentThisMonth.reduce((max, tx) => tx.amount > max.amount ? tx : max); const contact = get().getContactById(largestTx.contactId); const contactName = contact ? contact.name : fallbackName; return `Your largest expense this month was ${largestTx.amount.toLocaleString()} NTD$ for "${largestTx.note}" paid to ${contactName}.`; } case 'FOOD_TOTAL': { const foodTotal = transactions.filter(tx => tx.category === 'Food & Drink' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0); if (foodTotal === 0) return "You haven't spent any money on food and drinks yet."; return `You have spent a total of ${foodTotal.toLocaleString()} NTD$ on food and drinks.`; } case 'LAST_5_TX': { if (transactions.length === 0) return "You have no transactions yet."; const last5 = transactions.slice(0, 5); const formattedList = last5.map(tx => { const contact = get().getContactById(tx.contactId); const contactName = contact ? contact.name : fallbackName; const type = tx.type === 'sent' ? 'Sent' : 'Received'; const date = format(new Date(tx.date), 'MMM d'); return `\n- ${type} ${tx.amount.toLocaleString()} NTD$ ${tx.type === 'sent' ? 'to' : 'from'} ${contactName} on ${date}.`; }).join(''); return `Here are your last 5 transactions:${formattedList}`; } default: return "I'm sorry, I can't answer that question yet."; } },
// // // // //  }),
// // // // //  {
// // // // //  name: 'user-multi-storage',
// // // // //  storage: createJSONStorage(() => AsyncStorage),
// // // // //  onRehydrateStorage: () => (state) => {
// // // // //   if (state) {
// // // // //    state.setInitialized();
// // // // //   }
// // // // //  },
// // // // //  }
// // // // // )
// // // // // );

// // // // import { create } from 'zustand';
// // // // import { persist, createJSONStorage } from 'zustand/middleware';
// // // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // // import initialData from '../data/multiUserData.json';
// // // // import userDirectory from '../data/userDirectory.json';
// // // // import { isToday, isThisMonth, format } from 'date-fns';
// // // // import { scheduleLocalNotification } from '../services/notificationService';
// // // // import { Alert } from 'react-native';
// // // // import { router } from 'expo-router';

// // // // const TAIWAN_BANKS = ['CTBC Bank', 'E.Sun Bank', 'Cathay United Bank', 'Fubon Bank', 'Bank of Taiwan', 'Mega Bank', 'First Bank', 'Chang Hwa Bank', 'Hua Nan Bank', 'Land Bank of Taiwan'];

// // // // for (const key in initialData) {
// // // // const user = initialData[key];
// // // // user.pendingNotifications = user.pendingNotifications || [];
// // // // user.guardianRequests = user.guardianRequests || [];
// // // // user.alerts = user.alerts || [];
// // // // user.cards = user.cards || [];
// // // // user.contacts = user.contacts || [];
// // // // user.transactions = user.transactions || [];
// // // // if (user.guardian === undefined) {
// // // //  user.guardian = { id: null, status: 'none' };
// // // // }
// // // // }

// // // // export const useUserStore = create(
// // // // persist(
// // // // (set, get) => ({
// // // //  currentUser: null,
// // // //  users: initialData,
// // // //  isInitialized: false,
// // // //  setInitialized: () => set({ isInitialized: true }),
// // // //  login: (userId) => { if (get().users[userId]) { set({ currentUser: userId }); return true; } return false; },
// // // //  logout: () => set({ currentUser: null }),
// // // //  _resetState: () => { 
// // // //   set({ users: initialData, currentUser: null });
// // // //   console.log("APP STATE HAS BEEN FORCE RESET!"); 
// // // //  },

// // // // addContact: (contact) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; if (user.contacts.some(c => c.id === contact.id)) { Alert.alert("Contact Exists", `${contact.name} is already in your contact list.`); return state; } const newContact = { ...contact, isPinned: false }; return { users: { ...users, [currentUser]: { ...user, contacts: [...user.contacts, newContact] } } }; }); },
 
// // // // getContactById: (contactId) => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return null; const user = users[currentUser]; if (contactId === 'system_topup') return { id: 'system_topup', name: 'Top Up from Card', initials: 'TU', profilePicture: null, color: '#D1FAE5' }; if (contactId === 'store_topup') return { id: 'store_topup', name: 'Top Up at Store', initials: 'TU', profilePicture: null, color: '#D1FAE5' }; const personalContact = user.contacts.find(c => c.id === contactId); const globalData = get().getUserOrMerchantById(contactId); if (personalContact && globalData) { return { ...globalData, ...personalContact, name: personalContact.name, profilePicture: globalData.profilePicture }; } return personalContact || globalData || null; },

// // // //  // ... SISA SEMUA FUNGSI LAINNYA TETAP SAMA ...
// // // //  addTransaction: (transaction) => { set((state) => { const { users, currentUser } = state; if (!currentUser) return state; const txWithRead = { ...transaction, id: transaction.id || `txn_${Date.now()}`, date: new Date().toISOString(), read: false }; let updatedUsers = { ...users }; const sender = users[currentUser]; if (txWithRead.type === 'top-up' || (txWithRead.type === 'received' && (txWithRead.contactId === 'system_topup' || txWithRead.contactId === 'store_topup'))) { const updatedUser = { ...sender, balance: sender.balance + txWithRead.amount, transactions: [txWithRead, ...sender.transactions] }; scheduleLocalNotification({ title: "💰 Top Up Successful!", body: `You added ${txWithRead.amount.toLocaleString()} NTD$ to your balance.` }); return { users: { ...users, [currentUser]: updatedUser } }; } const contactInfo = get().getContactById(txWithRead.contactId); if (!contactInfo) { console.error("Contact info not found for ID:", txWithRead.contactId); return state; } updatedUsers[currentUser] = { ...sender, balance: sender.balance - txWithRead.amount, transactions: [txWithRead, ...sender.transactions] }; const receiverIsInternalUser = !!users[txWithRead.contactId]; if (receiverIsInternalUser) { const receiver = users[txWithRead.contactId]; const receiverNotification = { title: "✅ Money Received!", body: `You received ${txWithRead.amount.toLocaleString()} NTD$ from ${sender.name}.` }; const receiverTx = { id: `txn_${Date.now()}_received`, type: 'received', contactId: currentUser, amount: txWithRead.amount, date: txWithRead.date, note: txWithRead.note, category: 'Transfer In', read: false }; updatedUsers[txWithRead.contactId] = { ...receiver, balance: receiver.balance + txWithRead.amount, transactions: [receiverTx, ...receiver.transactions], pendingNotifications: [...(receiver.pendingNotifications || []), receiverNotification] }; } if (sender.guardian && sender.guardian.status === 'approved' && sender.guardian.id) { const guardian = users[sender.guardian.id]; const limitTrigger = sender.dailyLimit * 0.5; if (guardian && txWithRead.amount >= limitTrigger) { const alertMessage = `ALERT: A large transaction of ${txWithRead.amount.toLocaleString()} NTD$ was made from ${sender.name}'s account.`; const newAlert = { id: `alert_${Date.now()}`, message: alertMessage, date: new Date().toISOString(), read: false }; const guardianUser = updatedUsers[sender.guardian.id] || users[sender.guardian.id]; updatedUsers[sender.guardian.id] = { ...guardianUser, alerts: [...(guardianUser.alerts || []), newAlert] }; } } scheduleLocalNotification({ title: "💸 Money Sent!", body: `You sent ${txWithRead.amount.toLocaleString()} NTD$ to ${contactInfo.name}.` }); return { users: updatedUsers }; }); },
// // // //  requestGuardian: (guardianId) => { set((state) => { const { currentUser, users } = state; const sender = users[currentUser]; const guardian = users[guardianId]; if (!guardian) { Alert.alert("Invalid Contact", "This contact is not a registered user and cannot be assigned as a guardian."); return state; } if (!sender || guardianId === currentUser) { Alert.alert("Invalid Selection", "You cannot select yourself as a guardian."); return state; } if (guardian.guardianRequests?.some(req => req.fromId === currentUser)) { Alert.alert("Request Already Sent", `You have already sent a guardian request to ${guardian.name}.`); return state; } const updatedUsers = { ...users, [currentUser]: { ...sender, guardian: { id: guardianId, status: 'pending' } }, [guardianId]: { ...guardian, guardianRequests: [...(guardian.guardianRequests || []), { fromId: currentUser, fromName: sender.name }] } }; Alert.alert("Request Sent", `Your guardian request has been sent to ${guardian.name}.`, [{ text: "OK", onPress: () => router.back() }]); return { users: updatedUsers }; }); },
// // // //  stopGuarding: (wardId) => { set((state) => { const { currentUser, users } = state; const ward = users[wardId]; if (!ward || !currentUser || ward.guardian?.id !== currentUser) { Alert.alert("Error", "Unable to stop guarding this user."); return state; } const updatedWard = { ...ward, guardian: { id: null, status: 'none' } }; return { users: { ...users, [wardId]: updatedWard } }; }); },
// // // //  respondToGuardianRequest: (requesterId, response) => { set((state) => { const { currentUser, users } = state; const guardian = users[currentUser]; const requester = users[requesterId]; if (!guardian || !requester) return state; const updatedRequester = { ...requester, guardian: { ...requester.guardian, status: response === 'approved' ? 'approved' : 'none', id: response === 'approved' ? currentUser : null } }; const updatedGuardian = { ...guardian, guardianRequests: guardian.guardianRequests.filter(req => req.fromId !== requesterId) }; return { users: { ...users, [requesterId]: updatedRequester, [currentUser]: updatedGuardian } }; }); },
// // // //  removeGuardian: () => { set((state) => { const { currentUser, users } = state; const user = users[currentUser]; if (!user || !user.guardian || user.guardian.status === 'none') return state; return { users: { ...users, [currentUser]: { ...user, guardian: { id: null, status: 'none' } } } }; }); },
// // // //  clearPendingNotifications: (userId) => { set((state) => { if (!state.users[userId]) return state; return { users: { ...state.users, [userId]: { ...state.users[userId], pendingNotifications: [] } } } }); },
// // // //  setHasSeenTutorial: () => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], hasSeenTutorial: true } } } }); },
// // // //  updateProfilePicture: (url) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], profilePicture: url } } } }); },
// // // //  setDailyLimit: (limit) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], dailyLimit: limit } } } }); },
// // // //  addCard: (newCard) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const randomBank = TAIWAN_BANKS[Math.floor(Math.random() * TAIWAN_BANKS.length)]; const cardWithBank = { ...newCard, bank: randomBank }; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, cards: [...user.cards, cardWithBank] } } }; }); },
// // // //  deleteCard: (cardId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedCards = user.cards.filter(card => card.id !== cardId); return { users: { ...users, [currentUser]: { ...user, cards: updatedCards } } }; }); },
// // // //  deleteContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, contacts: user.contacts.filter(c => c.id !== contactId) } } }; }); },
// // // //  updateContactName: (contactId, newName) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, name: newName } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // //  updateTransactionCategory: (transactionId, category) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedTransactions = user.transactions.map(tx => tx.id === transactionId ? { ...tx, category } : tx); return { users: { ...users, [currentUser]: { ...user, transactions: updatedTransactions } } }; }); },
// // // //  togglePinContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, isPinned: !c.isPinned } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // //  getUnreadCount: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; const unreadTransactions = (users[currentUser].transactions || []).filter(tx => tx.read === false).length; const unreadAlerts = (users[currentUser].alerts || []).filter(alert => alert.read === false).length; return unreadTransactions + unreadAlerts; },
// // // //  markAllAsRead: () => { const unreadCount = get().getUnreadCount(); if (unreadCount === 0) return; set((state) => { const { users, currentUser } = state; if (!currentUser || !users[currentUser]) return state; const user = users[currentUser]; const readTransactions = (user.transactions || []).map(tx => ({ ...tx, read: true })); const readAlerts = (user.alerts || []).map(alert => ({ ...alert, read: true })); return { users: { ...users, [currentUser]: { ...user, transactions: readTransactions, alerts: readAlerts } } }; }); },
// // // //  getUserOrMerchantById: (id) => { const { users } = get(); if (users[id]) { return users[id]; } const fromDirectory = userDirectory.find(u => u.id === id); return fromDirectory || null; },
// // // //  getTransactionById: (transactionId) => { const { users, currentUser } = get(); if (!currentUser) return null; return users[currentUser]?.transactions.find(tx => tx.id === transactionId); },
// // // //  getTodaySpending: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; return users[currentUser].transactions.filter(tx => tx.type === 'sent' && isToday(new Date(tx.date))).reduce((sum, tx) => sum + tx.amount, 0); },
// // // //  getAiAnswer: (questionKey) => { const { users, currentUser } = get(); const user = users[currentUser]; if (!user) return "Please log in to use the assistant."; const { transactions } = user; const fallbackName = "an unknown contact"; switch (questionKey) { case 'LARGEST_EXPENSE': { const sentThisMonth = transactions.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date))); if (sentThisMonth.length === 0) return "You have no expenses this month."; const largestTx = sentThisMonth.reduce((max, tx) => tx.amount > max.amount ? tx : max); const contact = get().getContactById(largestTx.contactId); const contactName = contact ? contact.name : fallbackName; return `Your largest expense this month was ${largestTx.amount.toLocaleString()} NTD$ for "${largestTx.note}" paid to ${contactName}.`; } case 'FOOD_TOTAL': { const foodTotal = transactions.filter(tx => tx.category === 'Food & Drink' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0); if (foodTotal === 0) return "You haven't spent any money on food and drinks yet."; return `You have spent a total of ${foodTotal.toLocaleString()} NTD$ on food and drinks.`; } case 'LAST_5_TX': { if (transactions.length === 0) return "You have no transactions yet."; const last5 = transactions.slice(0, 5); const formattedList = last5.map(tx => { const contact = get().getContactById(tx.contactId); const contactName = contact ? contact.name : fallbackName; const type = tx.type === 'sent' ? 'Sent' : 'Received'; const date = format(new Date(tx.date), 'MMM d'); return `\n- ${type} ${tx.amount.toLocaleString()} NTD$ ${tx.type === 'sent' ? 'to' : 'from'} ${contactName} on ${date}.`; }).join(''); return `Here are your last 5 transactions:${formattedList}`; } default: return "I'm sorry, I can't answer that question yet."; } },
// // // // }),
// // // // {
// // // //  name: 'user-multi-storage',
// // // //  storage: createJSONStorage(() => AsyncStorage),
// // // //  onRehydrateStorage: () => (state, error) => {
// // // //   if (state) {
// // // //  	// Cek jika versi data yang tersimpan tidak cocok dengan versi data dari file JSON terbaru
// // // //  	if (!state.users.version || state.users.version < initialData.version) {
// // // //  		console.warn(`[Zustand] Data usang terdeteksi. Melakukan reset otomatis...`);
// // // //  		state._resetState(); // Panggil fungsi reset
// // // //  	}
// // // //  	state.setInitialized();
// // // //   }
// // // //  },
// // // // }
// // // // )
// // // // );

// // // import { create } from 'zustand';
// // // import { persist, createJSONStorage } from 'zustand/middleware';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import initialData from '../data/multiUserData.json';
// // // import userDirectory from '../data/userDirectory.json';
// // // import { isToday, isThisMonth, format } from 'date-fns';
// // // import { scheduleLocalNotification } from '../services/notificationService';
// // // import { Alert } from 'react-native';
// // // import { router } from 'expo-router';

// // // const TAIWAN_BANKS = ['CTBC Bank', 'E.Sun Bank', 'Cathay United Bank', 'Fubon Bank', 'Bank of Taiwan', 'Mega Bank', 'First Bank', 'Chang Hwa Bank', 'Hua Nan Bank', 'Land Bank of Taiwan'];

// // // // Initialize default fields for all users in the initial data
// // // for (const key in initialData) {
// // // const user = initialData[key];
// // // user.pendingNotifications = user.pendingNotifications || [];
// // // user.guardianRequests = user.guardianRequests || [];
// // // user.alerts = user.alerts || [];
// // // user.cards = user.cards || [];
// // // user.contacts = user.contacts || [];
// // // user.transactions = user.transactions || [];
// // // if (user.guardian === undefined) {
// // //  user.guardian = { id: null, status: 'none' };
// // // }
// // // }

// // // export const useUserStore = create(
// // // persist(
// // // (set, get) => ({
// // // currentUser: null,
// // // users: initialData,
// // // isInitialized: false,
// // // setInitialized: () => set({ isInitialized: true }),
// // // login: (userId) => { if (get().users[userId]) { set({ currentUser: userId }); return true; } return false; },
// // // logout: () => set({ currentUser: null }),
// // // _resetState: () => {
// // //  const pristineInitialData = JSON.parse(JSON.stringify(initialData));
// // //  set({ users: pristineInitialData, currentUser: null });
// // //  console.log("APP STATE HAS BEEN FORCE RESET!");
// // // },

// // // addTransaction: (transaction) => {
// // //  set((state) => {
// // // const { users, currentUser } = state;
// // // if (!currentUser) return state;

// // // const txWithRead = { ...transaction, id: transaction.id || `txn_${Date.now()}`, date: new Date().toISOString(), read: false };

// // // let updatedUsers = { ...users };
// // // const sender = users[currentUser];

// // // if (txWithRead.type === 'top-up' || (txWithRead.type === 'received' && (txWithRead.contactId === 'system_topup' || txWithRead.contactId === 'store_topup'))) {
// // //  const updatedUser = { ...sender, balance: sender.balance + txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
// // //  scheduleLocalNotification({ title: "💰 Top Up Successful!", body: `You added ${txWithRead.amount.toLocaleString()} NTD$ to your balance.` });
// // //  return { users: { ...users, [currentUser]: updatedUser } };
// // // }

// // // const contactInfo = get().getContactById(txWithRead.contactId);
// // // if (!contactInfo) { console.error("Contact info not found for ID:", txWithRead.contactId); return state; }

// // // updatedUsers[currentUser] = { ...sender, balance: sender.balance - txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };

// // // const receiverIsInternalUser = !!users[txWithRead.contactId];
// // // if (receiverIsInternalUser) {
// // //  const receiver = users[txWithRead.contactId];
// // //  const receiverNotification = { title: "✅ Money Received!", body: `You received ${txWithRead.amount.toLocaleString()} NTD$ from ${sender.name}.` };
// // //  const receiverTx = { id: `txn_${Date.now()}_received`, type: 'received', contactId: currentUser, amount: txWithRead.amount, date: txWithRead.date, note: txWithRead.note, category: 'Transfer In', read: false };
// // //  updatedUsers[txWithRead.contactId] = { ...receiver, balance: receiver.balance + txWithRead.amount, transactions: [receiverTx, ...receiver.transactions], pendingNotifications: [...(receiver.pendingNotifications || []), receiverNotification] };
// // // }

// // // if (sender.guardian && sender.guardian.status === 'approved' && sender.guardian.id) {
// // //  const guardian = users[sender.guardian.id];
// // //  const limitTrigger = sender.dailyLimit * 0.5;
// // //  if (guardian && txWithRead.amount >= limitTrigger) {
// // // const alertMessage = `ALERT: A large transaction of ${txWithRead.amount.toLocaleString()} NTD$ was made from ${sender.name}'s account.`;
// // // const newAlert = { id: `alert_${Date.now()}`, message: alertMessage, date: new Date().toISOString(), read: false };
// // // const guardianUser = updatedUsers[sender.guardian.id] || users[sender.guardian.id];
// // // const guardianNotification = { title: "Guardian Alert 🛡️", body: alertMessage };

// // // updatedUsers[sender.guardian.id] = {
// // //  ...guardianUser,
// // //  alerts: [...(guardianUser.alerts || []), newAlert],
// // //  pendingNotifications: [...(guardianUser.pendingNotifications || []), guardianNotification]
// // // };
// // //  }
// // // }

// // // scheduleLocalNotification({ title: "💸 Money Sent!", body: `You sent ${txWithRead.amount.toLocaleString()} NTD$ to ${contactInfo.name}.` });
// // // return { users: updatedUsers };
// // // });
// // // },

// // // requestGuardian: (guardianId) => { set((state) => { const { currentUser, users } = state; const sender = users[currentUser]; const guardian = users[guardianId]; if (!guardian) { Alert.alert("Invalid Contact", "This contact is not a registered user and cannot be assigned as a guardian."); return state; } if (!sender || guardianId === currentUser) { Alert.alert("Invalid Selection", "You cannot select yourself as a guardian."); return state; } if (guardian.guardianRequests?.some(req => req.fromId === currentUser)) { Alert.alert("Request Already Sent", `You have already sent a guardian request to ${guardian.name}.`); return state; } const updatedUsers = { ...users, [currentUser]: { ...sender, guardian: { id: guardianId, status: 'pending' } }, [guardianId]: { ...guardian, guardianRequests: [...(guardian.guardianRequests || []), { fromId: currentUser, fromName: sender.name }] } }; Alert.alert("Request Sent", `Your guardian request has been sent to ${guardian.name}.`, [{ text: "OK", onPress: () => router.back() }]); return { users: updatedUsers }; }); },
// // // stopGuarding: (wardId) => { set((state) => { const { currentUser, users } = state; const ward = users[wardId]; if (!ward || !currentUser || ward.guardian?.id !== currentUser) { Alert.alert("Error", "Unable to stop guarding this user."); return state; } const updatedWard = { ...ward, guardian: { id: null, status: 'none' } }; return { users: { ...users, [wardId]: updatedWard } }; }); },
// // // respondToGuardianRequest: (requesterId, response) => { set((state) => { const { currentUser, users } = state; const guardian = users[currentUser]; const requester = users[requesterId]; if (!guardian || !requester) return state; const updatedRequester = { ...requester, guardian: { ...requester.guardian, status: response === 'approved' ? 'approved' : 'none', id: response === 'approved' ? currentUser : null } }; const updatedGuardian = { ...guardian, guardianRequests: guardian.guardianRequests.filter(req => req.fromId !== requesterId) }; return { users: { ...users, [requesterId]: updatedRequester, [currentUser]: updatedGuardian } }; }); },
// // // removeGuardian: () => { set((state) => { const { currentUser, users } = state; const user = users[currentUser]; if (!user || !user.guardian || user.guardian.status === 'none') return state; return { users: { ...users, [currentUser]: { ...user, guardian: { id: null, status: 'none' } } } }; }); },
// // // clearPendingNotifications: (userId) => { set((state) => { if (!state.users[userId]) return state; return { users: { ...state.users, [userId]: { ...state.users[userId], pendingNotifications: [] } } } }); },
// // // setHasSeenTutorial: () => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], hasSeenTutorial: true } } } }); },
// // // updateProfilePicture: (url) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], profilePicture: url } } } }); },
// // // setDailyLimit: (limit) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], dailyLimit: limit } } } }); },
// // // addCard: (newCard) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const randomBank = TAIWAN_BANKS[Math.floor(Math.random() * TAIWAN_BANKS.length)]; const cardWithBank = { ...newCard, bank: randomBank }; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, cards: [...user.cards, cardWithBank] } } }; }); },
// // // deleteCard: (cardId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedCards = user.cards.filter(card => card.id !== cardId); return { users: { ...users, [currentUser]: { ...user, cards: updatedCards } } }; }); },
// // // addContact: (contact) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; if (user.contacts.some(c => c.id === contact.id)) { Alert.alert("Contact Exists", `${contact.name} is already in your contact list.`); return state; } const newContact = { ...contact, isPinned: false }; return { users: { ...users, [currentUser]: { ...user, contacts: [...user.contacts, newContact] } } }; }); },
// // // deleteContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, contacts: user.contacts.filter(c => c.id !== contactId) } } }; }); },
// // // updateContactName: (contactId, newName) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, name: newName } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // updateTransactionCategory: (transactionId, category) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedTransactions = user.transactions.map(tx => tx.id === transactionId ? { ...tx, category } : tx); return { users: { ...users, [currentUser]: { ...user, transactions: updatedTransactions } } }; }); },
// // // togglePinContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, isPinned: !c.isPinned } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // // getUnreadCount: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; const user = users[currentUser]; const unreadTransactions = (user.transactions || []).filter(tx => tx.read === false).length; const unreadAlerts = (user.alerts || []).filter(alert => alert.read === false).length; return unreadTransactions + unreadAlerts; },
// // // markAllAsRead: () => { const unreadCount = get().getUnreadCount(); if (unreadCount === 0) return; set((state) => { const { users, currentUser } = state; if (!currentUser || !users[currentUser]) return state; const user = users[currentUser]; const readTransactions = (user.transactions || []).map(tx => ({ ...tx, read: true })); const readAlerts = (user.alerts || []).map(alert => ({ ...alert, read: true })); return { users: { ...users, [currentUser]: { ...user, transactions: readTransactions, alerts: readAlerts } } }; }); },

// // // getUserOrMerchantById: (id) => {
// // //  const { users } = get();
// // //  if (users[id]) {
// // // return users[id];
// // //  }
// // //  const fromDirectory = userDirectory.find(u => u.id === id);
// // //  return fromDirectory || null;
// // // },

// // // getContactById: (contactId) => {
// // //  const { users, currentUser } = get();
// // //  if (!currentUser || !users[currentUser]) return null;
// // //  const user = users[currentUser];

// // //  if (contactId === 'system_topup') return { id: 'system_topup', name: 'Top Up from Card', initials: 'TU', profilePicture: null, color: '#D1FAE5', textColor: '#065F46' };
// // //  if (contactId === 'store_topup') return { id: 'store_topup', name: 'Top Up at Store', initials: 'TU', profilePicture: null, color: '#D1FAE5', textColor: '#065F46' };

// // //  const personalContact = user.contacts.find(c => c.id === contactId);
// // //  const globalData = get().getUserOrMerchantById(contactId);

// // //  if (personalContact && globalData) {
// // // return {
// // //  ...globalData,
// // //  ...personalContact,
// // //  name: personalContact.name,
// // //  profilePicture: globalData.profilePicture
// // // };
// // //  }

// // //  return personalContact || globalData || null;
// // // },

// // // getTransactionById: (transactionId) => { const { users, currentUser } = get(); if (!currentUser) return null; return users[currentUser]?.transactions.find(tx => tx.id === transactionId); },
// // // getTodaySpending: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; return users[currentUser].transactions.filter(tx => tx.type === 'sent' && isToday(new Date(tx.date))).reduce((sum, tx) => sum + tx.amount, 0); },
// // // getAiAnswer: (questionKey) => { const { users, currentUser } = get(); const user = users[currentUser]; if (!user) return "Please log in to use the assistant."; const { transactions } = user; const fallbackName = "an unknown contact"; switch (questionKey) { case 'LARGEST_EXPENSE': { const sentThisMonth = transactions.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date))); if (sentThisMonth.length === 0) return "You have no expenses this month."; const largestTx = sentThisMonth.reduce((max, tx) => tx.amount > max.amount ? tx : max); const contact = get().getContactById(largestTx.contactId); const contactName = contact ? contact.name : fallbackName; return `Your largest expense this month was ${largestTx.amount.toLocaleString()} NTD$ for "${largestTx.note}" paid to ${contactName}.`; } case 'FOOD_TOTAL': { const foodTotal = transactions.filter(tx => tx.category === 'Food & Drink' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0); if (foodTotal === 0) return "You haven't spent any money on food and drinks yet."; return `You have spent a total of ${foodTotal.toLocaleString()} NTD$ on food and drinks.`; } case 'LAST_5_TX': { if (transactions.length === 0) return "You have no transactions yet."; const last5 = transactions.slice(0, 5); const formattedList = last5.map(tx => { const contact = get().getContactById(tx.contactId); const contactName = contact ? contact.name : fallbackName; const type = tx.type === 'sent' ? 'Sent' : 'Received'; const date = format(new Date(tx.date), 'MMM d'); return `\n- ${type} ${tx.amount.toLocaleString()} NTD$ ${tx.type === 'sent' ? 'to' : 'from'} ${contactName} on ${date}.`; }).join(''); return `Here are your last 5 transactions:${formattedList}`; } default: return "I'm sorry, I can't answer that question yet."; } },
// // // }),
// // // {
// // // name: 'user-multi-storage',
// // // storage: createJSONStorage(() => AsyncStorage),
// // // onRehydrateStorage: () => (state) => {
// // //  if (state) {
// // // state.setInitialized();
// // //  }
// // // },
// // // }
// // // )
// // // );

// // import { create } from 'zustand';
// // import { persist, createJSONStorage } from 'zustand/middleware';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import initialData from '../data/multiUserData.json';
// // import userDirectory from '../data/userDirectory.json';
// // import { isToday, isThisMonth, format } from 'date-fns';
// // import { scheduleLocalNotification } from '../services/notificationService';
// // import { Alert } from 'react-native';
// // import { router } from 'expo-router';

// // const TAIWAN_BANKS = ['CTBC Bank', 'E.Sun Bank', 'Cathay United Bank', 'Fubon Bank', 'Bank of Taiwan', 'Mega Bank', 'First Bank', 'Chang Hwa Bank', 'Hua Nan Bank', 'Land Bank of Taiwan'];

// // for (const key in initialData) {
// // const user = initialData[key];
// // user.pendingNotifications = user.pendingNotifications || [];
// // user.guardianRequests = user.guardianRequests || [];
// // user.alerts = user.alerts || [];
// // user.cards = user.cards || [];
// // user.contacts = user.contacts || [];
// // user.transactions = user.transactions || [];
// // if (user.guardian === undefined) {
// //  user.guardian = { id: null, status: 'none' };
// // }
// // }

// // export const useUserStore = create(
// // persist(
// // (set, get) => ({
// // currentUser: null,
// // users: initialData,
// // isInitialized: false,
// // setInitialized: () => set({ isInitialized: true }),
// // login: (userId) => { if (get().users[userId]) { set({ currentUser: userId }); return true; } return false; },
// // logout: () => set({ currentUser: null }),
// // _resetState: () => {
// //  const pristineInitialData = JSON.parse(JSON.stringify(initialData));
// //  set({ users: pristineInitialData, currentUser: null });
// //  console.log("APP STATE HAS BEEN FORCE RESET!");
// // },

// // addTransaction: (transaction) => {
// //  set((state) => {
// //  const { users, currentUser } = state;
// //  if (!currentUser) return state;

// //  const txWithRead = { ...transaction, id: transaction.id || `txn_${Date.now()}`, date: new Date().toISOString(), read: false };

// //  let updatedUsers = { ...users };
// //  const sender = users[currentUser];

// //  if (txWithRead.type === 'top-up' || (txWithRead.type === 'received' && (txWithRead.contactId === 'system_topup' || txWithRead.contactId === 'store_topup'))) {
// //   const updatedUser = { ...sender, balance: sender.balance + txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
// //   scheduleLocalNotification({ title: "💰 Top Up Successful!", body: `You added ${txWithRead.amount.toLocaleString()} NTD$ to your balance.` });
// //   return { users: { ...users, [currentUser]: updatedUser } };
// //  }

// //  const contactInfo = get().getContactById(txWithRead.contactId);
// //  if (!contactInfo) { console.error("Contact info not found for ID:", txWithRead.contactId); return state; }

// //  updatedUsers[currentUser] = { ...sender, balance: sender.balance - txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };

// //  const receiverIsInternalUser = !!users[txWithRead.contactId];
// //  if (receiverIsInternalUser) {
// //   const receiver = users[txWithRead.contactId];
// //   const receiverNotification = { title: "✅ Money Received!", body: `You received ${txWithRead.amount.toLocaleString()} NTD$ from ${sender.name}.` };
// //   const receiverTx = { id: `txn_${Date.now()}_received`, type: 'received', contactId: currentUser, amount: txWithRead.amount, date: txWithRead.date, note: txWithRead.note, category: 'Transfer In', read: false };
// //   updatedUsers[txWithRead.contactId] = { ...receiver, balance: receiver.balance + txWithRead.amount, transactions: [receiverTx, ...receiver.transactions], pendingNotifications: [...(receiver.pendingNotifications || []), receiverNotification] };
// //  }

// //  if (sender.guardian && sender.guardian.status === 'approved' && sender.guardian.id) {
// //   const guardian = users[sender.guardian.id];
// //   const limitTrigger = sender.dailyLimit * 0.5;
// //   if (guardian && txWithRead.amount >= limitTrigger) {
// //   const alertMessage = `ALERT: A large transaction of ${txWithRead.amount.toLocaleString()} NTD$ was made from ${sender.name}'s account.`;
// //   const newAlert = { id: `alert_${Date.now()}`, message: alertMessage, date: new Date().toISOString(), read: false };
// //   const guardianUser = updatedUsers[sender.guardian.id] || users[sender.guardian.id];
// //   const guardianNotification = { title: "Guardian Alert 🛡️", body: alertMessage };
  
// //   updatedUsers[sender.guardian.id] = {
// //    ...guardianUser,
// //    alerts: [...(guardianUser.alerts || []), newAlert],
// //    pendingNotifications: [...(guardianUser.pendingNotifications || []), guardianNotification]
// //   };
// //   }
// //  }

// //  scheduleLocalNotification({ title: "💸 Money Sent!", body: `You sent ${txWithRead.amount.toLocaleString()} NTD$ to ${contactInfo.name}.` });
// //  return { users: updatedUsers };
// //  });
// // },

// // requestGuardian: (guardianId) => { set((state) => { const { currentUser, users } = state; const sender = users[currentUser]; const guardian = users[guardianId]; if (!guardian) { Alert.alert("Invalid Contact", "This contact is not a registered user and cannot be assigned as a guardian."); return state; } if (!sender || guardianId === currentUser) { Alert.alert("Invalid Selection", "You cannot select yourself as a guardian."); return state; } if (guardian.guardianRequests?.some(req => req.fromId === currentUser)) { Alert.alert("Request Already Sent", `You have already sent a guardian request to ${guardian.name}.`); return state; } const updatedUsers = { ...users, [currentUser]: { ...sender, guardian: { id: guardianId, status: 'pending' } }, [guardianId]: { ...guardian, guardianRequests: [...(guardian.guardianRequests || []), { fromId: currentUser, fromName: sender.name }] } }; Alert.alert("Request Sent", `Your guardian request has been sent to ${guardian.name}.`, [{ text: "OK", onPress: () => router.back() }]); return { users: updatedUsers }; }); },
// // stopGuarding: (wardId) => { set((state) => { const { currentUser, users } = state; const ward = users[wardId]; if (!ward || !currentUser || ward.guardian?.id !== currentUser) { Alert.alert("Error", "Unable to stop guarding this user."); return state; } const updatedWard = { ...ward, guardian: { id: null, status: 'none' } }; return { users: { ...users, [wardId]: updatedWard } }; }); },
// // respondToGuardianRequest: (requesterId, response) => { set((state) => { const { currentUser, users } = state; const guardian = users[currentUser]; const requester = users[requesterId]; if (!guardian || !requester) return state; const updatedRequester = { ...requester, guardian: { ...requester.guardian, status: response === 'approved' ? 'approved' : 'none', id: response === 'approved' ? currentUser : null } }; const updatedGuardian = { ...guardian, guardianRequests: guardian.guardianRequests.filter(req => req.fromId !== requesterId) }; return { users: { ...users, [requesterId]: updatedRequester, [currentUser]: updatedGuardian } }; }); },
// // removeGuardian: () => { set((state) => { const { currentUser, users } = state; const user = users[currentUser]; if (!user || !user.guardian || user.guardian.status === 'none') return state; return { users: { ...users, [currentUser]: { ...user, guardian: { id: null, status: 'none' } } } }; }); },
// // clearPendingNotifications: (userId) => { set((state) => { if (!state.users[userId]) return state; return { users: { ...state.users, [userId]: { ...state.users[userId], pendingNotifications: [] } } } }); },
// // setHasSeenTutorial: () => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], hasSeenTutorial: true } } } }); },
// // updateProfilePicture: (url) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], profilePicture: url } } } }); },
// // setDailyLimit: (limit) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], dailyLimit: limit } } } }); },
// // addCard: (newCard) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const randomBank = TAIWAN_BANKS[Math.floor(Math.random() * TAIWAN_BANKS.length)]; const cardWithBank = { ...newCard, bank: randomBank }; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, cards: [...user.cards, cardWithBank] } } }; }); },
// // deleteCard: (cardId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedCards = user.cards.filter(card => card.id !== cardId); return { users: { ...users, [currentUser]: { ...user, cards: updatedCards } } }; }); },
// // addContact: (contact) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; if (user.contacts.some(c => c.id === contact.id)) { Alert.alert("Contact Exists", `${contact.name} is already in your contact list.`); return state; } const newContact = { ...contact, isPinned: false }; return { users: { ...users, [currentUser]: { ...user, contacts: [...user.contacts, newContact] } } }; }); },
// // deleteContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, contacts: user.contacts.filter(c => c.id !== contactId) } } }; }); },
// // updateContactName: (contactId, newName) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, name: newName } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // updateTransactionCategory: (transactionId, category) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedTransactions = user.transactions.map(tx => tx.id === transactionId ? { ...tx, category } : tx); return { users: { ...users, [currentUser]: { ...user, transactions: updatedTransactions } } }; }); },
// // togglePinContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, isPinned: !c.isPinned } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// // getUnreadCount: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; const user = users[currentUser]; const unreadTransactions = (user.transactions || []).filter(tx => tx.read === false).length; const unreadAlerts = (user.alerts || []).filter(alert => alert.read === false).length; return unreadTransactions + unreadAlerts; },
// // markAllAsRead: () => { const unreadCount = get().getUnreadCount(); if (unreadCount === 0) return; set((state) => { const { users, currentUser } = state; if (!currentUser || !users[currentUser]) return state; const user = users[currentUser]; const readTransactions = (user.transactions || []).map(tx => ({ ...tx, read: true })); const readAlerts = (user.alerts || []).map(alert => ({ ...alert, read: true })); return { users: { ...users, [currentUser]: { ...user, transactions: readTransactions, alerts: readAlerts } } }; }); },

// // getUserOrMerchantById: (id) => {
// //  const { users } = get();
// //  if (users[id]) {
// //  return users[id];
// //  }
// //  const fromDirectory = userDirectory.find(u => u.id === id);
// //  return fromDirectory || null;
// // },

// // getContactById: (contactId) => {
// //  const { users, currentUser } = get();
// //  if (!currentUser || !users[currentUser]) return null;
// //  const user = users[currentUser];

// //  if (contactId === 'system_topup') return { id: 'system_topup', name: 'Top Up from Card', initials: 'TU', profilePicture: null, color: '#D1FAE5', textColor: '#065F46' };
// //  if (contactId === 'store_topup') return { id: 'store_topup', name: 'Top Up at Store', initials: 'TU', profilePicture: null, color: '#D1FAE5', textColor: '#065F46' };

// //  const personalContact = user.contacts.find(c => c.id === contactId);
// //  const globalData = get().getUserOrMerchantById(contactId);

// //  if (personalContact && globalData) {
// //  return {
// //   ...globalData,
// //   ...personalContact,
// //   name: personalContact.name,
// //   profilePicture: globalData.profilePicture
// //  };
// //  }

// //  return personalContact || globalData || null;
// // },

// // getTransactionById: (transactionId) => { const { users, currentUser } = get(); if (!currentUser) return null; return users[currentUser]?.transactions.find(tx => tx.id === transactionId); },
// // getTodaySpending: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; return users[currentUser].transactions.filter(tx => tx.type === 'sent' && isToday(new Date(tx.date))).reduce((sum, tx) => sum + tx.amount, 0); },
// // getAiAnswer: (questionKey) => { const { users, currentUser } = get(); const user = users[currentUser]; if (!user) return "Please log in to use the assistant."; const { transactions } = user; const fallbackName = "an unknown contact"; switch (questionKey) { case 'LARGEST_EXPENSE': { const sentThisMonth = transactions.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date))); if (sentThisMonth.length === 0) return "You have no expenses this month."; const largestTx = sentThisMonth.reduce((max, tx) => tx.amount > max.amount ? tx : max); const contact = get().getContactById(largestTx.contactId); const contactName = contact ? contact.name : fallbackName; return `Your largest expense this month was ${largestTx.amount.toLocaleString()} NTD$ for "${largestTx.note}" paid to ${contactName}.`; } case 'FOOD_TOTAL': { const foodTotal = transactions.filter(tx => tx.category === 'Food & Drink' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0); if (foodTotal === 0) return "You haven't spent any money on food and drinks yet."; return `You have spent a total of ${foodTotal.toLocaleString()} NTD$ on food and drinks.`; } case 'LAST_5_TX': { if (transactions.length === 0) return "You have no transactions yet."; const last5 = transactions.slice(0, 5); const formattedList = last5.map(tx => { const contact = get().getContactById(tx.contactId); const contactName = contact ? contact.name : fallbackName; const type = tx.type === 'sent' ? 'Sent' : 'Received'; const date = format(new Date(tx.date), 'MMM d'); return `\n- ${type} ${tx.amount.toLocaleString()} NTD$ ${tx.type === 'sent' ? 'to' : 'from'} ${contactName} on ${date}.`; }).join(''); return `Here are your last 5 transactions:${formattedList}`; } default: return "I'm sorry, I can't answer that question yet."; } },
// // }),
// // {
// // name: 'user-multi-storage',
// // storage: createJSONStorage(() => AsyncStorage),
// // onRehydrateStorage: () => (state) => {
// //  if (state) {
// //  state.setInitialized();
// //  }
// // },
// // }
// // )
// // );

// import { create } from 'zustand';
// import { persist, createJSONStorage } from 'zustand/middleware';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import initialData from '../data/multiUserData.json';
// import userDirectory from '../data/userDirectory.json';
// import { isToday, isThisMonth, format } from 'date-fns';
// import { scheduleLocalNotification } from '../services/notificationService';
// import { Alert } from 'react-native';
// import { router } from 'expo-router';

// const TAIWAN_BANKS = ['CTBC Bank', 'E.Sun Bank', 'Cathay United Bank', 'Fubon Bank', 'Bank of Taiwan', 'Mega Bank', 'First Bank', 'Chang Hwa Bank', 'Hua Nan Bank', 'Land Bank of Taiwan'];

// for (const key in initialData) {
// const user = initialData[key];
// user.pendingNotifications = user.pendingNotifications || [];
// user.guardianRequests = user.guardianRequests || [];
// user.alerts = user.alerts || [];
// user.cards = user.cards || [];
// user.contacts = user.contacts || [];
// user.transactions = user.transactions || [];
// if (user.guardian === undefined) {
//  user.guardian = { id: null, status: 'none' };
// }
// }

// export const useUserStore = create(
// persist(
// (set, get) => ({
// currentUser: null,
// users: initialData,
// isInitialized: false,
// setInitialized: () => set({ isInitialized: true }),
// login: (userId) => { if (get().users[userId]) { set({ currentUser: userId }); return true; } return false; },
// logout: () => set({ currentUser: null }),
// _resetState: () => {
//  const pristineInitialData = JSON.parse(JSON.stringify(initialData));
//  set({ users: pristineInitialData, currentUser: null });
//  console.log("APP STATE HAS BEEN FORCE RESET!");
// },

// addTransaction: (transaction) => {
//  set((state) => {
//  const { users, currentUser } = state;
//  if (!currentUser) return state;

//  const txWithRead = { ...transaction, id: transaction.id || `txn_${Date.now()}`, date: new Date().toISOString(), read: false };

//  let updatedUsers = { ...users };
//  const sender = users[currentUser];

//  if (txWithRead.type === 'top-up' || (txWithRead.type === 'received' && (txWithRead.contactId === 'system_topup' || txWithRead.contactId === 'store_topup'))) {
//   const updatedUser = { ...sender, balance: sender.balance + txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
//   scheduleLocalNotification({ title: "💰 Top Up Successful!", body: `You added ${txWithRead.amount.toLocaleString()} NTD$ to your balance.` });
//   return { users: { ...users, [currentUser]: updatedUser } };
//  }

//  const contactInfo = get().getContactById(txWithRead.contactId);
//  if (!contactInfo) { console.error("Contact info not found for ID:", txWithRead.contactId); return state; }

//  updatedUsers[currentUser] = { ...sender, balance: sender.balance - txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };

//  const receiverIsInternalUser = !!users[txWithRead.contactId];
//  if (receiverIsInternalUser) {
//   const receiver = users[txWithRead.contactId];
//   const receiverNotification = { title: "✅ Money Received!", body: `You received ${txWithRead.amount.toLocaleString()} NTD$ from ${sender.name}.` };
//   const receiverTx = { id: `txn_${Date.now()}_received`, type: 'received', contactId: currentUser, amount: txWithRead.amount, date: txWithRead.date, note: txWithRead.note, category: 'Transfer In', read: false };
//   updatedUsers[txWithRead.contactId] = { ...receiver, balance: receiver.balance + txWithRead.amount, transactions: [receiverTx, ...receiver.transactions], pendingNotifications: [...(receiver.pendingNotifications || []), receiverNotification] };
//  }

//  if (sender.guardian && sender.guardian.status === 'approved' && sender.guardian.id) {
//   const guardian = users[sender.guardian.id];
//   const limitTrigger = sender.dailyLimit * 0.5;
//   if (guardian && txWithRead.amount >= limitTrigger) {
//   const alertMessage = `ALERT: A large transaction of ${txWithRead.amount.toLocaleString()} NTD$ was made from ${sender.name}'s account.`;
//   const newAlert = { id: `alert_${Date.now()}`, message: alertMessage, date: new Date().toISOString(), read: false };
//   const guardianUser = updatedUsers[sender.guardian.id] || users[sender.guardian.id];
//   const guardianNotification = { title: "Guardian Alert 🛡️", body: alertMessage };
  
//   updatedUsers[sender.guardian.id] = {
//    ...guardianUser,
//    alerts: [...(guardianUser.alerts || []), newAlert],
//    pendingNotifications: [...(guardianUser.pendingNotifications || []), guardianNotification]
//   };
//   }
//  }

//  scheduleLocalNotification({ title: "💸 Money Sent!", body: `You sent ${txWithRead.amount.toLocaleString()} NTD$ to ${contactInfo.name}.` });
//  return { users: updatedUsers };
//  });
// },

// addContact: (contact, finalName) => {
//  set((state) => {
//   const { currentUser, users } = state;
//   if (!currentUser) return state;
//   const user = users[currentUser];
//   if (user.contacts.some(c => c.id === contact.id)) {
//   Alert.alert("Contact Exists", `${finalName} is already in your contact list.`);
//   return state;
//   }

//   const newPersonalContact = {
//   id: contact.id,
//   name: finalName,
//   isPinned: false
//   };

//   return {
//   users: {
//    ...users,
//    [currentUser]: { ...user, contacts: [...user.contacts, newPersonalContact] }
//   }
//   };
//  });
// },

// getUserOrMerchantById: (id) => {
//  const { users } = get();
//  if (users[id]) {
//   return users[id];
//  }
//  const fromDirectory = userDirectory.find(u => u.id === id);
//  return fromDirectory || null;
// },

// getContactById: (contactId) => {
//  const { users, currentUser } = get();
//  if (!currentUser || !users[currentUser]) return null;
//  const user = users[currentUser];

//  if (contactId === 'system_topup') return { id: 'system_topup', name: 'Top Up from Card', initials: 'TU', profilePicture: null, color: '#D1FAE5', textColor: '#065F46' };
//  if (contactId === 'store_topup') return { id: 'store_topup', name: 'Top Up at Store', initials: 'TU', profilePicture: null, color: '#D1FAE5', textColor: '#065F46' };

//  const personalContact = user.contacts.find(c => c.id === contactId);
//  const globalData = get().getUserOrMerchantById(contactId);

//  if (!globalData) {
//   return personalContact || null;
//  }

//  if (personalContact) {
//   return {
//   ...globalData,
//   ...personalContact,
//   };
//  }

//  return globalData;
// },

// requestGuardian: (guardianId) => { set((state) => { const { currentUser, users } = state; const sender = users[currentUser]; const guardian = users[guardianId]; if (!guardian) { Alert.alert("Invalid Contact", "This contact is not a registered user and cannot be assigned as a guardian."); return state; } if (!sender || guardianId === currentUser) { Alert.alert("Invalid Selection", "You cannot select yourself as a guardian."); return state; } if (guardian.guardianRequests?.some(req => req.fromId === currentUser)) { Alert.alert("Request Already Sent", `You have already sent a guardian request to ${guardian.name}.`); return state; } const updatedUsers = { ...users, [currentUser]: { ...sender, guardian: { id: guardianId, status: 'pending' } }, [guardianId]: { ...guardian, guardianRequests: [...(guardian.guardianRequests || []), { fromId: currentUser, fromName: sender.name }] } }; Alert.alert("Request Sent", `Your guardian request has been sent to ${guardian.name}.`, [{ text: "OK", onPress: () => router.back() }]); return { users: updatedUsers }; }); },
// stopGuarding: (wardId) => { set((state) => { const { currentUser, users } = state; const ward = users[wardId]; if (!ward || !currentUser || ward.guardian?.id !== currentUser) { Alert.alert("Error", "Unable to stop guarding this user."); return state; } const updatedWard = { ...ward, guardian: { id: null, status: 'none' } }; return { users: { ...users, [wardId]: updatedWard } }; }); },
// respondToGuardianRequest: (requesterId, response) => { set((state) => { const { currentUser, users } = state; const guardian = users[currentUser]; const requester = users[requesterId]; if (!guardian || !requester) return state; const updatedRequester = { ...requester, guardian: { ...requester.guardian, status: response === 'approved' ? 'approved' : 'none', id: response === 'approved' ? currentUser : null } }; const updatedGuardian = { ...guardian, guardianRequests: guardian.guardianRequests.filter(req => req.fromId !== requesterId) }; return { users: { ...users, [requesterId]: updatedRequester, [currentUser]: updatedGuardian } }; }); },
// removeGuardian: () => { set((state) => { const { currentUser, users } = state; const user = users[currentUser]; if (!user || !user.guardian || user.guardian.status === 'none') return state; return { users: { ...users, [currentUser]: { ...user, guardian: { id: null, status: 'none' } } } }; }); },
// clearPendingNotifications: (userId) => { set((state) => { if (!state.users[userId]) return state; return { users: { ...state.users, [userId]: { ...state.users[userId], pendingNotifications: [] } } } }); },
// setHasSeenTutorial: () => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], hasSeenTutorial: true } } } }); },
// updateProfilePicture: (url) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], profilePicture: url } } } }); },
// setDailyLimit: (limit) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], dailyLimit: limit } } } }); },
// addCard: (newCard) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const randomBank = TAIWAN_BANKS[Math.floor(Math.random() * TAIWAN_BANKS.length)]; const cardWithBank = { ...newCard, bank: randomBank }; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, cards: [...user.cards, cardWithBank] } } }; }); },
// deleteCard: (cardId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedCards = user.cards.filter(card => card.id !== cardId); return { users: { ...users, [currentUser]: { ...user, cards: updatedCards } } }; }); },
// deleteContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, contacts: user.contacts.filter(c => c.id !== contactId) } } }; }); },
// updateContactName: (contactId, newName) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, name: newName } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// updateTransactionCategory: (transactionId, category) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedTransactions = user.transactions.map(tx => tx.id === transactionId ? { ...tx, category } : tx); return { users: { ...users, [currentUser]: { ...user, transactions: updatedTransactions } } }; }); },
// togglePinContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, isPinned: !c.isPinned } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
// getUnreadCount: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; const user = users[currentUser]; const unreadTransactions = (user.transactions || []).filter(tx => tx.read === false).length; const unreadAlerts = (user.alerts || []).filter(alert => alert.read === false).length; return unreadTransactions + unreadAlerts; },
// markAllAsRead: () => { const unreadCount = get().getUnreadCount(); if (unreadCount === 0) return; set((state) => { const { users, currentUser } = state; if (!currentUser || !users[currentUser]) return state; const user = users[currentUser]; const readTransactions = (user.transactions || []).map(tx => ({ ...tx, read: true })); const readAlerts = (user.alerts || []).map(alert => ({ ...alert, read: true })); return { users: { ...users, [currentUser]: { ...user, transactions: readTransactions, alerts: readAlerts } } }; }); },
// getTransactionById: (transactionId) => { const { users, currentUser } = get(); if (!currentUser) return null; return users[currentUser]?.transactions.find(tx => tx.id === transactionId); },
// getTodaySpending: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; return users[currentUser].transactions.filter(tx => tx.type === 'sent' && isToday(new Date(tx.date))).reduce((sum, tx) => sum + tx.amount, 0); },
// getAiAnswer: (questionKey) => { const { users, currentUser } = get(); const user = users[currentUser]; if (!user) return "Please log in to use the assistant."; const { transactions } = user; const fallbackName = "an unknown contact"; switch (questionKey) { case 'LARGEST_EXPENSE': { const sentThisMonth = transactions.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date))); if (sentThisMonth.length === 0) return "You have no expenses this month."; const largestTx = sentThisMonth.reduce((max, tx) => tx.amount > max.amount ? tx : max); const contact = get().getContactById(largestTx.contactId); const contactName = contact ? contact.name : fallbackName; return `Your largest expense this month was ${largestTx.amount.toLocaleString()} NTD$ for "${largestTx.note}" paid to ${contactName}.`; } case 'FOOD_TOTAL': { const foodTotal = transactions.filter(tx => tx.category === 'Food & Drink' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0); if (foodTotal === 0) return "You haven't spent any money on food and drinks yet."; return `You have spent a total of ${foodTotal.toLocaleString()} NTD$ on food and drinks.`; } case 'LAST_5_TX': { if (transactions.length === 0) return "You have no transactions yet."; const last5 = transactions.slice(0, 5); const formattedList = last5.map(tx => { const contact = get().getContactById(tx.contactId); const contactName = contact ? contact.name : fallbackName; const type = tx.type === 'sent' ? 'Sent' : 'Received'; const date = format(new Date(tx.date), 'MMM d'); return `\n- ${type} ${tx.amount.toLocaleString()} NTD$ ${tx.type === 'sent' ? 'to' : 'from'} ${contactName} on ${date}.`; }).join(''); return `Here are your last 5 transactions:${formattedList}`; } default: return "I'm sorry, I can't answer that question yet."; } },
// }),
// {
// name: 'user-multi-storage',
// storage: createJSONStorage(() => AsyncStorage),
// onRehydrateStorage: () => (state) => {
//  if (state) {
//  state.setInitialized();
//  }
// },
// }
// )
// );

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import initialData from '../data/multiUserData.json';
import userDirectory from '../data/userDirectory.json';
import { isToday, isThisMonth, format } from 'date-fns';
import { scheduleLocalNotification } from '../services/notificationService';
import { Alert } from 'react-native';
import { router } from 'expo-router';

const TAIWAN_BANKS = ['CTBC Bank', 'E.Sun Bank', 'Cathay United Bank', 'Fubon Bank', 'Bank of Taiwan', 'Mega Bank', 'First Bank', 'Chang Hwa Bank', 'Hua Nan Bank', 'Land Bank of Taiwan'];

for (const key in initialData) {
 const user = initialData[key];
 user.pendingNotifications = user.pendingNotifications || [];
 user.guardianRequests = user.guardianRequests || [];
 user.alerts = user.alerts || [];
 user.cards = user.cards || [];
 user.contacts = user.contacts || [];
 user.transactions = user.transactions || [];
 if (user.guardian === undefined) {
  user.guardian = { id: null, status: 'none' };
 }
}

export const useUserStore = create(
persist(
(set, get) => ({
 currentUser: null,
 users: initialData,
 isInitialized: false,
 setInitialized: () => set({ isInitialized: true }),
 login: (userId) => { if (get().users[userId]) { set({ currentUser: userId }); return true; } return false; },
 logout: () => set({ currentUser: null }),
 _resetState: () => {
  const pristineInitialData = JSON.parse(JSON.stringify(initialData));
  set({ users: pristineInitialData, currentUser: null });
  console.log("APP STATE HAS BEEN FORCE RESET!");
 },

 addTransaction: (transaction) => {
  set((state) => {
   const { users, currentUser } = state;
   if (!currentUser) return state;

   const txWithRead = { ...transaction, id: transaction.id || `txn_${Date.now()}`, date: new Date().toISOString(), read: false };

   let updatedUsers = { ...users };
   const sender = users[currentUser];

   if (txWithRead.type === 'top-up' || (txWithRead.type === 'received' && (txWithRead.contactId === 'system_topup' || txWithRead.contactId === 'store_topup'))) {
    const updatedUser = { ...sender, balance: sender.balance + txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };
    scheduleLocalNotification({ title: "💰 Top Up Successful!", body: `You added ${txWithRead.amount.toLocaleString()} NTD$ to your balance.` });
    return { users: { ...users, [currentUser]: updatedUser } };
   }

   const contactInfo = get().getContactById(txWithRead.contactId);
   if (!contactInfo) { console.error("Contact info not found for ID:", txWithRead.contactId); return state; }

   updatedUsers[currentUser] = { ...sender, balance: sender.balance - txWithRead.amount, transactions: [txWithRead, ...sender.transactions] };

   const receiverIsInternalUser = !!users[txWithRead.contactId];
   if (receiverIsInternalUser) {
    const receiver = users[txWithRead.contactId];
    const receiverNotification = { title: "✅ Money Received!", body: `You received ${txWithRead.amount.toLocaleString()} NTD$ from ${sender.name}.` };
    const receiverTx = { id: `txn_${Date.now()}_received`, type: 'received', contactId: currentUser, amount: txWithRead.amount, date: txWithRead.date, note: txWithRead.note, category: 'Transfer In', read: false };
    updatedUsers[txWithRead.contactId] = { ...receiver, balance: receiver.balance + txWithRead.amount, transactions: [receiverTx, ...receiver.transactions], pendingNotifications: [...(receiver.pendingNotifications || []), receiverNotification] };
   }

   if (sender.guardian && sender.guardian.status === 'approved' && sender.guardian.id) {
    const guardian = users[sender.guardian.id];
    const limitTrigger = sender.dailyLimit * 0.5;
    if (guardian && txWithRead.amount >= limitTrigger) {
     const alertMessage = `ALERT: A large transaction of ${txWithRead.amount.toLocaleString()} NTD$ was made from ${sender.name}'s account.`;
     const newAlert = { id: `alert_${Date.now()}`, message: alertMessage, date: new Date().toISOString(), read: false };
     const guardianUser = updatedUsers[sender.guardian.id] || users[sender.guardian.id];
     const guardianNotification = { title: "Guardian Alert 🛡️", body: alertMessage };
     
     updatedUsers[sender.guardian.id] = {
      ...guardianUser,
      alerts: [...(guardianUser.alerts || []), newAlert],
      pendingNotifications: [...(guardianUser.pendingNotifications || []), guardianNotification]
     };
    }
   }

   scheduleLocalNotification({ title: "💸 Money Sent!", body: `You sent ${txWithRead.amount.toLocaleString()} NTD$ to ${contactInfo.name}.` });
   return { users: updatedUsers };
   });
 },

 addContact: (contact, finalName) => {
   set((state) => {
    const { currentUser, users } = state;
    if (!currentUser) return state;
    const user = users[currentUser];
    if (user.contacts.some(c => c.id === contact.id)) {
     Alert.alert("Contact Exists", `${finalName} is already in your contact list.`);
     return state;
    }

    const newPersonalContact = {
     id: contact.id,
     name: finalName,
     isPinned: false
    };

    return {
     users: {
      ...users,
      [currentUser]: { ...user, contacts: [...user.contacts, newPersonalContact] }
     }
    };
   });
 },

 getUserOrMerchantById: (id) => {
   const { users } = get();
   if (users[id]) {
    return users[id];
   }
   const fromDirectory = userDirectory.find(u => u.id === id);
   return fromDirectory || null;
 },
 
 getContactById: (contactId) => {
   const { users, currentUser } = get();
   if (!currentUser || !users[currentUser]) return null;
   const user = users[currentUser];
 
   if (contactId === 'system_topup') return { id: 'system_topup', name: 'Top Up from Card', initials: 'TU', profilePicture: null, color: '#D1FAE5', textColor: '#065F46' };
   if (contactId === 'store_topup') return { id: 'store_topup', name: 'Top Up at Store', initials: 'TU', profilePicture: null, color: '#D1FAE5', textColor: '#065F46' };
 
   const personalContact = user.contacts.find(c => c.id === contactId);
   const globalData = get().getUserOrMerchantById(contactId);

   if (!globalData) {
    return personalContact || null;
   }
 
   if (personalContact) {
    return {
     ...globalData,
     ...personalContact,
    };
   }
 
   return globalData;
 },

 getAiAnswer: (questionKey) => {
    const { users, currentUser } = get();
    const user = users[currentUser];
    if (!user) return "Please log in to use the assistant.";
    const { transactions } = user;
    const fallbackName = "an unknown contact";

    switch (questionKey) {
        case 'LARGEST_EXPENSE': {
            const sentThisMonth = transactions.filter(tx => tx.type === 'sent' && isThisMonth(new Date(tx.date)));
            if (sentThisMonth.length === 0) return "You have no expenses this month.";
            const largestTx = sentThisMonth.reduce((max, tx) => tx.amount > max.amount ? tx : max);
            const contact = get().getContactById(largestTx.contactId);
            const contactName = contact ? contact.name : fallbackName;
            return `Your largest expense this month was ${largestTx.amount.toLocaleString()} NTD$ for "${largestTx.note}" paid to ${contactName}.`;
        }
        case 'FOOD_TOTAL': {
            const total = transactions.filter(tx => tx.category === 'Food & Drink' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0);
            if (total === 0) return "You haven't spent any money on food and drinks yet.";
            return `You have spent a total of ${total.toLocaleString()} NTD$ on food and drinks.`;
        }
        case 'SHOPPING_TOTAL': {
            const total = transactions.filter(tx => tx.category === 'Shopping' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0);
            if (total === 0) return "You haven't spent any money on shopping yet.";
            return `You have spent a total of ${total.toLocaleString()} NTD$ on shopping.`;
        }
        case 'TRANSPORT_TOTAL': {
            const total = transactions.filter(tx => tx.category === 'Transport' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0);
            if (total === 0) return "You haven't spent any money on transport yet.";
            return `You have spent a total of ${total.toLocaleString()} NTD$ on transport.`;
        }
        case 'TRANSFER_TOTAL': {
            const total = transactions.filter(tx => tx.category === 'Transfer' && tx.type === 'sent').reduce((sum, tx) => sum + tx.amount, 0);
            if (total === 0) return "You haven't made any transfers yet.";
            return `You have sent a total of ${total.toLocaleString()} NTD$ in transfers.`;
        }
        case 'LAST_5_TX': {
            if (transactions.length === 0) return "You have no transactions yet.";
            const last5 = transactions.slice(0, 5);
            const formattedList = last5.map(tx => {
                const contact = get().getContactById(tx.contactId);
                const contactName = contact ? contact.name : fallbackName;
                const type = tx.type === 'sent' ? 'Sent' : 'Received';
                const date = format(new Date(tx.date), 'MMM d');
                return `\n- ${type} ${tx.amount.toLocaleString()} NTD$ ${tx.type === 'sent' ? 'to' : 'from'} ${contactName} on ${date}.`;
            }).join('');
            return `Here are your last 5 transactions:${formattedList}`;
        }
        default:
            return "I'm sorry, I can't answer that question yet.";
    }
},

 requestGuardian: (guardianId) => { set((state) => { const { currentUser, users } = state; const sender = users[currentUser]; const guardian = users[guardianId]; if (!guardian) { Alert.alert("Invalid Contact", "This contact is not a registered user and cannot be assigned as a guardian."); return state; } if (!sender || guardianId === currentUser) { Alert.alert("Invalid Selection", "You cannot select yourself as a guardian."); return state; } if (guardian.guardianRequests?.some(req => req.fromId === currentUser)) { Alert.alert("Request Already Sent", `You have already sent a guardian request to ${guardian.name}.`); return state; } const updatedUsers = { ...users, [currentUser]: { ...sender, guardian: { id: guardianId, status: 'pending' } }, [guardianId]: { ...guardian, guardianRequests: [...(guardian.guardianRequests || []), { fromId: currentUser, fromName: sender.name }] } }; Alert.alert("Request Sent", `Your guardian request has been sent to ${guardian.name}.`, [{ text: "OK", onPress: () => router.back() }]); return { users: updatedUsers }; }); },
 stopGuarding: (wardId) => { set((state) => { const { currentUser, users } = state; const ward = users[wardId]; if (!ward || !currentUser || ward.guardian?.id !== currentUser) { Alert.alert("Error", "Unable to stop guarding this user."); return state; } const updatedWard = { ...ward, guardian: { id: null, status: 'none' } }; return { users: { ...users, [wardId]: updatedWard } }; }); },
 respondToGuardianRequest: (requesterId, response) => { set((state) => { const { currentUser, users } = state; const guardian = users[currentUser]; const requester = users[requesterId]; if (!guardian || !requester) return state; const updatedRequester = { ...requester, guardian: { ...requester.guardian, status: response === 'approved' ? 'approved' : 'none', id: response === 'approved' ? currentUser : null } }; const updatedGuardian = { ...guardian, guardianRequests: guardian.guardianRequests.filter(req => req.fromId !== requesterId) }; return { users: { ...users, [requesterId]: updatedRequester, [currentUser]: updatedGuardian } }; }); },
 removeGuardian: () => { set((state) => { const { currentUser, users } = state; const user = users[currentUser]; if (!user || !user.guardian || user.guardian.status === 'none') return state; return { users: { ...users, [currentUser]: { ...user, guardian: { id: null, status: 'none' } } } }; }); },
 clearPendingNotifications: (userId) => { set((state) => { if (!state.users[userId]) return state; return { users: { ...state.users, [userId]: { ...state.users[userId], pendingNotifications: [] } } } }); },
 setHasSeenTutorial: () => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], hasSeenTutorial: true } } } }); },
 updateProfilePicture: (url) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], profilePicture: url } } } }); },
 setDailyLimit: (limit) => { set((state) => { const { currentUser } = state; if (!currentUser) return state; return { users: { ...state.users, [currentUser]: { ...state.users[currentUser], dailyLimit: limit } } } }); },
 addCard: (newCard) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const randomBank = TAIWAN_BANKS[Math.floor(Math.random() * TAIWAN_BANKS.length)]; const cardWithBank = { ...newCard, bank: randomBank }; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, cards: [...user.cards, cardWithBank] } } }; }); },
 deleteCard: (cardId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedCards = user.cards.filter(card => card.id !== cardId); return { users: { ...users, [currentUser]: { ...user, cards: updatedCards } } }; }); },
 deleteContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; return { users: { ...users, [currentUser]: { ...user, contacts: user.contacts.filter(c => c.id !== contactId) } } }; }); },
 updateContactName: (contactId, newName) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, name: newName } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
 updateTransactionCategory: (transactionId, category) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedTransactions = user.transactions.map(tx => tx.id === transactionId ? { ...tx, category } : tx); return { users: { ...users, [currentUser]: { ...user, transactions: updatedTransactions } } }; }); },
 togglePinContact: (contactId) => { set((state) => { const { currentUser, users } = state; if (!currentUser) return state; const user = users[currentUser]; const updatedContacts = user.contacts.map(c => c.id === contactId ? { ...c, isPinned: !c.isPinned } : c); return { users: { ...users, [currentUser]: { ...user, contacts: updatedContacts } } }; }); },
 getUnreadCount: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; const user = users[currentUser]; const unreadTransactions = (user.transactions || []).filter(tx => tx.read === false).length; const unreadAlerts = (user.alerts || []).filter(alert => alert.read === false).length; return unreadTransactions + unreadAlerts; },
 markAllAsRead: () => { const unreadCount = get().getUnreadCount(); if (unreadCount === 0) return; set((state) => { const { users, currentUser } = state; if (!currentUser || !users[currentUser]) return state; const user = users[currentUser]; const readTransactions = (user.transactions || []).map(tx => ({ ...tx, read: true })); const readAlerts = (user.alerts || []).map(alert => ({ ...alert, read: true })); return { users: { ...users, [currentUser]: { ...user, transactions: readTransactions, alerts: readAlerts } } }; }); },
 getTransactionById: (transactionId) => { const { users, currentUser } = get(); if (!currentUser) return null; return users[currentUser]?.transactions.find(tx => tx.id === transactionId); },
 getTodaySpending: () => { const { users, currentUser } = get(); if (!currentUser || !users[currentUser]) return 0; return users[currentUser].transactions.filter(tx => tx.type === 'sent' && isToday(new Date(tx.date))).reduce((sum, tx) => sum + tx.amount, 0); },
}),
{
 name: 'user-multi-storage',
 storage: createJSONStorage(() => AsyncStorage),
 onRehydrateStorage: () => (state) => {
  if (state) {
   state.setInitialized();
  }
 },
}
)
);