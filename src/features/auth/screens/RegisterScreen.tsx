
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { AuthStackParamList } from '@/app/navigation/types';
import { Button } from '@/shared/components/ui/Button';
import { FormField } from '@/shared/components/ui/FormField';
import { PhoneInputNative } from '@/shared/components/ui/PhoneInputNative';
import { Checkbox } from '@/shared/components/ui/Checkbox';
import { Logo } from '@/shared/components/ui/Logo';
import { ScreenContainer } from '@/shared/components/layout';

import { apiClient } from '@/shared/api';
import { useSessionStore } from '@/shared/store/sessionStore';
import { getErrorMessage } from '@/shared/utils/errorHandler';

type RegisterScreenProps = NativeStackScreenProps<
  AuthStackParamList,
  'Register'
>;

interface FormState {
  fullName: string;
  phoneNumber: string;
  phoneCountryCode: string;
  email: string;
  password: string;
  passwordConfirm: string;
  agreeToTerms: boolean;
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  email?: string;
  password?: string;
  passwordConfirm?: string;
  agreeToTerms?: string;
  general?: string;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  navigation,
}) => {
  const [formState, setFormState] = useState<FormState>({
    fullName: '',
    phoneNumber: '',
    phoneCountryCode: 'BJ',
    email: '',
    password: '',
    passwordConfirm: '',
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const setTokens = useSessionStore((s) => s.setTokens);

  // ================= VALIDATION =================

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formState.fullName.trim()) {
      newErrors.fullName = 'Le nom complet est obligatoire';
    }

    if (!formState.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Le numéro de téléphone est obligatoire';
    }

    if (!formState.email.trim()) {
      newErrors.email = "L'email est obligatoire";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)
    ) {
      newErrors.email = 'Email invalide';
    }

    if (!formState.password || formState.password.length < 8) {
      newErrors.password =
        'Le mot de passe doit contenir au moins 8 caractères';
    }

    if (!formState.passwordConfirm) {
      newErrors.passwordConfirm =
        'La confirmation du mot de passe est obligatoire';
    } else if (formState.password !== formState.passwordConfirm) {
      newErrors.passwordConfirm =
        'Les mots de passe ne correspondent pas';
    }

    if (!formState.agreeToTerms) {
      newErrors.agreeToTerms =
        'Vous devez accepter les conditions générales';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ================= INSCRIPTION =================

  const handleRegister = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setErrors({});

    try {
      // 1. Création du compte

      const response = await apiClient.register({
        full_name: formState.fullName,
        phone: formState.phoneNumber,
        email: formState.email,
        password: formState.password,
      });

      // 2. Demande du code OTP

      try {
        await apiClient.requestOtp({
          identifier: formState.email,
          purpose: 'email_verification',
        });
      } catch (otpError) {
        console.warn('OTP request failed:', otpError);
      }

      // 3. Navigation vers la vérification OTP

      navigation.navigate('Otp', {
        identifier: formState.email,
      });

    } catch (error: any) {
      console.error('Register error:', error);

      const errorMessage = getErrorMessage(
        error,
        "Erreur lors de l'inscription"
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

  // ================= INTERFACE =================

  return (
    <ScreenContainer
      bgColor="bg-brand-tint"
      paddingX="px-0"
      bottomPadding={0}
    >

      {/* ==========================================
          HEADER IMMOBILIER
      ========================================== */}

      <ImageBackground
        source={require('../../../../assets/family_image.jpg')}
        resizeMode="cover"
        style={{
          width: '100%',
          height: 350,
        }}
      >

        {/* Dégradé de protection */}

        <LinearGradient
          colors={[
            'rgba(227, 240, 242, 0.86)',
            'rgba(227, 240, 242, 0.76)',
            'rgba(227, 240, 242, 0.90)',
          ]}
          style={StyleSheet.absoluteFillObject}
        />

        <View className="flex-1 px-6 pt-5">

          {/* Retour */}

          <TouchableOpacity
            onPress={handleGoBack}
            disabled={!navigation.canGoBack()}
            className={`w-10 h-10 rounded-full items-center justify-center ${
              navigation.canGoBack()
                ? 'bg-white/70'
                : 'bg-transparent'
            }`}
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

          <View className="items-center mt-4 mb-5">

            {/* <View className="w-24 h-24 bg-white rounded-[28px] items-center justify-center shadow-sm">
              <Logo size={65} />
            </View> */}
            <Logo className="mb-8" />

          </View>

          {/* Présentation */}

          <View className="items-center">

            <Text className="font-sora-bold text-3xl text-brand-deep mb-2">
              Créer un compte
            </Text>

            <Text className="font-sora text-sm text-content-muted text-center leading-6">
              Rejoignez la gestion locative transparente
              {'\n'}
              et sécurisée à Cotonou et partout au Bénin.
            </Text>

            <View className="w-12 h-1 bg-app-btn rounded-full mt-4" />

          </View>

        </View>

      </ImageBackground>

      {/* ==========================================
          CARTE D'INSCRIPTION
      ========================================== */}

      <View className="bg-white mx-4 -mt-9 rounded-[32px] px-6 pt-7 pb-8 shadow-lg">

        {/* Introduction */}

        <View className="flex-row items-center mb-7">

          <View className="w-14 h-14 rounded-2xl bg-brand-tint items-center justify-center mr-3">

            <MaterialCommunityIcons
              name="account-plus-outline"
              size={27}
              color="#005A71"
            />

          </View>

          <View className="flex-1">

            <Text className="font-sora-bold text-base text-brand-deep">
              Informations personnelles
            </Text>

            <Text className="font-sora text-xs text-content-muted mt-1">
              Remplissez les champs pour créer votre compte.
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

        {/* ======================================
            FORMULAIRE
        ====================================== */}

        <View className="gap-5 mb-6">

          {/* Nom complet */}

          <FormField
            label="Nom complet et Prénoms"
            placeholder="Ex : Koffi Ashodian"
            value={formState.fullName}
            onChangeText={(text) => {
              setFormState((prev) => ({
                ...prev,
                fullName: text,
              }));

              if (errors.fullName) {
                setErrors((prev) => ({
                  ...prev,
                  fullName: undefined,
                }));
              }
            }}
            leftIcon="account"
            error={errors.fullName}
            required
          />

          {/* Téléphone Mobile Money */}

          <PhoneInputNative
            label="Numéro de téléphone Mobile Money"
            placeholder="97 45 88 12"
            value={formState.phoneNumber}
            onChangeText={(text) => {
              setFormState((prev) => ({
                ...prev,
                phoneNumber: text,
              }));

              if (errors.phoneNumber) {
                setErrors((prev) => ({
                  ...prev,
                  phoneNumber: undefined,
                }));
              }
            }}
            countryCode={formState.phoneCountryCode}
            onCountryCodeChange={(code) =>
              setFormState((prev) => ({
                ...prev,
                phoneCountryCode: code,
              }))
            }
            error={errors.phoneNumber}
          />

          {/* Email */}

          <FormField
            label="Adresse email"
            placeholder="Ex : nom@gmail.com"
            value={formState.email}
            onChangeText={(text) => {
              setFormState((prev) => ({
                ...prev,
                email: text,
              }));

              if (errors.email) {
                setErrors((prev) => ({
                  ...prev,
                  email: undefined,
                }));
              }
            }}
            type="email"
            leftIcon="email"
            error={errors.email}
            required
          />

          {/* Mot de passe */}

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
            helperText="Minimum 8 caractères"
            required
          />

          {/* Confirmation */}

          <FormField
            label="Confirmer le mot de passe"
            placeholder="••••••••"
            value={formState.passwordConfirm}
            onChangeText={(text) => {
              setFormState((prev) => ({
                ...prev,
                passwordConfirm: text,
              }));

              if (errors.passwordConfirm) {
                setErrors((prev) => ({
                  ...prev,
                  passwordConfirm: undefined,
                }));
              }
            }}
            type="password"
            leftIcon="lock"
            error={errors.passwordConfirm}
            required
          />

        </View>

        {/* ======================================
            ACCEPTATION DES CONDITIONS
        ====================================== */}

        <View className="mb-5">

          <Checkbox
            checked={formState.agreeToTerms}
            onPress={() =>
              setFormState((prev) => ({
                ...prev,
                agreeToTerms: !prev.agreeToTerms,
              }))
            }
            label={
              <Text className="font-sora text-xs text-content-main leading-5">
                J'accepte les{' '}
                <Text className="font-sora-semibold text-app-btn">
                  Conditions Générales d'Utilisation (CGU)
                </Text>
                {' '}et la charte de transparence foncière de la République du Bénin.
              </Text>
            }
          />

          {errors.agreeToTerms && (

            <Text className="text-red-500 text-xs mt-2 font-sora">
              {errors.agreeToTerms}
            </Text>

          )}

        </View>

        {/* ======================================
            INDICATEUR DE SÉCURITÉ
        ====================================== */}

        <View className="flex-row items-center mb-6">

          <View className="w-8 h-8 rounded-full bg-green-50 items-center justify-center mr-2">

            <MaterialCommunityIcons
              name="shield-check"
              size={19}
              color="#34A853"
            />

          </View>

          <View className="flex-1">

            <Text className="font-sora-semibold text-xs text-brand-deep">
              Inscription sécurisée
            </Text>

            <Text className="font-sora text-[10px] text-content-muted mt-1">
              Vos informations personnelles sont protégées.
            </Text>

          </View>

        </View>

        {/* ======================================
            BOUTON D'INSCRIPTION
        ====================================== */}

        <Button
          label="Créer mon compte"
          onPress={handleRegister}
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

        {/* ======================================
            CONNEXION
        ====================================== */}

        <View className="flex-row items-center mb-6">

          <View className="flex-1 h-px bg-line" />

          <Text className="mx-4 font-sora text-xs text-content-muted">
            Déjà parmi nous ?
          </Text>

          <View className="flex-1 h-px bg-line" />

        </View>

        <TouchableOpacity
          onPress={() => navigation.replace('Login')}
          activeOpacity={0.75}
          className="h-14 rounded-full border border-line items-center justify-center flex-row gap-2"
        >

          <MaterialCommunityIcons
            name="login"
            size={19}
            color="#005A71"
          />

          <Text className="font-sora-semibold text-sm text-brand-deep">
            Se connecter
          </Text>

        </TouchableOpacity>

      </View>

      {/* ==========================================
          FOOTER
      ========================================== */}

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
