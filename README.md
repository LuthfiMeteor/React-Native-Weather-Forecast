# 🌤️ Aplikasi Ramalan Cuaca (Cek Cuaca)

A simple mobile weather forecast app built with **React Native + Expo**. Search any city around the world and view real-time weather conditions powered by the **Open-Meteo API** — no API key required.

## ✨ Features

- 🔍 Search weather by city name (via search button or keyboard submit)
- 🌍 Automatic default weather lookup for **Bandung** on launch
- 🌡️ Real-time temperature (°C), wind speed (km/j), and WMO weather condition mapping
- ☀️ Dynamic weather icons (`Ionicons`) for clear, cloudy, foggy, rainy, snowy, and thunderstorm conditions
- ⏳ Loading indicator and clear Indonesian error messages for invalid cities or network failures
- 🌙 Clean dark-themed mobile-first UI with Expo Router & Safe Area support

## 🛠️ Tech Stack

| Tech | Version |
|------|---------|
| React Native | 0.88.1 |
| Expo | ~58.1.1 |
| Expo Router | ~58.0.34 |
| @expo/vector-icons | ^15.0.2 |
| TypeScript | ~6.0.3 |
| React | 19.3.0 |

## 📁 Project Structure

```
Ramalan-cuaca/
├── src/
│   ├── app/
│   │   ├── _layout.tsx        # Stack navigator + StatusBar
│   │   └── index.tsx          # Main screen — city search & weather card
│   └── services/
│       └── weatherApi.ts      # Open-Meteo Geocoding & Forecast API client
├── assets/                    # Icons, images, splash screen
├── app.json                   # Expo config (router, splash screen)
├── tsconfig.json              # Path alias @/* -> ./src/*
└── package.json
```

## ⚙️ Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org/) (v18 or newer)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Android Studio](https://developer.android.com/studio) (for the Android emulator)

---

## 🔧 Setup

### 1. Clone the repo

```bash
git clone https://github.com/LuthfiMeteor/Ramalan-cuaca.git
cd Ramalan-cuaca
```

### 2. Install dependencies

```bash
npm install
```

---

## 🚀 Running the App

### Option 1 — Expo Go (Scan QR with your phone)

Fastest way to run the app — no build needed, just scan a QR code.

**Step 1:** Install **Expo Go** on your phone
- Android: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
- iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)

**Step 2:** Start the dev server

```bash
npm run start
# or
npx expo start
```

**Step 3:** Scan the QR code
- Open **Expo Go** on your phone
- Tap **"Scan QR code"**
- Point your camera at the QR code shown in the terminal

> **Make sure your phone and laptop are on the same Wi-Fi network!**
> If they're not, run `npx expo start --tunnel` instead.

**Keyboard shortcuts while dev server is running:**

| Key | Action |
|-----|--------|
| `a` | Open on Android Emulator |
| `i` | Open on iOS Simulator |
| `w` | Open in browser |
| `r` | Reload the app |
| `m` | Toggle dev menu |

---

### Option 2 — Android Emulator (Android Studio)

**Step 1: Set up Android Studio**

1. Download and install [Android Studio](https://developer.android.com/studio)
2. On first launch, follow the setup wizard and install the **Android SDK**

**Step 2: Create a virtual device (AVD)**

1. Open **Android Studio → More Actions → Virtual Device Manager**
   (or from the menu: **Tools → Device Manager**)
2. Click **"Create Device"**
3. Pick a device (e.g. Pixel 6) → click **Next**
4. Select a **System Image** — recommended: **API Level 34 (Android 14)**
   - Download it if it's not already available
5. Click **Next → Finish**

**Step 3: Launch the emulator**

In **Device Manager**, click the ▶️ play button next to your device.
Wait until the Android homescreen fully loads.

**Step 4: Set up environment variables (Linux)**

Add these to your `~/.bashrc` or `~/.zshrc`:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Then reload your shell:

```bash
source ~/.bashrc
# or
source ~/.zshrc
```

**Step 5: Run the app on the emulator**

```bash
# Start dev server and press 'a' to open on emulator
npm run start

# Or directly build and run on Android
npx expo run:android
```

> **Note:** `npx expo run:android` will generate the `android/` folder and do a native build. You only need this the first time or when adding a new native module.

**Verify the emulator is detected:**

```bash
adb devices
# Expected output:
# List of devices attached
# emulator-5554   device
```

---

## 📜 Available Scripts

```bash
npm run start          # Start the Expo dev server
npm run android        # Build and run on Android
npm run ios            # Build and run on iOS
npm run web            # Run in the browser
npm run lint           # Run ESLint
npx tsc --noEmit       # TypeScript type check
npx expo-doctor        # Check dependencies and config health
```

---

## 🐛 Troubleshooting

**Expo Go can't connect to the dev server**
- Make sure your phone and laptop are on the **same Wi-Fi**
- Try pressing `s` in the terminal to switch to Expo Go mode
- Use tunnel mode if on different networks: `npx expo start --tunnel`

**Emulator not detected**
- Make sure the emulator is fully booted before running the app
- Run `adb devices` to check
- Restart ADB if needed: `adb kill-server && adb start-server`

**Metro bundler errors**
```bash
npx expo start --clear   # Clear cache and restart
```

---

## 📄 License

Built for **Mobile Programming** coursework.
