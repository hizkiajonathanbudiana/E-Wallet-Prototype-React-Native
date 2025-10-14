

// // // FILE: app/(auth)/verify.js
// // import React, { useEffect } from 'react';
// // import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
// // import { Colors } from '../../constants/Colors';
// // import { router, useLocalSearchParams } from 'expo-router';
// // import * as LocalAuthentication from 'expo-local-authentication';
// // import { useUserStore } from '../../store/useUserStore'; // <-- Ganti import di sini
// // import { LinearGradient } from 'expo-linear-gradient';
// // import { useAuth } from '../../context/AuthContext';
// // import Svg, { Path } from 'react-native-svg';

// // const FaceIdIcon = () => (
// //   <Svg width="80" height="80" viewBox="0 0 24 24" fill="none">
// //     <Path d="M4 8V6C4 4.89543 4.89543 4 6 4H8" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
// //     <Path d="M16 4H18C19.1046 4 20 4.89543 20 6V8" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
// //     <Path d="M4 16V18C4 19.1046 4.89543 20 6 20H8" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
// //     <Path d="M16 20H18C19.1046 20 20 19.1046 20 18V16" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
// //     <Path d="M9 10H9.01" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
// //     <Path d="M15 10H15.01" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
// //     <Path d="M10 15C10.5 16 11.5 16.5 12 16.5C12.5 16.5 13.5 16 14 15" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round"/>
// //   </Svg>
// // );

// // export default function BiometricVerifyScreen() {
// //     const { login } = useAuth();
// //     const { users } = useUserStore(); // <-- Panggil seperti ini
// //     const params = useLocalSearchParams();
// //     const user = users[params.userId];

// //     useEffect(() => {
// //         if (user) {
// //             handleBiometricAuth();
// //         }
// //     }, [user]);

// //     const handleBiometricAuth = async () => {
// //         const isEnrolled = await LocalAuthentication.isEnrolledAsync();
// //         if (!isEnrolled) {
// //             return router.replace({ pathname: '/pin', params: { action: 'login', userId: params.userId } });
// //         }
        
// //         const result = await LocalAuthentication.authenticateAsync({
// //             promptMessage: `Login to ${user.name}'s account`,
// //             disableDeviceFallback: true,
// //         });

// //         if (result.success) {
// //             login(params.userId);
// //             router.replace('/resolving-auth');
// //         } else {
// //             router.replace({ pathname: '/pin', params: { action: 'login', userId: params.userId } });
// //         }
// //     };
    
// //     if (!user) {
// //         return null;
// //     }

// //     return (
// //         <LinearGradient colors={Colors.gradient_secondary} style={styles.container}>
// //             <SafeAreaView style={styles.content}>
// //                 <View style={styles.topSection}>
// //                     <Text style={styles.title}>Welcome, {user.name}.</Text>
// //                 </View>
// //                 <View style={styles.middleSection}>
// //                     <View style={styles.iconContainer}>
// //                         <FaceIdIcon />
// //                     </View>
// //                 </View>
// //                 <View style={styles.bottomSection}>
// //                     <Text style={styles.subtitle}>Use Face ID to confirm it's you.</Text>
// //                 </View>
// //             </SafeAreaView>
// //         </LinearGradient>
// //     );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1 },
// //   content: { flex: 1, justifyContent: 'space-between', alignItems: 'center', paddingVertical: 40 },
// //   topSection: { flex: 1, justifyContent: 'center' },
// //   middleSection: { flex: 2, justifyContent: 'center' },
// //   bottomSection: { flex: 1, justifyContent: 'center' },
// //   title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.text_on_dark },
// //   iconContainer: { width: 150, height: 150, borderRadius: 32, backgroundColor: 'rgba(255, 255, 255, 0.15)', justifyContent: 'center', alignItems: 'center' },
// //   subtitle: { fontFamily: 'Inter_500Medium', fontSize: 22, color: Colors.text_on_dark, textAlign: 'center', lineHeight: 32, paddingHorizontal: 20 },
// // });

// // FILE: app/(auth)/verify.js
// import React, { useEffect } from 'react';
// import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
// import { Colors } from '../../constants/Colors';
// import { router, useLocalSearchParams } from 'expo-router';
// import * as LocalAuthentication from 'expo-local-authentication';
// import { useUserStore } from '../../store/useUserStore';
// import { LinearGradient } from 'expo-linear-gradient';
// import { useAuth } from '../../context/AuthContext';
// import Svg, { Path } from 'react-native-svg';

// const FaceIdIcon = () => (
//   <Svg width="80" height="80" viewBox="0 0 24 24" fill="none">
//     <Path d="M4 8V6C4 4.89543 4.89543 4 6 4H8" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//     <Path d="M16 4H18C19.1046 4 20 4.89543 20 6V8" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//     <Path d="M4 16V18C4 19.1046 4.89543 20 6 20H8" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//     <Path d="M16 20H18C19.1046 20 20 19.1046 20 18V16" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//     <Path d="M9 10H9.01" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//     <Path d="M15 10H15.01" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//     <Path d="M10 15C10.5 16 11.5 16.5 12 16.5C12.5 16.5 13.5 16 14 15" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round"/>
//   </Svg>
// );

// export default function BiometricVerifyScreen() {
//     const { login } = useAuth();
//     const { users } = useUserStore();
//     const params = useLocalSearchParams();
//     const user = users[params.userId];

