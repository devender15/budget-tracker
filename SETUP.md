# Ledger — Setup

A personal budget tracker (React Native + Expo + Firebase) with multi-account
tracking, India-tuned categories, and bring-your-own-key AI insights.

## 1. Create a Firebase project (one time)

1. Go to the [Firebase console](https://console.firebase.google.com) → **Add project**.
2. **Build → Authentication → Get started →** enable **Email/Password**.
3. **Build → Firestore Database → Create database** (Production mode, region `asia-south1` for India).
4. **Project settings (gear) → General →** scroll to **Your apps →** add a **Web app** (`</>`).
   Copy the config values.

## 2. Add your config

```bash
cp .env.example .env
```

Paste the values from the Firebase web config into `.env`. These are **not
secrets** — your data is protected by security rules (next step). `.env` is
gitignored.

## 3. Deploy the security rules

The rules in `firestore.rules` lock every document (including your saved AI API
key) to its owner. Deploy them:

```bash
npm install -g firebase-tools    # once
firebase login
firebase deploy --only firestore:rules
```

(Or paste the contents of `firestore.rules` into **Firestore → Rules** in the console.)

## 4. Run it on your phone

```bash
npm install
npx expo start
```

Install **Expo Go** from the Play Store, scan the QR code, and the app opens with
live reload. Create an account, and you're in.

## Project layout

```
src/
  app/                      # Expo Router routes
    _layout.tsx             # providers + auth guard
    (auth)/                 # sign-in / sign-up
    (app)/                  # tab shell: Home, Activity, Insights, Settings
  components/ui/            # Button, TextField, Card, Screen primitives
  constants/theme.ts        # "Modern Ledger" design tokens
  features/
    auth/                   # AuthProvider, error messages
    llm/                    # AI provider config (stored under your account)
  lib/                      # firebase, query client, INR formatting
firestore.rules             # owner-only access
```

## Roadmap

- **Phase 0 (done)** — foundation: auth, navigation, design system, AI-key settings.
- **Phase 1** — accounts, transactions (quick-add), India categories, transfers.
- **Phase 2** — budgets, recurring, reports, export.
- **Phase 3** — AI chat over your data + chart generation.
- **Phase 4** — Notion-style custom dashboards.
- **Phase 5** — polish, icons, animations, APK via EAS.
