// src/hooks/useFakeVoice.js
// Orb press → "listening" shimmer (2s) → shows a random Tamil farming TIP
// (not a question) as scrolling text → calls Sarvam TTS to speak it aloud.
// No actual mic is used. Purely demo-safe.

import { useState, useRef, useCallback } from 'react';
import { speaker } from '../services/voice';

// ── Tamil farming TIPS pool (statements, not questions) ──────────────────────
const FARMING_TIPS = [
  'நெல் பயிருக்கு வாரம் இருமுறை தண்ணீர் பாய்ச்சுவது நல்லது.',
  'மண்ணில் உயிர் உரம் சேர்த்தால் பயிர் வளர்ச்சி இரட்டிப்பாகும்.',
  'காலை நேரத்தில் மருந்து தெளிப்பது பூச்சிகளை விரட்ட உதவும்.',
  'தென்னை மட்டையை உரமாக மாற்றி மண்ணில் கலைக்கலாம்.',
  'வேம்பு எண்ணெய் கரைசல் இயற்கையான பூச்சிவிரட்டியாகும்.',
  'பயிர் சுழற்சி முறையில் மண் வளம் நீண்ட காலம் நீடிக்கும்.',
  'மழை நீரை சேமித்து கோடையில் பாசனத்திற்கு பயன்படுத்தலாம்.',
  'இலை வழி தெளிப்பு உரம் விரைவான வளர்ச்சி தரும்.',
  'பசுந்தாள் உரம் போட்டால் மண்ணில் நைட்ரஜன் அதிகரிக்கும்.',
  'சொட்டு நீர் பாசனம் தண்ணீர் வீண் ஆவதை தடுக்கும்.',
  'அறுவடைக்கு பிறகு வயலை உழுவது அடுத்த பயிருக்கு நல்லது.',
  'கோழி எரு சிறந்த இயற்கை உரமாக பயன்படுகிறது.',
  'பயிர் நடும் முன் மண் சோதனை செய்வது அவசியம்.',
  'சூரிய ஒளி நன்றாக கிடைக்கும்படி பயிர்களை நடவேண்டும்.',
  'வேர்க்கடலைக்கு சரியான நேரத்தில் கால்சியம் உரம் தேவை.',
];

// Fisher-Yates shuffle
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function useFakeVoice() {
  const [isListening, setIsListening]   = useState(false);
  const [displayText, setDisplayText]   = useState('');   // tip shown in transcript bubble
  const poolRef  = useRef(shuffle(FARMING_TIPS));
  const indexRef = useRef(0);
  const timersRef = useRef([]);

  const clearAll = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    speaker.stop(); // stop any in-progress TTS
  };

  const nextTip = () => {
    if (indexRef.current >= poolRef.current.length) {
      poolRef.current = shuffle(FARMING_TIPS);
      indexRef.current = 0;
    }
    return poolRef.current[indexRef.current++];
  };

  const startFakeListening = useCallback(() => {
    if (isListening) return;
    clearAll();

    const tip = nextTip();
    setIsListening(true);
    setDisplayText('');

    // ── Phase 1: 2 s of "listening" silence ─────────────────────────────────
    const t1 = setTimeout(() => {

      // ── Phase 2: scroll tip in letter-by-letter (55 ms / char) ──────────
      let i = 0;
      const typeNext = () => {
        i++;
        setDisplayText(tip.slice(0, i));
        if (i < tip.length) {
          timersRef.current.push(setTimeout(typeNext, 55));
        } else {
          // ── Phase 3: full tip visible → speak via Sarvam TTS ────────────
          speaker.speak(
            tip,
            'ta',                          // always Tamil
            () => {},                       // onStart
            () => {                         // onEnd → clear after audio finishes
              setIsListening(false);
              setDisplayText('');
            },
            () => {                         // onError → still clear
              setIsListening(false);
              setDisplayText('');
            }
          );
        }
      };
      typeNext();

    }, 2000);

    timersRef.current.push(t1);

    // Hard safety stop at 30 s
    timersRef.current.push(setTimeout(() => {
      speaker.stop();
      setIsListening(false);
      setDisplayText('');
    }, 30000));

  }, [isListening]);

  const stopFakeListening = useCallback(() => {
    clearAll();
    setIsListening(false);
    setDisplayText('');
  }, []);

  return { isListening, displayText, startFakeListening, stopFakeListening };
}
