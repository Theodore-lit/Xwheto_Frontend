import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, ScrollView, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface PhoneInputNativeProps {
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
 * Composant PhoneInputNative réutilisable
 * Input téléphone simplifié compatible avec Expo web
 */
export const PhoneInputNative: React.FC<PhoneInputNativeProps> = ({
  label,
  placeholder = '97 45 88 12',
  value,
  onChangeText,
  countryCode = 'BJ',
  onCountryCodeChange,
  error,
  helperText,
  className = '',
  disabled = false,
}) => {
  const [showCountries, setShowCountries] = useState(false);

  const countries = [
    { code: 'BJ', flag: '🇧🇯', label: 'Bénin', dial: '+229' },
    { code: 'GH', flag: '🇬🇭', label: 'Ghana', dial: '+233' },
    { code: 'CM', flag: '🇨🇲', label: 'Cameroun', dial: '+237' },
    { code: 'BF', flag: '🇧🇫', label: 'Burkina Faso', dial: '+226' },
    { code: 'CI', flag: '🇨🇮', label: 'Côte d\'Ivoire', dial: '+225' },
  ];

  const selectedCountry = countries.find((c) => c.code === countryCode);

  const handleSelectCountry = (code: string) => {
    onCountryCodeChange?.(code);
    setShowCountries(false);
  };

  return (
    <View className={`w-full ${className}`}>
      <Text className="font-sora-semibold text-sm text-content-main mb-2">
        {label}
      </Text>

      {/* Input Field */}
      <View
        className={`flex-row items-center px-3 py-3 rounded-xl border-2 bg-white ${
          error ? 'border-red-500' : 'border-line'
        } ${disabled && 'opacity-50'}`}
      >
        {/* Country Selector Button */}
        <TouchableOpacity
          onPress={() => !disabled && setShowCountries(true)}
          disabled={disabled}
          className="flex-row items-center gap-1 pr-3 border-r border-line"
          style={[Platform.OS === 'web' && ({ outlineStyle: 'none' } as any)]}
        >
          <Text className="text-lg">
            {selectedCountry?.flag || '🇧🇯'}
          </Text>
          <Text className="font-sora-semibold text-sm text-content-main">
            {selectedCountry?.dial || '+229'}
          </Text>
          <MaterialCommunityIcons
            name="chevron-down"
            size={16}
            color="#64748B"
          />
        </TouchableOpacity>

        {/* Phone Number Input */}
        <TextInput
          style={[{ flex: 1, fontFamily: 'Sora-Regular' }, Platform.OS === 'web' && ({ outlineStyle: 'none' } as any)]}
          placeholder={placeholder}
          placeholderTextColor="#64748B"
          value={value}
          onChangeText={onChangeText}
          keyboardType="phone-pad"
          editable={!disabled}
          className="text-content-main text-base ml-3"
        />
      </View>

      {/* Country Picker Modal */}
      <Modal
        visible={showCountries}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCountries(false)}
      >
        {/* Backdrop */}
        <TouchableOpacity
          className="flex-1 bg-black/50"
          onPress={() => setShowCountries(false)}
          activeOpacity={1}
        >
          {/* Modal Content */}
          <View className="flex-1 justify-center items-center">
            <View className="bg-white rounded-2xl w-4/5 max-h-96 overflow-hidden">
              {/* Header */}
              <View className="bg-brand-tint px-6 py-4 flex-row items-center justify-between">
                <Text className="font-sora-semibold text-lg text-brand-deep">
                  Pays
                </Text>
                <TouchableOpacity
                  onPress={() => setShowCountries(false)}
                  className="w-8 h-8 rounded-full items-center justify-center"
                >
                  <MaterialCommunityIcons
                    name="close"
                    size={20}
                    color="#005A71"
                  />
                </TouchableOpacity>
              </View>

              {/* Countries List */}
              <ScrollView className="py-2">
                {countries.map((country) => (
                  <TouchableOpacity
                    key={country.code}
                    onPress={() => handleSelectCountry(country.code)}
                    className={`flex-row items-center px-6 py-4 border-b border-line ${
                      country.code === countryCode ? 'bg-brand-tint/20' : ''
                    }`}
                  >
                    <Text className="text-2xl mr-3">{country.flag}</Text>
                    <View className="flex-1">
                      <Text className="font-sora-semibold text-sm text-content-main">
                        {country.label}
                      </Text>
                      <Text className="font-sora text-xs text-content-muted">
                        {country.dial}
                      </Text>
                    </View>
                    {country.code === countryCode && (
                      <MaterialCommunityIcons
                        name="check"
                        size={20}
                        color="#005A71"
                      />
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Error Message */}
      {error && (
        <Text className="text-red-500 text-xs mt-1 font-sora">
          {error}
        </Text>
      )}

      {/* Helper Text */}
      {helperText && !error && (
        <Text className="text-content-muted text-xs mt-1 font-sora">
          {helperText}
        </Text>
      )}
    </View>
  );
};
