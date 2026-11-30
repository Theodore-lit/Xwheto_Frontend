import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface CheckboxProps {
  /** État coché */
  checked: boolean;
  /** Callback de changement */
  onPress: () => void;
  /** Label à côté de la checkbox */
  label?: React.ReactNode;
  /** Classe CSS additionnelle */
  className?: string;
  /** Désactivé */
  disabled?: boolean;
}

/**
 * Composant Checkbox réutilisable
 */
export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onPress,
  label,
  className = '',
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={`flex-row items-center gap-2 ${className} ${disabled && 'opacity-50'}`}
      activeOpacity={0.7}
    >
      <View
        className={`w-6 h-6 rounded-md border-2 items-center justify-center ${
          checked ? 'bg-brand-deep border-brand-deep' : 'border-line bg-white'
        }`}
      >
        {checked && (
          <MaterialCommunityIcons
            name="check"
            size={16}
            color="white"
          />
        )}
      </View>
      {label && (
        <Text className="font-sora text-sm text-content-main flex-1">
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
};
