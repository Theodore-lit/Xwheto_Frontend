import React from 'react';
import { View, Image } from 'react-native';

interface LogoProps {
  /** Taille du logo en pixels (par défaut 80) */
  size?: number;
  /** Classe CSS additionnelle */
  className?: string;
}

/**
 * Composant Logo réutilisable
 * Affiche le favicon Xwétô
 */
export const Logo: React.FC<LogoProps> = ({
  size = 80,
  className = '',
}) => {
  return (
    <View className={`items-center ${className}`}>
      <Image
        source={require('../../../../assets/favicon.jpg')}
        style={{
          width: size,
          height: size,
          borderRadius: 20,
        }}
        resizeMode="contain"
      />
    </View>
  );
};
