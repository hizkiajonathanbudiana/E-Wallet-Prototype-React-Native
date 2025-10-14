import { useEffect, useRef } from 'react';
import { Audio } from 'expo-av';

export default function useAudioFeedback() {
  const clickSound = useRef(new Audio.Sound());
  const successSound = useRef(new Audio.Sound());
  const errorSound = useRef(new Audio.Sound());

  useEffect(() => {
    const loadSounds = async () => {
      try {
        await clickSound.current.loadAsync(require('../assets/sounds/click.mp3'));
        await successSound.current.loadAsync(require('../assets/sounds/success.mp3'));
        await errorSound.current.loadAsync(require('../assets/sounds/error.mp3'));
      } catch (error) {
        console.log("Failed to load sounds", error);
      }
    };
    loadSounds();

    return () => {
      clickSound.current.unloadAsync();
      successSound.current.unloadAsync();
      errorSound.current.unloadAsync();
    };
  }, []);

  const playSound = async (soundObject) => {
    try {
      await soundObject.current.replayAsync();
    } catch (error) {
       console.log("Failed to play sound", error);
    }
  };

  const playClickSound = () => playSound(clickSound);
  const playSuccessSound = () => playSound(successSound);
  const playErrorSound = () => playSound(errorSound);

  return { playClickSound, playSuccessSound, playErrorSound };
}