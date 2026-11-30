import React, { useEffect } from 'react';
import { View, Animated } from 'react-native';

interface LoadingIndicatorProps {
  /** Nombre de points à afficher (par défaut 3) */
  dotCount?: number;
  /** Taille de chaque point en pixels */
  dotSize?: number;
  /** Couleur des points */
  color?: string;
  /** Espacent entre les points en pixels */
  dotSpacing?: number;
  /** Durée de l'animation en millisecondes */
  duration?: number;
}

/**
 * Composant réutilisable pour afficher un indicateur de chargement
 * avec des points qui s'animent en séquence
 */
export const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({
  dotCount = 3,
  dotSize = 8,
  color = '#005A71', // brand-deep
  dotSpacing = 12,
  duration = 800,
}) => {
  const animationValues = Array.from({ length: dotCount }).map(() => new Animated.Value(0));

  useEffect(() => {
    const animations = animationValues.map((animValue, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * (duration / dotCount)),
          Animated.timing(animValue, {
            toValue: 1,
            duration: duration / 2,
            useNativeDriver: false, // Désactiver pour web
          }),
          Animated.timing(animValue, {
            toValue: 0,
            duration: duration / 2,
            useNativeDriver: false, // Désactiver pour web
          }),
        ])
      )
    );

    Animated.parallel(animations).start();

    return () => {
      animations.forEach((anim) => anim.stop());
    };
  }, [animationValues, duration, dotCount]);

  return (
    <View className="flex-row items-center justify-center gap-3">
      {animationValues.map((animValue, index) => (
        <Animated.View
          key={index}
          style={{
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: color,
            opacity: animValue.interpolate({
              inputRange: [0, 1],
              outputRange: [0.4, 1],
            }),
            transform: [
              {
                scale: animValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.8, 1.2],
                }),
              },
            ],
          }}
        />
      ))}
    </View>
  );
};
