import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface FormFieldProps {
  /** Label du champ */
  label: string;
  /** Placeholder */
  placeholder?: string;
  /** Valeur */
  value: string;
  /** Callback de changement */
  onChangeText: (text: string) => void;
  /** Type d'input */
  type?: 'text' | 'email' | 'password' | 'phone' | 'number';
  /** Icône au début */
  leftIcon?: string;
  /** Icône à droite */
  rightIcon?: string;
  /** Callback pour l'icône de droite */
  onRightIconPress?: () => void;
  /** Message d'erreur */
  error?: string;
  /** Classe CSS additionnelle */
  className?: string;
  /** Obligatoire */
  required?: boolean;
  /** Helper text */
  helperText?: string;
  /** Désactivé */
  disabled?: boolean;
}

/**
 * Composant FormField réutilisable
 * Gère les inputs texte, email, password, phone, etc.
 */
export const FormField: React.FC<FormFieldProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  type = 'text',
  leftIcon,
  rightIcon,
  onRightIconPress,
  error,
  className = '',
  required = false,
  helperText,
  disabled = false,
}) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const keyboardType = {
    text: 'default',
    email: 'email-address',
    password: 'default',
    phone: 'phone-pad',
    number: 'numeric',
  }[type];

  const secureTextEntry = type === 'password' && !showPassword;

  return (
    <View className={`w-full ${className}`}>
      <View className="flex-row items-center mb-2">
        <Text className="font-sora-semibold text-sm text-content-main">
          {label}
          {required && <Text className="text-red-500"> *</Text>}
        </Text>
      </View>

      <View
        className={`flex-row items-center px-3 py-3 rounded-xl border-2 bg-white ${error ? 'border-red-500' : 'border-line'
          } ${disabled && 'opacity-50'}`}
      >
        {leftIcon && (
          <MaterialCommunityIcons
            name={leftIcon as any}
            size={20}
            color="#64748B"
            style={{ marginRight: 8 }}
          />
        )}

        <TextInput
          style={[
            { flex: 1, fontFamily: 'Sora-Regular' },
            // Contour web géré de manière sécurisée sans erreur TS
            Platform.OS === 'web' && ({ outlineStyle: 'none' } as any),
          ]}
          placeholder={placeholder}
          placeholderTextColor="#64748B"
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType as any}
          secureTextEntry={secureTextEntry}
          editable={!disabled}
          className="text-content-main text-base bg-transparent border-0"
        />

        {rightIcon && (
          <TouchableOpacity
            onPress={onRightIconPress}
            disabled={disabled}
            className="ml-2"
          >
            <MaterialCommunityIcons
              name={rightIcon as any}
              size={20}
              color="#64748B"
            />
          </TouchableOpacity>
        )}

        {type === 'password' && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            disabled={disabled}
            className="ml-2"
          >
            <MaterialCommunityIcons
              name={showPassword ? 'eye-off' : 'eye'}
              size={20}
              color="#64748B"
            />
          </TouchableOpacity>
        )}
      </View>

      {error && (
        <Text className="text-red-500 text-xs mt-1 font-sora">
          {error}
        </Text>
      )}

      {helperText && !error && (
        <Text className="text-content-muted text-xs mt-1 font-sora">
          {helperText}
        </Text>
      )}
    </View>
  );
};
