

// FILE: app/tutorial.js
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useUserStore } from '../store/useUserStore'; // <-- PERBAIKAN DI SINI
import useAudioFeedback from '../hooks/useAudioFeedback';

const tutorialSteps = [
  {
    title: 'Welcome to Anxin!',
    description: 'This is your Home screen. You can see your balance and access main features from here.',
    image: require('../assets/images/tutorial/step1.png'),
  },
  {
    title: 'Quick Actions',
    description: 'Use these large buttons for common tasks like paying with a QR code or sending money to family.',
    image: require('../assets/images/tutorial/step2.png'),
  },
  {
    title: 'Transaction History',
    description: 'Tap the "History" tab at the bottom to see a record of all your past transactions.',
    image: require('../assets/images/tutorial/step3.png'),
  },
  {
    title: 'You are all set!',
    description: 'If you ever need help, just look for the "Need help?" button on the Home screen to see this guide again.',
    image: require('../assets/images/tutorial/step4.png'),
  },
];

export default function TutorialScreen() {
  const [step, setStep] = React.useState(0);
  const { setHasSeenTutorial } = useUserStore();
  const { playClickSound } = useAudioFeedback();

  const handleNext = () => {
    playClickSound();
    if (step < tutorialSteps.length - 1) {
      setStep(step + 1);
    } else {
      setHasSeenTutorial();
      router.back();
    }
  };

  const handleBack = () => {
    playClickSound();
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const currentStep = tutorialSteps[step];
  const isLastStep = step === tutorialSteps.length - 1;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image source={currentStep.image} style={styles.image} resizeMode="contain" />
        <Text style={styles.title}>{currentStep.title}</Text>
        <Text style={styles.description}>{currentStep.description}</Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.dotsContainer}>
          {tutorialSteps.map((_, index) => (
            <View key={index} style={[styles.dot, index === step ? styles.activeDot : {}]} />
          ))}
        </View>

        <View style={styles.buttonContainer}>
          {step > 0 && !isLastStep && (
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>{isLastStep ? 'Finish' : 'Next'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  image: {
    width: '100%',
    height: '60%',
    marginBottom: 24,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 28,
    color: Colors.text_primary,
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontFamily: 'Inter_500Medium',
    fontSize: 18,
    color: Colors.text_secondary,
    textAlign: 'center',
    lineHeight: 28,
  },
  footer: {
    padding: 24,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.secondary,
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: Colors.primary,
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  backButton: {
    flex: 1,
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: Colors.card_bg,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginRight: 10,
  },
  backButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 18,
    color: Colors.text_primary,
  },
  nextButton: {
    flex: 2,
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: Colors.primary,
  },
  nextButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 18,
    color: Colors.text_on_dark,
  },
});