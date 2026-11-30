import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '@/app/navigation/types';
import { Button } from '@/shared/components/ui/Button';
import { Logo } from '@/shared/components/ui/Logo';
import { ScreenContainer } from '@/shared/components/layout';
import { apiClient, type TokenResource } from '@/shared/api';
import { useSessionStore } from '@/shared/store/sessionStore';
import { getErrorMessage } from '@/shared/utils/errorHandler';

type OtpScreenProps = NativeStackScreenProps<AuthStackParamList, 'Otp'>;

/**
 * Écran de vérification OTP
 */
export const OtpScreen: React.FC<OtpScreenProps> = ({ route, navigation }) => {
  const { identifier } = route.params;

  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(46);
  const [isExpired, setIsExpired] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const setTokens = useSessionStore((s) => s.setTokens);

  useEffect(() => {
    if (isExpired) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isExpired]);

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(0, 1);
    setOtp(newOtp);

    if (value && index < 5) {
      setFocusedIndex(index + 1);
    }

    if (error) setError('');
  };

  const handleOtpBackspace = (index: number) => {
    if (index > 0 && !otp[index]) {
      setFocusedIndex(index - 1);
    }
  };

  const handleVerifyOtp = async () => {
    const code = otp.join('');

    if (code.length !== 6) {
      setError('Veuillez entrer 6 chiffres');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await apiClient.verifyOtp({
        identifier,
        code,
      });

      const data = response.data as TokenResource;
      setTokens(data.access_token, data.refresh_token);
      // RootNavigator détectera le changement et naviguera automatiquement
    } catch (err: any) {
      console.error('OTP verification error:', err);
      const errorMessage = getErrorMessage(err, 'Code invalide ou expiré');
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    try {
      await apiClient.requestOtp({ identifier });
      setOtp(['', '', '', '', '', '']);
      setTimeLeft(46);
      setIsExpired(false);
      setFocusedIndex(0);
      setError('');
      Alert.alert('Succès', 'Nouveau code envoyé');
    } catch (err: any) {
      const errorMessage = getErrorMessage(err, 'Erreur lors du renvoi');
      Alert.alert('Erreur', errorMessage);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <ScreenContainer bgColor="bg-brand-tint" paddingX="px-6" className="pt-6">

        {/* Back Button */}
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity
            onPress={handleGoBack}
            disabled={!navigation.canGoBack()}
            className={`w-10 h-10 rounded-full ${navigation.canGoBack() ? 'bg-white/60' : 'bg-transparent'
              } items-center justify-center shadow-sm`}
          >
            {navigation.canGoBack() && (
              <MaterialCommunityIcons
                name="arrow-left"
                size={22}
                color="#005A71"
              />
            )}
          </TouchableOpacity>
          <View style={{ width: 40 }} />
        </View>

        {/* Logo */}
        <Logo className="mb-8" />

        {/* Title */}
        <Text className="font-sora-bold text-2xl text-brand-deep mb-2 text-center">
          Vérification du numéro
        </Text>

        {/* Description */}
        <Text className="font-sora text-sm text-content-muted text-center mb-2 leading-relaxed">
          Code à 6 chiffres envoyé au{' '}
          <Text className="font-sora-semibold text-brand-deep">
            {identifier}
          </Text>
          {'\n'}par SMS ou WhatsApp.
        </Text>

        {/* Edit Number Link */}
        <TouchableOpacity
          onPress={handleGoBack}
          className="mb-8 flex-row items-center justify-center gap-1"
        >
          <MaterialCommunityIcons
            name="pencil-outline"
            size={16}
            color="#005A71"
          />
          <Text className="font-sora-semibold text-xs text-brand-deep underline">
            Modifier le numéro
          </Text>
        </TouchableOpacity>

        {/* OTP Input Fields */}
        <View className="flex-row justify-between mb-6 gap-2">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              value={digit}
              placeholder={digit ? '' : '•'}
              placeholderTextColor="#94A3B8"
              onChangeText={(value) => handleOtpChange(index, value)}
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === 'Backspace') {
                  handleOtpBackspace(index);
                }
              }}
              keyboardType="number-pad"
              maxLength={1}
              className={`flex-1 h-14 w-3 rounded-2xl border-2 text-center font-sora-bold text-xl bg-white shadow-sm ${focusedIndex === index
                  ? 'border-brand-deep'
                  : 'border-transparent'
                }`}
              textAlignVertical="center"
            />
          ))}
        </View>

        {/* Error Message */}
        {error && (
          <Text className="text-red-500 text-sm text-center mb-4 font-sora bg-red-50 p-3 rounded-xl">
            {error}
          </Text>
        )}

        {/* Container Timer & Resend Card */}
        <View className="bg-white p-5 rounded-3xl mb-6 shadow-sm border border-gray-100 items-center">
          <View className="flex-row items-center justify-center gap-2 mb-3">
            <MaterialCommunityIcons
              name="clock-outline"
              size={16}
              color="#005A71"
            />
            <Text className="font-sora text-sm text-content-muted">
              Renvoyer le code dans{' '}
              <Text className="font-sora-bold text-brand-deep">
                {formatTime(timeLeft)}
              </Text>
            </Text>
          </View>

          {/* Resend Button - Intégré selon la maquette */}
          <TouchableOpacity
            onPress={handleResendCode}
            disabled={!isExpired}
            className="w-auto"
          >
            <View className={`flex-row items-center justify-center gap-2 py-2 px-6 bg-brand-tint rounded-full border border-cyan-200 ${!isExpired ? 'opacity-90' : ''}`}>
              <MaterialCommunityIcons
                name="message-text-outline"
                size={16}
                color="#005A71"
              />
              <Text className="font-sora-semibold text-sm text-brand-deep">
                Renvoyer
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Verify Button */}
        <Button
          label="Valider le code"
          onPress={handleVerifyOtp}
          loading={loading}
          disabled={isExpired}
          rightIcon={
            !loading && (
              <MaterialCommunityIcons
                name="check-circle"
                size={18}
                color="white"
              />
            )
          }
        />
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
};
