import React from 'react';
import { View, Text, SafeAreaView, Platform } from 'react-native';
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
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />
      <BackgroundShape />
      <View className="flex-1 px-6 py-5">
        {/* Header with Logo */}
        <View className="items-center mb-[120px] mt-[50px]">
          <View className="flex-row items-center gap-4">
            <Logo width={64} height={64} />
            <Text className="text-[#404040] text-5xl font-bold" style={{ fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto' }}>Gaia</Text>
          </View>
        </View>

        {/* Welcome Message */}
        <View className="items-center mb-15">
          <Text className="text-4xl font-bold text-slate-800 mb-4 text-center" style={{ fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto' }}>
            Witaj! 👋🏼
          </Text>
          <Text className="text-xl text-gray-500 text-center mb-3" style={{ fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto' }}>
            Twoje konto zostało pomyślnie utworzone.
          </Text>
          <Text className="text-base text-gray-400 text-center leading-6" style={{ fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto' }}>
            Możesz teraz korzystać ze wszystkich funkcji aplikacji Gaia.
          </Text>
        </View>

        {/* Success Icon/Animation could go here */}
        <View className="items-center justify-center mt-10">
          <View className="w-24 h-24 bg-green-100 rounded-full items-center justify-center">
            <Text className="text-6xl text-green-500 font-bold">✓</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

