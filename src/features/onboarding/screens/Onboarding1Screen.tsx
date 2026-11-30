import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { OnboardingStackParamList } from '@/app/navigation/types';
import { Button } from '@/shared/components/ui/Button';
import { ScreenContainer } from '@/shared/components/layout';

type Onboarding1ScreenProps = NativeStackScreenProps<OnboardingStackParamList, 'Onboarding1'>;

/**
 * Page 1 d'onboarding - Présentation de la plateforme
 */
export const Onboarding1Screen: React.FC<Onboarding1ScreenProps> = ({ navigation }) => {
  const handleNext = () => {
    navigation.navigate('Onboarding2');
  };

  return (
    <ScreenContainer bgColor="bg-white" paddingX="px-6" className="justify-between">
      {/* Header avec logo et Passer */}
      <View className="flex-row items-center justify-between pt-6 mb-8">
        <Text className="font-sora-bold text-lg text-brand-deep">Xwétô</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('OnboardingComplete')}
          className="px-4 py-2"
        >
          <Text className="font-sora-semibold text-sm text-brand-deep">Passer</Text>
        </TouchableOpacity>
      </View>

      {/* Badge - Statut actuel */}
      <View className="mb-6">
        <View className="flex-row items-center gap-2 bg-blue-50 px-4 py-3 rounded-full self-start">
          <MaterialCommunityIcons
            name="check-circle"
            size={16}
            color="#005A71"
          />
          <Text className="font-sora-semibold text-xs text-brand-deep">
            Bâtim · Espace logement
          </Text>
          <MaterialCommunityIcons
            name="check-circle"
            size={16}
            color="#34A853"
          />
          <Text className="font-sora-semibold text-xs text-green-600">
            Certifié
          </Text>
        </View>
      </View>

      {/* Résidence card */}
      <View className="bg-gradient-to-br from-brand-tint to-blue-100 rounded-3xl p-6 mb-6">
        {/* Header de la card */}
        <View className="flex-row items-start justify-between mb-4">
          <View className="flex-1">
            <View className="flex-row items-center gap-2 mb-2">
              <MaterialCommunityIcons
                name="home-city"
                size={24}
                color="#005A71"
              />
              <View>
                <Text className="font-sora-bold text-sm text-brand-deep">
                  Résidence Le Bélier
                </Text>
                <Text className="font-sora text-xs text-content-muted">
                  Cotonou · Akossombo · 4 logis
                </Text>
              </View>
            </View>
          </View>
          <View className="bg-white/80 rounded-full px-3 py-1">
            <Text className="font-sora-semibold text-xs text-green-600">
              LOYERS 0
            </Text>
          </View>
        </View>

        {/* Features de la résidence */}
        <View className="bg-white/60 rounded-2xl p-4 mb-4">
          <View className="flex-row items-center gap-3">
            <MaterialCommunityIcons
              name="check"
              size={16}
              color="#34A853"
            />
            <Text className="font-sora text-xs text-content-main flex-1">
              Conforme foncière ANCF
            </Text>
            <Text className="font-sora-semibold text-xs text-brand-deep">
              90% confirmé
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View className="flex-row gap-4">
          <View className="flex-1 bg-white/50 rounded-2xl p-3 items-center">
            <MaterialCommunityIcons
              name="mailbox"
              size={20}
              color="#005A71"
            />
            <Text className="font-sora-semibold text-xs text-brand-deep mt-1">
              Quittances
            </Text>
            <Text className="font-sora text-xs text-content-muted">
              Maîtrisés
            </Text>
          </View>
          <View className="flex-1 bg-white/50 rounded-2xl p-3 items-center">
            <MaterialCommunityIcons
              name="cash-multiple"
              size={20}
              color="#005A71"
            />
            <Text className="font-sora-semibold text-xs text-brand-deep mt-1">
              Charges
            </Text>
            <Text className="font-sora text-xs text-content-muted">
              Suivies
            </Text>
          </View>
          <View className="flex-1 bg-white/50 rounded-2xl p-3 items-center">
            <MaterialCommunityIcons
              name="shield-account"
              size={20}
              color="#005A71"
            />
            <Text className="font-sora-semibold text-xs text-brand-deep mt-1">
              Documents
            </Text>
            <Text className="font-sora text-xs text-content-muted">
              100% digital
            </Text>
          </View>
        </View>
      </View>

      {/* Content section */}
      <View className="mb-12">
        <Text className="font-sora-bold text-2xl text-brand-deep mb-4 leading-tight">
          Gérez ou suivez votre logement, au même endroit
        </Text>
        <Text className="font-sora text-sm text-content-muted leading-relaxed">
          Que vous louerez bien ou que vous en confiez un, Xwétô rassemble loyers, charges, documents et échanges dans une seule application.
        </Text>
      </View>

      {/* Navigation Buttons */}
      <View className="flex-row gap-4 pb-6">
        <TouchableOpacity
          onPress={() => navigation.navigate('OnboardingComplete')}
          className="flex-1 border-2 border-brand-deep rounded-full h-14 items-center justify-center"
        >
          <Text className="font-sora-semibold text-sm text-brand-deep">
            Précédent
          </Text>
        </TouchableOpacity>
        <Button
          label="Suivant"
          onPress={handleNext}
          rightIcon={
            <MaterialCommunityIcons
              name="arrow-right"
              size={18}
              color="white"
            />
          }
          className="flex-1"
        />
      </View>
    </ScreenContainer>
  );
};
