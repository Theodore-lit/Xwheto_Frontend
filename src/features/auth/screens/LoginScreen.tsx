
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ImageBackground,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { AuthStackParamList } from '@/app/navigation/types';
import { Button } from '@/shared/components/ui/Button';
import { FormField } from '@/shared/components/ui/FormField';
import { Logo } from '@/shared/components/ui/Logo';
import { apiClient, type TokenResource } from '@/shared/api';
import { useSessionStore } from '@/shared/store/sessionStore';
import { ScreenContainer } from '@/shared/components/layout';
import { getErrorMessage } from '@/shared/utils/errorHandler';

type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;

interface FormState {
  emailOrPhone: string;
  password: string;
}

interface FormErrors {
  emailOrPhone?: string;
  password?: string;
  general?: string;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const [formState, setFormState] = useState<FormState>({
    emailOrPhone: '',
    password: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const setTokens = useSessionStore((s) => s.setTokens);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formState.emailOrPhone.trim()) {
      newErrors.emailOrPhone = 'Email ou téléphone est obligatoire';
    }

    if (!formState.password.trim()) {
      newErrors.password = 'Le mot de passe est obligatoire';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setErrors({});

    try {
      const response = await apiClient.login({
        identifier: formState.emailOrPhone,
        password: formState.password,
      });

      const data = response.data as TokenResource;
      setTokens(data.access_token, data.refresh_token);
    } catch (error: any) {
      console.error('Login error:', error);

      const errorMessage = getErrorMessage(
        error,
        'Identifiants incorrects'
      );

      setErrors((prev) => ({
        ...prev,
        general: errorMessage,
      }));
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <ScreenContainer
      bgColor="bg-brand-tint"
      paddingX="px-0"
      bottomPadding={0}
    >

      {/* HEADER IMMOBILIER */}

      <ImageBackground
        source={require('../../../../assets/images/login-property.png')}
        resizeMode="cover"
        style={{ height: 365, width: '100%' }}
      >
        {/* Voile turquoise pour conserver la lisibilité */}

        <View className="flex-1 bg-brand-tint/75 px-6 pt-5">

          {/* Navigation */}

          <TouchableOpacity
            onPress={handleGoBack}
            disabled={!navigation.canGoBack()}
            className="w-10 h-10 rounded-full bg-white/70 items-center justify-center"
          >
            {navigation.canGoBack() && (
              <MaterialCommunityIcons
                name="arrow-left"
                size={23}
                color="#005A71"
              />
            )}
          </TouchableOpacity>

          {/* Logo */}

          {/* <View className="items-center mt-5 mb-5">
            <View className="w-24 h-24 rounded-[28px] bg-white items-center justify-center shadow-sm">
              <Logo size={65} />
            </View>
          </View> */}

          <Logo className="mb-8" />

          {/* Titre */}

          <View className="items-center">
            <Text className="font-sora-bold text-3xl text-brand-deep mb-2">
              Connexion
            </Text>

            <Text className="font-sora text-sm text-content-main text-center leading-6">
              Bienvenue · Connectez-vous pour continuer
            </Text>
          </View>

        </View>
      </ImageBackground>

      {/* CARTE DU FORMULAIRE */}

      <View className="bg-white mx-4 -mt-10 rounded-t-[32px] rounded-b-[32px] px-6 pt-8 pb-8 shadow-lg">

        {/* Introduction */}

        <View className="flex-row items-center mb-7">

          <View className="w-14 h-14 rounded-2xl bg-brand-tint items-center justify-center mr-3">
            <MaterialCommunityIcons
              name="shield-account-outline"
              size={27}
              color="#005A71"
            />
          </View>

          <View className="flex-1">
            <Text className="font-sora-bold text-base text-brand-deep">
              Espace sécurisé
            </Text>

            <Text className="font-sora text-xs text-content-muted mt-1">
              Accédez à votre espace personnel.
            </Text>
          </View>

        </View>

        {/* Erreur générale */}

        {errors.general && (
          <View className="bg-red-50 border border-red-100 rounded-2xl p-4 mb-5 flex-row items-center">
            <MaterialCommunityIcons
              name="alert-circle-outline"
              size={20}
              color="#EF4444"
            />

            <Text className="text-red-500 text-sm ml-2 flex-1 font-sora">
              {errors.general}
            </Text>
          </View>
        )}

        {/* Champs */}

        <View className="gap-6">

          <FormField
            label="Email ou Téléphone"
            placeholder="Ex : nom@email.com ou 01 54 00 00 00"
            value={formState.emailOrPhone}
            onChangeText={(text) => {
              setFormState((prev) => ({
                ...prev,
                emailOrPhone: text,
              }));

              if (errors.emailOrPhone) {
                setErrors((prev) => ({
                  ...prev,
                  emailOrPhone: undefined,
                }));
              }
            }}
            leftIcon="account"
            error={errors.emailOrPhone}
            required
          />

          <FormField
            label="Mot de passe"
            placeholder="••••••••"
            value={formState.password}
            onChangeText={(text) => {
              setFormState((prev) => ({
                ...prev,
                password: text,
              }));

              if (errors.password) {
                setErrors((prev) => ({
                  ...prev,
                  password: undefined,
                }));
              }
            }}
            type="password"
            leftIcon="lock"
            error={errors.password}
            required
          />

        </View>

        {/* Mot de passe oublié */}

        <TouchableOpacity
          onPress={() => {
            Alert.alert(
              'À venir',
              'Fonction de réinitialisation en développement'
            );
          }}
          className="items-end mt-4 mb-7"
        >
          <Text className="font-sora-semibold text-xs text-app-btn">
            Mot de passe oublié ?
          </Text>
        </TouchableOpacity>

        {/* Connexion principale */}

        <Button
          label="Se connecter"
          onPress={handleLogin}
          loading={loading}
          rightIcon={
            !loading ? (
              <MaterialCommunityIcons
                name="arrow-right"
                size={21}
                color="white"
              />
            ) : undefined
          }
          className="mb-7"
        />

        {/* Séparateur */}

        <View className="flex-row items-center mb-6">
          <View className="flex-1 h-px bg-line" />

          <Text className="mx-4 font-sora text-xs text-content-muted">
            ou continuer avec
          </Text>

          <View className="flex-1 h-px bg-line" />
        </View>

        {/* Google */}

        <TouchableOpacity
          onPress={() => {
            Alert.alert(
              'À venir',
              'Google Sign-In en développement'
            );
          }}
          activeOpacity={0.75}
          className="h-16 rounded-full border border-line bg-white items-center justify-center flex-row gap-3 mb-7"
        >
          <MaterialCommunityIcons
            name="google"
            size={23}
            color="#4285F4"
          />

          <Text className="font-sora-semibold text-sm text-brand-deep">
            Se connecter avec Google
          </Text>
        </TouchableOpacity>

        {/* Inscription */}

        <View className="h-px bg-line mb-6" />

        <View className="flex-row flex-wrap items-center justify-center gap-1">
          <Text className="font-sora text-sm text-content-muted">
            Vous n'avez pas de compte ?
          </Text>

          <TouchableOpacity
            onPress={() => navigation.replace('Register')}
          >
            <Text className="font-sora-bold text-sm text-app-btn">
              Inscrivez-vous
            </Text>
          </TouchableOpacity>
        </View>

      </View>

      {/* FOOTER */}

      <View className="items-center py-6 px-4">
        <View className="flex-row items-center gap-2">
          <MaterialCommunityIcons
            name="home-city-outline"
            size={16}
            color="#005A71"
          />

          <Text className="font-sora text-xs text-content-muted">
            Xwétô · Votre patrimoine, en toute sérénité.
          </Text>
        </View>
      </View>

    </ScreenContainer>
  );
};
