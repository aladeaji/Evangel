# Evangel

**Helping Every New Convert Receive Consistent Care.**

Evangel is an Automated New Convert Follow-Up Manager built for churches. It helps administrators, pastors, follow-up leaders, and discipleship teams track, assign, and manage follow-up activities for new converts — all from a clean, mobile-first interface.

![Primary Color](https://img.shields.io/badge/Primary-%230F766E-teal)
![Accent Color](https://img.shields.io/badge/Accent-%23F59E0B-amber)
![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-blue)
![Expo](https://img.shields.io/badge/Expo-SDK%2052-000020)

---

## Features

### New Convert Registration
- Register converts with name, phone, follow-up leader, and notes
- Automatic local persistence via AsyncStorage
- Creation date tracked on every record

### Follow-Up Management
- Browse all converts in a searchable, filterable list
- Mark follow-ups as **Pending** or **Contacted**
- Update records and delete when needed
- Detailed convert view with inline editing

### Dashboard & Insights
- Total converts, active leaders, contacted count
- Follow-up completion rate with visual progress ring
- Leader assignment breakdown
- Pull-to-refresh on all data screens

### User Experience
- Modern church-management design (Teal `#0F766E` + Amber `#F59E0B`)
- Onboarding flow for first-time users
- Empty states with guided actions
- Form validation and error handling

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React Native + Expo SDK 52 |
| Navigation | Expo Router (file-based) |
| Storage | AsyncStorage |
| UI | Custom components + Expo Vector Icons |
| Charts | react-native-svg |
| Build | EAS Build (APK ready) |

### Future Cloud Integration

The project includes placeholder services in `services/future/` for:
- **Supabase** or **Firebase Authentication** (`auth.ts`)
- **Cloud database sync** (`database.ts`)

Local AsyncStorage remains the source of truth until cloud services are configured.

---

## Project Structure

```
Evangel/
├── app/                    # Expo Router screens
│   ├── (tabs)/             # Tab navigation (Dashboard, Converts, Add)
│   ├── convert/[id].tsx    # Convert detail & edit
│   └── onboarding.tsx      # First-launch onboarding
├── components/             # Reusable UI components
├── constants/              # Colors, theme tokens
├── context/                # ConvertsContext (global state)
├── services/
│   ├── storage.ts          # AsyncStorage operations
│   └── future/             # Auth & cloud DB placeholders
├── types/                  # TypeScript interfaces
├── utils/                  # Validation, stats helpers
├── assets/                 # App icons & splash images
├── eas.json                # EAS Build profiles
└── app.json                # Expo configuration
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (LTS recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [EAS CLI](https://docs.expo.dev/build/setup/) (for APK builds)
- [Expo Go](https://expo.dev/go) app on your phone (for development testing)

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/aladeaji/Evangel.git
cd Evangel
```

### 2. Install dependencies

```bash
npm install
```

### 3. Generate app assets (if missing)

```bash
node scripts/generate-assets.js
```

### 4. Start the development server

```bash
npx expo start
```

Scan the QR code with **Expo Go** (Android) or the Camera app (iOS).

### Platform-specific shortcuts

```bash
npm run android    # Open on Android emulator/device
npm run ios        # Open on iOS simulator (macOS only)
```

---

## Building for Android (APK)

Evangel is pre-configured for EAS Build with APK output profiles.

### 1. Install EAS CLI

```bash
npm install -g eas-cli
```

### 2. Log in to Expo

```bash
eas login
```

### 3. Configure your Expo project

```bash
eas init
```

This links the project to your Expo account and updates `app.json` with a real `projectId`.

### 4. Build APK

**Preview APK** (internal testing):

```bash
npm run build:android:preview
```

**Production APK**:

```bash
npm run build:android
```

### Build Profiles (`eas.json`)

| Profile | Output | Use Case |
|---------|--------|----------|
| `development` | APK | Dev client with debugging |
| `preview` | APK | Internal testing & QA |
| `production` | APK | Release to testers / sideload |

After the build completes, download the APK from the Expo dashboard or CLI link and install on Android devices.

---

## Environment Variables (Future)

When integrating Supabase or Firebase, create a `.env` file:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

> Never commit `.env` files. They are listed in `.gitignore`.

---

## Usage Guide

1. **First launch** — Complete the onboarding slides or tap Skip.
2. **Add Convert** — Go to the *Add Convert* tab and fill in the registration form.
3. **Manage Follow-Ups** — Use the *Converts* tab to search, filter, and update status.
4. **View Insights** — The *Dashboard* shows stats, completion rate, and leader breakdown.
5. **Edit Details** — Tap any convert card to view, edit, or delete the record.

---

## Data Storage

All convert records are stored locally on the device:

- **Key:** `@evangel/converts`
- **Format:** JSON array of `Convert` objects
- **Onboarding flag:** `@evangel/onboarding_complete`

Data persists across app restarts. Clearing app data on the device will reset all records.

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## License

This project is open source. See the repository for license details.

---

## Support

For issues, feature requests, or church deployment questions, open an issue on [GitHub](https://github.com/aladeaji/Evangel/issues).

**Evangel** — *Helping Every New Convert Receive Consistent Care.*
