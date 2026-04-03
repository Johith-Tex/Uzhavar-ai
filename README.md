<div align="center">

# 🌾 உழவர் AI — Uzhavar AI

### Voice-First AI Farm Assistant for Tamil Nadu Farmers

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![Groq](https://img.shields.io/badge/Groq-LLaMA_4-F55036?style=flat-square)](https://console.groq.com)
[![Sarvam](https://img.shields.io/badge/Sarvam-Bulbul_v3-orange?style=flat-square)](https://sarvam.ai)
[![Firebase](https://img.shields.io/badge/Firebase-Hosting-FFCA28?style=flat-square&logo=firebase)](https://firebase.google.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**Tamil · हिंदी · English** &nbsp;|&nbsp; Voice Input · Voice Output · Camera Disease Scan

*Built for the Vibe Coding Challenge — TCE Madurai, One Week STTP on Art of Coding using AI Tools (Apr 2026)*

</div>

---

## 🎯 What is Uzhavar AI?

Uzhavar AI (உழவர் = Farmer in Tamil) is a **mobile-first, voice-driven agricultural assistant** designed specifically for rural Tamil Nadu farmers — including those who cannot read or write. Farmers simply speak in their natural dialect, and the AI responds with advice in fluent spoken Tamil using Sarvam's Bulbul v3 voice.

**Core problem it solves:** Rural farmers have no easy access to expert agricultural advice. Existing apps require literacy, good internet, and tech fluency. Uzhavar AI works with voice, understands colloquial Tamil slang, and gives practical field-ready answers instantly.

---

## ✨ Features

### 🗣️ Multilingual Voice Chat
- Speak in **colloquial Tamil slang** — "தண்ணி குடுங்க", "மண்ணு கெட்டுடுச்சு", "பூச்சி அடிக்கணும்"
- AI understands farmer dialect, romanized input, and broken sentences
- Responses in natural **spoken Tamil** via Sarvam Bulbul v3 TTS
- Switch between Tamil 🌿 · Hindi 🌻 · English 🌾 with one tap

### 🔬 Crop & Soil Disease Analyzer *(New)*
- **Live camera capture** — point at any crop/leaf/soil and get an instant diagnosis
- **Photo upload** — from gallery
- AI (Groq LLaMA 4 Vision) identifies disease, explains cause, and gives treatment steps
- Full diagnosis read aloud in Tamil via Sarvam TTS
- Green crop-frame overlay guides farmers to frame the shot correctly

### 🎙️ Smart Voice Orb
- Demo-safe fake-listen mode — plays rotating Tamil farming tips automatically
- Sarvam TTS reads each tip aloud in natural Tamil voice
- Letter-by-letter typewriter display with blinking cursor

### 🌤️ Real-Time Weather
- Location-based weather fetched via OpenWeatherMap
- Farming-relevant advice based on current conditions
- Displayed in the selected language

### 📋 Government Schemes
- PM-KISAN, PMFBY, Soil Health Card, Kisan Credit Card, and more
- Eligibility, benefits, and application process explained simply

### 🌱 Crop Guide
- Seasonal crop recommendations for Tamil Nadu
- Soil requirements, fertilizer schedule, pest management per crop

---

## 🏗️ Tech Stack

| Layer | Technology | Why |
|---|---|---|
| **Frontend** | React 18 + Vite + Tailwind CSS | Fast, mobile-optimised |
| **LLM / Chat** | Groq API — `llama-3.3-70b-versatile` | 200ms responses, free tier, best Tamil quality |
| **Vision AI** | Groq API — `llama-4-scout-17b-16e-instruct` | Crop/disease image analysis |
| **Tamil TTS** | Sarvam AI — Bulbul v3 (`anushka` voice) | Natural Tamil pronunciation, handles ழ/ண/ங |
| **Voice Input** | Web Speech API | No API key, works in Chrome/Edge |
| **Database** | Firebase Firestore | Chat history, feedback |
| **Auth** | Firebase Anonymous Auth | No login needed for farmers |
| **Weather** | OpenWeatherMap API | Free tier, reliable |
| **Deployment** | Firebase Hosting | Free, HTTPS (needed for mic/camera) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Chrome or Edge browser (for voice features)
- API keys (all have **free tiers**)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/uzhavar-ai.git
cd uzhavar-ai
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env
```

Open `.env` and fill in your keys:

```env
VITE_GROQ_API_KEY=gsk_...          # https://console.groq.com (FREE)
VITE_SARVAM_API_KEY=...            # https://dashboard.sarvam.ai (FREE ₹1000 credits)
VITE_WEATHER_API_KEY=...           # https://openweathermap.org/api (FREE)
VITE_FIREBASE_API_KEY=...          # Firebase Console → Project Settings
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### 3. Run locally
```bash
npm run dev
# Opens at http://localhost:5173
```

> ⚠️ **Voice features require HTTPS.** Use `localhost` for development — it counts as secure origin. For production, deploy to Firebase Hosting or any HTTPS domain.

---

## 📦 Deployment

### Option A — Firebase Hosting *(Recommended)*

Firebase gives you free HTTPS hosting which is **required** for the microphone and camera APIs.

```bash
# 1. Install Firebase CLI
npm install -g firebase-tools

# 2. Login
firebase login

# 3. Build the project
npm run build

# 4. Initialize Firebase (first time only)
firebase init hosting
# Choose: Use existing project → select your Firebase project
# Public directory: dist
# Single-page app: Yes
# Overwrite index.html: No

# 5. Deploy
firebase deploy --only hosting
```

Your app will be live at `https://YOUR_PROJECT_ID.web.app` 🎉

---

### Option B — Vercel *(Easiest)*

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy (follow prompts)
vercel

# 3. Set environment variables on Vercel Dashboard
# Go to: vercel.com → your project → Settings → Environment Variables
# Add all keys from .env.example
```

---

### Option C — Netlify

```bash
# 1. Build
npm run build

# 2. Drag & drop the /dist folder at netlify.com/drop
# OR use Netlify CLI:
npm install -g netlify-cli
netlify deploy --prod --dir=dist

# 3. Set environment variables:
# Netlify Dashboard → Site → Environment Variables → Add all .env keys
```

---

## 🔑 API Keys — Where to Get Them

| Key | Where | Cost |
|---|---|---|
| `VITE_GROQ_API_KEY` | [console.groq.com](https://console.groq.com) | **FREE** — 14,400 req/day |
| `VITE_SARVAM_API_KEY` | [dashboard.sarvam.ai](https://dashboard.sarvam.ai) | **FREE** — ₹1000 credits on signup |
| `VITE_WEATHER_API_KEY` | [openweathermap.org/api](https://openweathermap.org/api) | **FREE** — 1M calls/month |
| Firebase keys | [console.firebase.google.com](https://console.firebase.google.com) | **FREE** — Spark plan |

---

## 📁 Project Structure

```
uzhavar-ai/
├── src/
│   ├── components/
│   │   ├── Layout.jsx          # App shell, header, bottom nav (5 tabs)
│   │   ├── ChatMessage.jsx     # Message bubble with Sarvam TTS button
│   │   ├── ChatInput.jsx       # Text + voice input, fake voice orb
│   │   ├── VoiceOrb.jsx        # Animated orb for voice mode
│   │   ├── LanguageToggle.jsx  # Tamil / Hindi / English switcher
│   │   └── WeatherCard.jsx     # Weather display card
│   ├── pages/
│   │   ├── ChatPage.jsx        # Main AI chat screen
│   │   ├── DiseaseAnalyzerPage.jsx  # 🔬 Crop/soil disease scanner
│   │   ├── WeatherPage.jsx     # Real-time weather
│   │   ├── SchemesPage.jsx     # Government schemes
│   │   └── CropGuidePage.jsx   # Crop calendar & guide
│   ├── services/
│   │   ├── voice.js            # Sarvam TTS + Web Speech STT
│   │   ├── llm.js              # Groq API (chat + vision)
│   │   ├── weather.js          # OpenWeatherMap
│   │   └── firebase.js         # Firestore + Auth
│   ├── hooks/
│   │   ├── useChat.js          # Chat state management
│   │   ├── useVoice.js         # Real voice input hook
│   │   └── useFakeVoice.js     # Demo voice orb (Tamil tips + TTS)
│   ├── contexts/
│   │   └── AppContext.jsx      # Global state (language, speaking, etc.)
│   └── index.css               # All styles (CSS variables, dark theme)
├── .env.example                # Template for all API keys
├── vite.config.js
├── tailwind.config.js
└── firebase.json
```

---

## 🌾 Tamil Slang Support

The AI understands colloquial farmer Tamil out of the box:

| Farmer says | Meaning |
|---|---|
| தண்ணி | தண்ணீர் (water) |
| மண்ணு | மண் (soil) |
| பூச்சி அடிக்கணும் | பூச்சி மருந்து தெளிக்க வேண்டும் (need to spray pesticide) |
| காஞ்சிடுது | காய்ந்து விடுகிறது (crop is drying up) |
| மக்கிடுது | அழுகுகிறது (rotting) |
| சாகுது | இறந்துவிடுகிறது (dying) |
| வேணும் | வேண்டும் (need) |
| ரொம்ப | மிகவும் (very much) |

---

## 🤖 AI Models Used

| Model | Provider | Used For |
|---|---|---|
| `llama-3.3-70b-versatile` | Groq | Chat, crop advice, scheme queries |
| `llama-4-scout-17b-16e-instruct` | Groq | Disease image analysis (vision) |
| `bulbul:v1` (`anushka` voice) | Sarvam AI | Tamil & Hindi TTS |
| Web Speech API | Browser | Voice input (STT) |

---

## 🧑‍💻 Built With (Vibe Coding Tools)

- **Claude AI** (Anthropic) — primary code generation and architecture
- **ChatGPT** — Tamil prompt engineering and slang dictionary
- **GitHub Copilot** — inline completions
- **Groq Console** — LLM API testing
- **Sarvam Dashboard** — TTS voice testing
- **Firebase Console** — database and hosting setup
- **Vite** — instant HMR dev server

---

## 📊 Hackathon Evaluation Alignment

| Criteria | Implementation |
|---|---|
| **Problem & Solution Clarity** | Voice-first Tamil AI for illiterate rural farmers |
| **Innovation & Relevance** | Tamil NLP + Agriculture domain, Sarvam TTS integration |
| **Vibe Coding & Tools** | Claude, ChatGPT, Groq, Sarvam, Firebase, GitHub |
| **Prototype Implementation** | Chat, Weather, Schemes, Crop Guide, Disease Scanner — all working |
| **GitHub Practices** | Proper repo, commits, documentation, .env.example |
| **Deployment** | Firebase Hosting (HTTPS) |

---

## 🤝 Contributing

Pull requests welcome. For major changes, open an issue first.

```bash
git checkout -b feature/your-feature
git commit -m "feat: add your feature"
git push origin feature/your-feature
```

---

## 📄 License

MIT — free to use, modify, and distribute.

---

## 🆘 Farmer Helpline

**Kisan Call Centre: 1800-180-1551** — Free, 24/7, multilingual

---

<div align="center">

Made with ❤️ for Tamil Nadu farmers &nbsp;|&nbsp; TCE Madurai — Vibe Coding Challenge 2026

**உழவே உயிர் — Farming is Life**

</div>
"# uzhavar-ai" 
