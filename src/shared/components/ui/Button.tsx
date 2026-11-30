import React from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator } from 'react-native';

interface ButtonProps {
  /** Texte affiché sur le bouton */
  label: string;
  /** Callback au tap */
  onPress: () => void;
  /** Variante de style */
  variant?: 'primary' | 'secondary' | 'text';
  /** État désactivé */
  disabled?: boolean;
  /** État de chargement */
  loading?: boolean;
  /** Classe CSS additionnelle */
  className?: string;
  /** Icône ou contenu additionnel */
  rightIcon?: React.ReactNode;
}

/**
 * Composant Button réutilisable
 * Supporte les variantes primary (teal), secondary, et text
 */
export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  className = '',
  rightIcon,
}) => {
  const isDisabled = disabled || loading;

  const baseClasses = 'rounded-full h-14 items-center justify-center flex-row gap-2';

  const variantClasses = {
    primary: `${isDisabled ? 'opacity-50' : 'bg-brand-deep'} ${!isDisabled && 'active:opacity-90'}`,
    secondary: 'border-2 border-brand-deep bg-transparent',
    text: 'bg-transparent',
  };

  const textClasses = {
    primary: 'text-white font-sora-semibold text-base',
    secondary: 'text-brand-deep font-sora-semibold text-base',
    text: 'text-brand-deep font-sora-semibold text-sm',
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#38E1E9' : '#005A71'} />
      ) : (
        <>
          <Text className={textClasses[variant]}>{label}</Text>
          {rightIcon && <View>{rightIcon}</View>}
        </>
      )}
    </TouchableOpacity>
  );
};
