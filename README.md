# RPG Forge

A web application for creating and managing RPG characters, built with React, TypeScript, and Firebase.

## Tech Stack

- **React 18** with TypeScript
- **Vite 6** as bundler
- **Tailwind CSS 4** with `@tailwindcss/vite` plugin
- **Firebase 10+** (Authentication + Firestore)
- **lucide-react** for icons

## Features

- Email/password authentication
- Google sign-in (optional)
- Create, edit, and delete RPG characters
- Real-time character list via Firestore subscriptions
- D&D-style attributes with 4d6 drop-lowest rolling
- Responsive dark-themed UI
- Character cards with class-specific color coding

## Project Structure

```
src/
  components/    # React components (AuthProvider, LoginPage, Header, CharacterCard, CharacterForm, CharacterList)
  services/      # Firebase config and Firestore CRUD operations
  types/         # TypeScript type definitions (Character, Auth)
```

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your Firebase project credentials:
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Firebase Setup

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable **Email/Password** authentication (and optionally Google sign-in)
3. Create a **Firestore** database
4. Copy your Firebase config values into the `.env` file

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_FIREBASE_API_KEY` | Firebase API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Type-check and build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
