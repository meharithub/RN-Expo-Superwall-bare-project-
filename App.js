import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';
import { SuperwallProvider, usePlacement } from 'expo-superwall';
import { SUPERWALL_IOS_API_KEY, SUPERWALL_ANDROID_API_KEY } from '@env';

function MainScreen() {
  const { registerPlacement } = usePlacement();

  const handlePremiumPress = async () => {
    try {
      await registerPlacement({
        placement: 'PremiumButtonPressed',
        feature() {
          console.log('✅ Feature unlocked! User has access to premium features.');
          // You can add your premium feature logic here
        },
      });
    } catch (error) {
      console.error('❌ Error triggering paywall:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Superwall!</Text>
      <Text style={styles.subtitle}>Tap the button below to see the paywall</Text>
      
      <TouchableOpacity 
        style={styles.premiumButton} 
        onPress={handlePremiumPress}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>🚀 Go Premium</Text>
      </TouchableOpacity>
      
      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  return (
    <SuperwallProvider
      apiKeys={{
        ios: SUPERWALL_IOS_API_KEY,
        android: SUPERWALL_ANDROID_API_KEY,
      }}
    >
      <MainScreen />
    </SuperwallProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  premiumButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
