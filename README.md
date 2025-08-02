# Gaia - User Signup App

A React Native + Expo application with TypeScript for user authentication, featuring a polished signup flow with Supabase integration and NativeWind v4 for styling.

## Quick Start

```bash
# Install dependencies
npm install

# Start the development server (with cache clear for NativeWind)
npx expo start --clear
```

Use the Expo Go app on your device or run in simulator/emulator.

## Environment Configuration

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Replace with your actual Supabase project credentials:
- `EXPO_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous/public API key

## Architecture Notes

**State Management**: React hooks (useState) for local component state management. Simple and effective for the current scope without additional complexity.

**Validation**: Custom regex-based validation for email format and password requirements. Provides real-time feedback with visual indicators.

**Navigation**: React Navigation v7 with native stack navigator. Smooth transitions between signup and welcome screens with gesture controls.

**Authentication**: Supabase Auth integration with comprehensive error handling for duplicate emails, weak passwords, and network issues.

**Styling**: NativeWind v4 (Tailwind CSS for React Native) with platform-specific font handling. Clean, utility-first styling approach with responsive design.

## Features

- ✅ **User Signup**: Email and password registration
- ✅ **Form Validation**: Real-time email and password validation
- ✅ **Password Strength**: Visual indicator with 4 requirement checks
- ✅ **Show/Hide Password**: Toggle password visibility with custom icons
- ✅ **Error Handling**: Inline error messages for authentication issues
- ✅ **Loading States**: Visual feedback during signup process
- ✅ **Navigation Flow**: Seamless transition to welcome screen
- ✅ **Polish UI**: Professional design with custom logo and background

## Technical Stack

- **Framework**: React Native + Expo SDK 53
- **Language**: TypeScript
- **Styling**: NativeWind v4 + Tailwind CSS
- **Authentication**: Supabase Auth
- **Navigation**: React Navigation v7
- **Animation**: React Native Reanimated
- **Icons**: Custom SVG components
- **Platform**: iOS & Android

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Logo.tsx        # Gaia logo SVG component
│   ├── BackgroundShape.tsx  # Curved background shape
│   └── EyeIcon.tsx     # Password visibility toggle icon
├── screens/            # Application screens
│   ├── SignupScreen.tsx    # Main signup form
│   └── WelcomeScreen.tsx   # Post-signup success screen
└── lib/
    └── supabase.ts     # Supabase client configuration
├── global.css          # Tailwind CSS directives
├── tailwind.config.js  # Tailwind configuration
├── metro.config.js     # Metro bundler with NativeWind
└── babel.config.js     # Babel with NativeWind preset
```

## Development Notes

- **NativeWind Setup**: Configured with proper babel presets and metro bundler
- **Cache Management**: Use `npx expo start --clear` when experiencing styling issues
- **Error Handling**: Comprehensive coverage for common authentication scenarios
- **TypeScript**: Full type safety throughout the application with NativeWind types
- **Responsive Design**: Utility-first CSS approach with Tailwind classes
