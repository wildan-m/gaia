import React from 'react';
import { View, Text, SafeAreaView, StyleSheet, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import Logo from '../components/Logo';
import BackgroundShape from '../components/BackgroundShape';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <BackgroundShape />
      <View style={styles.content}>
        {/* Header with Logo */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Logo width={64} height={64} />
            <Text style={styles.logoTitle}>Gaia</Text>
          </View>
        </View>

        {/* Welcome Message */}
        <View style={styles.welcomeContainer}>
          <Text style={styles.title}>
            Witaj! 👋🏼
          </Text>
          <Text style={styles.subtitle}>
            Twoje konto zostało pomyślnie utworzone.
          </Text>
          <Text style={styles.description}>
            Możesz teraz korzystać ze wszystkich funkcji aplikacji Gaia.
          </Text>
        </View>

        {/* Success Icon/Animation could go here */}
        <View style={styles.successIcon}>
          <Text style={styles.checkmark}>✓</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 120, // Increased gap between header and welcome message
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
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1e293b', // slate-800
    marginBottom: 16,
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  subtitle: {
    fontSize: 20,
    color: '#6b7280', // gray-500
    textAlign: 'center',
    marginBottom: 12,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  description: {
    fontSize: 16,
    color: '#9ca3af', // gray-400
    textAlign: 'center',
    lineHeight: 24,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  successIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  checkmark: {
    fontSize: 60,
    color: '#10B981', // green-500
    backgroundColor: '#D1FAE5', // green-100
    width: 100,
    height: 100,
    borderRadius: 50,
    textAlign: 'center',
    textAlignVertical: 'center',
    lineHeight: 100,
    fontWeight: 'bold',
  },
});