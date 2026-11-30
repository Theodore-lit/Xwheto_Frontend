import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, SafeAreaView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Logo } from '@/shared/components/ui/Logo';
import type { AuthStackParamList } from '@/app/navigation/types';

type SplashScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

interface SplashScreenProps {
  /** Durée avant de naviguer vers Login en millisecondes (par défaut 3000) */
  navigationDelay?: number;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A1ECF4', // brand-tint
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomContainer: {
    paddingBottom: 64,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white', // brand-deep
    letterSpacing: 0.5,
  },
});

/**
 * Écran Splash / Chargement initial
 * Affiche le logo Xwétô avec animation de scale
 * Navigue automatiquement vers l'écran de connexion après le délai
 */
export const SplashScreen: React.FC<SplashScreenProps> = ({ navigationDelay = 3000 }) => {
  const navigation = useNavigation<SplashScreenNavigationProp>();
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Animation de scale douce du logo
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 1500,
          useNativeDriver: false,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.9,
          duration: 1500,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [scaleAnim]);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, navigationDelay);

    return () => clearTimeout(timer);
  }, [navigation, navigationDelay]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Center logo */}
      <View style={styles.centerContainer}>
        <Animated.View
          style={[
            {
              transform: [{ scale: scaleAnim }],
            },
            { marginBottom: 96 },
          ]}
        >
          <Logo />
        </Animated.View>
      </View>

      {/* Bottom text */}
      <View style={styles.bottomContainer}>
        <Text style={styles.text}>Xwétô</Text>
      </View>
    </SafeAreaView>
  );
};
