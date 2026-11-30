import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface PhoneInputProps {
  /** Label du champ */
  label: string;
  /** Placeholder */
  placeholder?: string;
  /** Valeur du numéro */
  value: string;
  /** Callback de changement */
  onChangeText: (text: string) => void;
  /** Code pays sélectionné */
  countryCode?: string;
  /** Callback pour changer le code pays */
  onCountryCodeChange?: (code: string) => void;
  /** Message d'erreur */
  error?: string;
  /** Helper text */
  helperText?: string;
  /** Classe CSS additionnelle */
  className?: string;
  /** Désactivé */
  disabled?: boolean;
}

/**
 * Composant PhoneInput réutilisable
 * Gère l'input téléphone avec code pays
 */
export const PhoneInput: React.FC<PhoneInputProps> = ({
  label,
  placeholder = '97 45 88 12',
  value,
  onChangeText,
  countryCode = '+229',
  onCountryCodeChange,
  error,
  helperText,
  className = '',
  disabled = false,
}) => {
  const [showCountries, setShowCountries] = React.useState(false);

  const countries = [
    { code: '+229', flag: '🇧🇯', label: 'Bénin' },
    { code: '+233', flag: '🇬🇭', label: 'Ghana' },
    { code: '+237', flag: '🇨🇲', label: 'Cameroun' },
    { code: '+226', flag: '🇧🇫', label: 'Burkina Faso' },
    { code: '+225', flag: '🇨🇮', label: 'Côte d\'Ivoire' },
  ];

  return (
    <View className={`w-full ${className}`}>
      <Text className="font-sora-semibold text-sm text-content-main mb-2">
        {label}
      </Text>

      <View
        className={`flex-row items-center px-3 py-3 rounded-xl border-2 bg-white ${
          error ? 'border-red-500' : 'border-line'
        } ${disabled && 'opacity-50'}`}
      >
        {/* Country Code Selector */}
        <TouchableOpacity
          onPress={() => !disabled && setShowCountries(!showCountries)}
          disabled={disabled}
          className="flex-row items-center gap-1 pr-3 border-r border-line"
        >
          <Text className="text-lg">
            {countries.find((c) => c.code === countryCode)?.flag || '🇧🇯'}
          </Text>
          <Text className="font-sora-semibold text-sm text-content-main">
            {countryCode}
          </Text>
          <MaterialCommunityIcons
            name={showCountries ? 'chevron-up' : 'chevron-down'}
            size={16}
            color="#64748B"
          />
        </TouchableOpacity>

        {/* Phone Number Input */}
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
          keyboardType="phone-pad"
          editable={!disabled}
          className="text-content-main text-base ml-3"
        />
      </View>

      {/* Country Dropdown */}
      {showCountries && !disabled && (
        <View className="absolute top-24 left-0 right-0 bg-white rounded-lg border border-line shadow-lg z-10 mt-1">
          {countries.map((country) => (
            <TouchableOpacity
              key={country.code}
              onPress={() => {
                onCountryCodeChange?.(country.code);
                setShowCountries(false);
              }}
              className="flex-row items-center px-4 py-3 border-b border-line last:border-b-0"
            >
              <Text className="text-xl mr-2">{country.flag}</Text>
              <Text className="font-sora text-sm text-content-main flex-1">
                {country.label}
              </Text>
              <Text className="font-sora-semibold text-xs text-content-muted">
                {country.code}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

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
