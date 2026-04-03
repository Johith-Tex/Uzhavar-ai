// src/contexts/AppContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { signInAnon, onAuthChange, saveChatMessage, getChatHistory, logSession } from '../services/firebase';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [language, setLanguage] = useState(() => localStorage.getItem('uzhavar_lang') || 'ta');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListeningGlobal, setIsListeningGlobal] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(() => {
    const saved = localStorage.getItem('uzhavar_autospeak');
    return saved !== null ? saved === 'true' : true; // ON by default
  });
  const [voiceMode, setVoiceMode] = useState(false); // Full voice-first mode
  const [weatherData, setWeatherData] = useState(null);
  const [sessionStart] = useState(Date.now());

  useEffect(() => {
    const unsub = onAuthChange(async (u) => {
      if (u) {
        setUser(u);
        const history = await getChatHistory(u.uid, 30);
        if (history.length > 0) setMessages(history);
      } else {
        try { await signInAnon(); } catch (err) { console.warn('Auth failed, offline mode'); }
      }
    });
    return unsub;
  }, []);

  const changeLanguage = useCallback((lang) => {
    setLanguage(lang);
    localStorage.setItem('uzhavar_lang', lang);
  }, []);

  const toggleAutoSpeak = useCallback(() => {
    setAutoSpeak(prev => {
      const next = !prev;
      localStorage.setItem('uzhavar_autospeak', String(next));
      return next;
    });
  }, []);

  const addMessage = useCallback(async (msg) => {
    const newMsg = {
      id: Date.now().toString(),
      ...msg,
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, newMsg]);
    if (user) saveChatMessage(user.uid, newMsg);
    return newMsg;
  }, [user]);

  const clearMessages = useCallback(() => setMessages([]), []);

  useEffect(() => {
    return () => {
      if (user) {
        logSession(user.uid, {
          duration: Date.now() - sessionStart,
          messageCount: messages.length,
          language,
        });
      }
    };
  }, [user, messages.length, language, sessionStart]);

  return (
    <AppContext.Provider value={{
      user, language, changeLanguage,
      messages, addMessage, clearMessages,
      isLoading, setIsLoading,
      isSpeaking, setIsSpeaking,
      isListeningGlobal, setIsListeningGlobal,
      autoSpeak, toggleAutoSpeak,
      voiceMode, setVoiceMode,
      weatherData, setWeatherData,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};
