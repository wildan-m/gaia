import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import Logo from '../components/Logo';
import BackgroundShape from '../components/BackgroundShape';
import EyeIcon from '../components/EyeIcon';
import { supabase } from '../lib/supabase';

interface PasswordRequirement {
  id: string;
  text: string;
  regex: RegExp;
}

const passwordRequirements: PasswordRequirement[] = [
  { id: 'length', text: 'Minimum 8 znaków', regex: /.{8,}/ },
  { id: 'lowercase', text: 'Małe litery (a-z)', regex: /[a-z]/ },
  { id: 'special', text: 'Znak specjalny', regex: /[!@#$%^&*(),.?":{}|<>]/ },
  { id: 'number', text: 'Liczby (0-9)', regex: /[0-9]/ },
];

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Signup'>;

export default function SignupScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const checkPasswordRequirements = (password: string) => {
    return passwordRequirements.map(req => ({
      ...req,
      met: req.regex.test(password)
    }));
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    setIsEmailValid(validateEmail(text));
    setError(null); // Clear error when user types
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    const requirements = checkPasswordRequirements(text);
    setIsPasswordValid(requirements.every(req => req.met));
    setError(null); // Clear error when user types
  };

  const isFormValid = isEmailValid && isPasswordValid;
  const passwordChecks = checkPasswordRequirements(password);

  const handleContinue = async () => {
    if (!isFormValid || isLoading) return;

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password: password,
      });

      if (signUpError) {
        // Handle specific Supabase errors
        console.log('Supabase error:', signUpError.message); // Debug log
        
        if (signUpError.message.includes('User already registered') || 
            signUpError.message.includes('already been registered') ||
            signUpError.message.includes('email address is already') ||
            signUpError.code === 'user_already_exists') {
          setError('Ten adres email jest już zarejestrowany');
        } else if (signUpError.message.includes('Password should be') ||
                   signUpError.message.includes('password') ||
                   signUpError.message.includes('weak password') ||
                   signUpError.code === 'weak_password') {
          setError('Hasło nie spełnia wymagań bezpieczeństwa');
        } else if (signUpError.message.includes('Invalid email') ||
                   signUpError.message.includes('invalid_email') ||
                   signUpError.code === 'invalid_email') {
          setError('Nieprawidłowy format adresu email');
        } else {
          setError(`Wystąpił błąd podczas rejestracji: ${signUpError.message}`);
        }
        return;
      }

      if (data.user) {
        // Check if this is a new user registration or existing user login
        // Note: Some Supabase configurations may auto-login existing users
        // instead of throwing duplicate email errors
        if (data.user.email_confirmed_at || data.user.last_sign_in_at) {
          // This might be an existing user - in a production app, 
          // you might want to redirect to login instead
          console.log('User may already exist:', data.user.email);
        }
        
        // Success - navigate to welcome screen regardless
        navigation.navigate('Welcome');
      }
    } catch (err) {
      console.error('Signup error:', err);
      setError('Wystąpił nieoczekiwany błąd. Sprawdź połączenie internetowe.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <BackgroundShape />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView style={styles.scrollView} contentContainerStyle={[styles.scrollContent]}>
          {/* Header with Logo */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Logo width={64} height={64} />
              <Text style={styles.logoTitle}>Gaia</Text>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>Stwórz konto</Text>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <TextInput
              value={email}
              onChangeText={handleEmailChange}
              placeholder="anna.email.com"
              placeholderTextColor="#6B7280"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              style={styles.emailInput}
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <View style={styles.passwordContainer}>
              <TextInput
                value={password}
                onChangeText={handlePasswordChange}
                placeholder="••••••••••••••••••••••"
                placeholderTextColor="#6B7280"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                style={styles.passwordInput}
              />
              <TouchableOpacity 
                onPress={() => setShowPassword(!showPassword)}
                style={styles.toggleButton}
              >
                <EyeIcon visible={showPassword} size={24} color="#858585" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Error Message */}
          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>
              Zapomniałaś hasła?
            </Text>
          </TouchableOpacity>

          {/* Password Requirements */}
          <View style={styles.requirementsContainer}>
            <Text style={styles.requirementsTitle}>
              Twoje hasło musi zawierać
            </Text>
            <View style={styles.requirements}>
              {passwordChecks.map((requirement) => (
                <View key={requirement.id} style={styles.requirement}>
                  <View style={[
                    styles.checkbox,
                    requirement.met ? styles.checkboxMet : styles.checkboxUnmet
                  ]}>
                    {requirement.met && (
                      <Text style={styles.checkmark}>✓</Text>
                    )}
                  </View>
                  <Text style={styles.requirementText}>
                    {requirement.text}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            onPress={handleContinue}
            disabled={!isFormValid || isLoading}
            style={[
              styles.continueButton,
              (isFormValid && !isLoading) ? styles.continueButtonEnabled : styles.continueButtonDisabled
            ]}
          >
            <Text style={[
              styles.continueButtonText,
              (isFormValid && !isLoading) ? styles.continueButtonTextEnabled : styles.continueButtonTextDisabled
            ]}>
              {isLoading ? 'Rejestracja...' : 'Kontynuuj'}
            </Text>
          </TouchableOpacity>

          {/* Sign In Link */}
          <View style={styles.signInContainer}>
            <Text style={styles.signInText}>Masz już konto? </Text>
            <TouchableOpacity>
              <Text style={styles.signInLink}>Zaloguj się</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 120, // Increased vertical gap between header and title
    marginTop: 50, // More space from top to position logo properly
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  logoTitle: {
    color: '#404040', // neutral-700
    fontSize: 48,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b', // slate-800
    textAlign: 'center',
    marginBottom: 32,
    marginTop: -30, // Adjust for taller background
  },
  inputContainer: {
    marginBottom: 16,
  },
  emailInput: {
    backgroundColor: '#F3F4F6', // gray-100
    borderRadius: 16,
    height: 64,
    paddingHorizontal: 16,
    fontSize: 20,
    color: '#374151', // gray-700
  },
  passwordContainer: {
    backgroundColor: '#F3F4F6', // gray-100
    borderRadius: 16,
    height: 64,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    fontSize: 20,
    color: '#374151', // gray-700
  },
  toggleButton: {
    paddingLeft: 8,
    padding: 4,
  },
  errorContainer: {
    backgroundColor: '#FEE2E2', // red-100
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#DC2626', // red-600
    fontSize: 14,
    textAlign: 'center',
  },
  forgotPassword: {
    marginBottom: 24,
  },
  forgotPasswordText: {
    color: '#2563EB', // blue-600
    fontSize: 18,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  requirementsContainer: {
    marginBottom: 32,
  },
  requirementsTitle: {
    color: '#6B7280', // gray-500
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 16,
  },
  requirements: {
    gap: 12,
  },
  requirement: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxMet: {
    backgroundColor: '#10B981', // green-500
  },
  checkboxUnmet: {
    backgroundColor: '#D1D5DB', // gray-300
  },
  checkmark: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  requirementText: {
    color: '#6B7280', // gray-500
    fontSize: 18,
  },
  continueButton: {
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  continueButtonEnabled: {
    backgroundColor: '#1e293b', // slate-800 (dark)
  },
  continueButtonDisabled: {
    backgroundColor: '#D1D5DB', // gray-300
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  continueButtonTextEnabled: {
    color: 'white',
  },
  continueButtonTextDisabled: {
    color: '#6B7280', // gray-500
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInText: {
    color: '#6B7280', // gray-500
    fontSize: 18,
  },
  signInLink: {
    color: '#2563EB', // blue-600
    fontSize: 18,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
});