//     useEffect(() => {
//         if (user) {
//             handleBiometricAuth();
//         }
//     }, [user]);

//     const handleBiometricAuth = async () => {
//         const isEnrolled = await LocalAuthentication.isEnrolledAsync();
//         if (!isEnrolled) {
//             return router.replace({ pathname: '/pin', params: { action: 'login', userId: params.userId } });
//         }
        
//         const result = await LocalAuthentication.authenticateAsync({
//             promptMessage: `Login to ${user.name}'s account`,
//             disableDeviceFallback: true,
//         });

//         if (result.success) {
//             login(params.userId);
//         } else {
//             router.replace({ pathname: '/pin', params: { action: 'login', userId: params.userId } });
//         }
//     };
    
//     if (!user) {
//         return null;
//     }

//     return (
//         <LinearGradient colors={Colors.gradient_secondary} style={styles.container}>
//             <SafeAreaView style={styles.content}>
//                 <View style={styles.topSection}>
//                     <Text style={styles.title}>Welcome, {user.name}.</Text>
//                 </View>
//                 <View style={styles.middleSection}>
//                     <View style={styles.iconContainer}>
//                         <FaceIdIcon />
//                     </View>
//                 </View>
//                 <View style={styles.bottomSection}>
//                     <Text style={styles.subtitle}>Use Face ID to confirm it's you.</Text>
//                 </View>
//             </SafeAreaView>
//         </LinearGradient>
//     );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   content: { flex: 1, justifyContent: 'space-between', alignItems: 'center', paddingVertical: 40 },
//   topSection: { flex: 1, justifyContent: 'center' },
//   middleSection: { flex: 2, justifyContent: 'center' },
//   bottomSection: { flex: 1, justifyContent: 'center' },
//   title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.text_on_dark },
//   iconContainer: { width: 150, height: 150, borderRadius: 32, backgroundColor: 'rgba(255, 255, 255, 0.15)', justifyContent: 'center', alignItems: 'center' },
//   subtitle: { fontFamily: 'Inter_500Medium', fontSize: 22, color: Colors.text_on_dark, textAlign: 'center', lineHeight: 32, paddingHorizontal: 20 },
// });

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { Colors } from '../../constants/Colors';
import { router, useLocalSearchParams } from 'expo-router';
import * as LocalAuthentication from 'expo-local-authentication';
import { useUserStore } from '../../store/useUserStore';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import Svg, { Path } from 'react-native-svg';

const FaceIdIcon = () => (
 <Svg width="80" height="80" viewBox="0 0 24 24" fill="none">
  <Path d="M4 8V6C4 4.89543 4.89543 4 6 4H8" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  <Path d="M16 4H18C19.1046 4 20 4.89543 20 6V8" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  <Path d="M4 16V18C4 19.1046 4.89543 20 6 20H8" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  <Path d="M16 20H18C19.1046 20 20 19.1046 20 18V16" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  <Path d="M9 10H9.01" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  <Path d="M15 10H15.01" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  <Path d="M10 15C10.5 16 11.5 16.5 12 16.5C12.5 16.5 13.5 16 14 15" stroke={Colors.text_on_dark} strokeWidth="1.5" strokeLinecap="round"/>
 </Svg>
);

export default function BiometricVerifyScreen() {
  const { login } = useAuth();
  const { users } = useUserStore();
  const params = useLocalSearchParams();
  const user = users[params.userId];

  useEffect(() => {
    if (user) {
      handleBiometricAuth();
    }
  }, [user]);

  const handleBiometricAuth = async () => {
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    if (!isEnrolled) {
      return router.replace({ pathname: '/pin', params: { action: 'login', userId: params.userId } });
    }
    
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: `Login to ${user.name}'s account`,
      disableDeviceFallback: true,
    });

    if (result.success) {
      login(params.userId);
    } else {
      router.replace({ pathname: '/pin', params: { action: 'login', userId: params.userId } });
    }
  };
  
  if (!user) {
    return null;
  }

  return (
    <LinearGradient colors={Colors.gradient_secondary} style={styles.container}>
      <SafeAreaView style={{flex: 1}}>
        <View style={styles.content}>
          <View style={styles.topSection}>
            <Text style={styles.title}>Welcome, {user.name}.</Text>
          </View>
          <View style={styles.middleSection}>
            <View style={styles.iconContainer}>
              <FaceIdIcon />
            </View>
          </View>
          <View style={styles.bottomSection}>
            <Text style={styles.subtitle}>Use Face ID to confirm it's you.</Text>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
 container: { flex: 1 },
 content: { flex: 1, justifyContent: 'space-between', alignItems: 'center', paddingVertical: 20 },
 topSection: { flex: 1, justifyContent: 'flex-end', paddingBottom: 20 },
 middleSection: { flex: 2, justifyContent: 'center' },
 bottomSection: { flex: 1, justifyContent: 'flex-start', paddingTop: 20 },
 title: { fontFamily: 'Inter_700Bold', fontSize: 32, color: Colors.text_on_dark, textAlign: 'center' },
 iconContainer: { width: 150, height: 150, borderRadius: 32, backgroundColor: 'rgba(255, 255, 255, 0.15)', justifyContent: 'center', alignItems: 'center' },
 subtitle: { fontFamily: 'Inter_500Medium', fontSize: 22, color: Colors.text_on_dark, textAlign: 'center', lineHeight: 32, paddingHorizontal: 20 },
});