import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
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
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />
      <BackgroundShape />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView className="flex-1" contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 10, paddingBottom: 20 }}>
          {/* Header with Logo */}
          <View className="items-center mb-[120px] mt-[50px]">
            <View className="flex-row items-center gap-4">
              <Logo width={64} height={64} />
              <Text className="text-[#404040] text-5xl font-bold">Gaia</Text>
            </View>
          </View>

          {/* Title */}
          <Text className="text-3xl font-bold text-slate-800 text-center mb-8">Stwórz konto</Text>

          {/* Email Input */}
          <View className="mb-4">
            <TextInput
              value={email}
              onChangeText={handleEmailChange}
              placeholder="anna.email.com"
              placeholderTextColor="#6B7280"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              className="bg-gray-100 rounded-2xl h-16 px-4 text-xl text-gray-700"
            />
          </View>

          {/* Password Input */}
          <View className="mb-4">
            <View className="bg-gray-100 rounded-2xl h-16 px-4 flex-row items-center">
              <TextInput
                value={password}
                onChangeText={handlePasswordChange}
                placeholder="••••••••••••••••••••••"
                placeholderTextColor="#6B7280"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                className="flex-1 text-xl text-gray-700"
              />
              <TouchableOpacity 
                onPress={() => setShowPassword(!showPassword)}
                className="pl-2 p-1"
              >
                <EyeIcon visible={showPassword} size={24} color="#858585" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Error Message */}
          {error && (
            <View className="bg-red-100 rounded-lg p-3 mb-4">
              <Text className="text-red-600 text-sm text-center">{error}</Text>
            </View>
          )}

          {/* Forgot Password */}
          <TouchableOpacity className="mb-6">
            <Text className="text-blue-600 text-lg font-medium underline">
              Zapomniałaś hasła?
            </Text>
          </TouchableOpacity>

          {/* Password Requirements */}
          <View className="mb-8">
            <Text className="text-gray-500 text-lg font-medium mb-4">
              Twoje hasło musi zawierać
            </Text>
            <View className="gap-3">
              {passwordChecks.map((requirement) => (
                <View key={requirement.id} className="flex-row items-center">
                  <View className={`w-5 h-5 rounded-md mr-3 items-center justify-center ${
                    requirement.met ? 'bg-green-500' : 'bg-gray-300'
                  }`}>
                    {requirement.met && (
                      <Text className="text-white text-xs font-bold">✓</Text>
                    )}
                  </View>
                  <Text className="text-gray-500 text-lg">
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
            className={`h-16 rounded-[32px] items-center justify-center mb-6 ${
              (isFormValid && !isLoading) ? 'bg-slate-800' : 'bg-gray-300'
            }`}
          >
            <Text className={`text-lg font-bold ${
              (isFormValid && !isLoading) ? 'text-white' : 'text-gray-500'
            }`}>
              {isLoading ? 'Rejestracja...' : 'Kontynuuj'}
            </Text>
          </TouchableOpacity>

          {/* Sign In Link */}
          <View className="flex-row justify-center items-center">
            <Text className="text-gray-500 text-lg">Masz już konto? </Text>
            <TouchableOpacity>
              <Text className="text-blue-600 text-lg font-medium underline">Zaloguj się</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

