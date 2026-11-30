import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { OnboardingStackParamList } from '@/app/navigation/types';
import { Button } from '@/shared/components/ui/Button';
import { ScreenContainer } from '@/shared/components/layout';

type Onboarding2ScreenProps = NativeStackScreenProps<OnboardingStackParamList, 'Onboarding2'>;

/**
 * Page 2 d'onboarding - Transparence sur les charges & loyers
 */
export const Onboarding2Screen: React.FC<Onboarding2ScreenProps> = ({ navigation }) => {
  const handleNext = () => {
    navigation.navigate('Onboarding3');
  };

  const handlePrevious = () => {
    navigation.goBack();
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

      {/* Scrollable Content */}
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 mb-6">
        {/* Badge - Statut */}
        <View className="mb-6">
          <View className="flex-row items-center gap-2 bg-blue-50 px-4 py-3 rounded-full self-start">
            <MaterialCommunityIcons
              name="lightning-bolt"
              size={14}
              color="#005A71"
            />
            <Text className="font-sora-semibold text-xs text-brand-deep">
              À fêtevé actif · Fév. 2025
            </Text>
            <MaterialCommunityIcons
              name="check-circle"
              size={14}
              color="#34A853"
            />
            <Text className="font-sora-semibold text-xs text-green-600">
              Vérifié SHA-256
            </Text>
          </View>
        </View>

        {/* Charges Card */}
        <View className="bg-gradient-to-br from-brand-tint to-blue-100 rounded-3xl p-6 mb-6">
          {/* Row 1: SBEE ELEC + SONEB EAU */}
          <View className="flex-row gap-4 mb-4">
            {/* SBEE ELEC */}
            <View className="flex-1 bg-white/60 rounded-2xl p-4">
              <View className="flex-row items-center gap-2 mb-2">
                <MaterialCommunityIcons
                  name="lightning-bolt"
                  size={18}
                  color="#FF9500"
                />
                <Text className="font-sora-semibold text-xs text-content-main">
                  SBEE ELEC.
                </Text>
              </View>
              <Text className="font-sora-bold text-lg text-brand-deep mb-1">
                04 892 kWh
              </Text>
              <Text className="font-sora text-xs text-content-muted">
                Puissance
              </Text>
              <Text className="font-sora-semibold text-lg text-brand-deep">
                18 450 F
              </Text>
            </View>

            {/* SONEB EAU */}
            <View className="flex-1 bg-white/60 rounded-2xl p-4">
              <View className="flex-row items-center gap-2 mb-2">
                <MaterialCommunityIcons
                  name="water"
                  size={18}
                  color="#00A8E8"
                />
                <Text className="font-sora-semibold text-xs text-content-main">
                  SONEB EAU
                </Text>
              </View>
              <Text className="font-sora-bold text-lg text-brand-deep mb-1">
                01 247 m³
              </Text>
              <Text className="font-sora text-xs text-content-muted">
                Puissance
              </Text>
              <Text className="font-sora-semibold text-lg text-brand-deep">
                6 200 F
              </Text>
            </View>
          </View>

          {/* Row 2: Validation + Accord */}
          <View className="flex-row gap-3 mb-4">
            <View className="flex-1 flex-row items-center gap-2 bg-white/50 rounded-full px-3 py-2">
              <MaterialCommunityIcons
                name="account-check"
                size={16}
                color="#005A71"
              />
              <Text className="font-sora-semibold text-xs text-brand-deep flex-1">
                Validation croisée
              </Text>
            </View>
            <View className="flex-1 flex-row items-center gap-2 bg-green-100 rounded-full px-3 py-2">
              <MaterialCommunityIcons
                name="check-circle"
                size={16}
                color="#34A853"
              />
              <Text className="font-sora-semibold text-xs text-green-600 flex-1">
                ACCORD 100%
              </Text>
            </View>
          </View>

          {/* QUITTANCE OFFICIELLE */}
          <View className="bg-blue-50 rounded-2xl p-4 flex-row items-center gap-3">
            <View className="flex-1">
              <Text className="font-sora-semibold text-xs text-content-muted mb-1">
                QUITTANCE OFFICIELLE
              </Text>
              <Text className="font-sora-bold text-lg text-brand-deep">
                224 650 FCFA
              </Text>
              <View className="flex-row items-center gap-1 mt-1">
                <MaterialCommunityIcons
                  name="shield-check"
                  size={14}
                  color="#34A853"
                />
                <Text className="font-sora text-xs text-content-muted">
                  Scellé & Confirmé AROP
                </Text>
              </View>
            </View>
            <MaterialCommunityIcons
              name="file-document-outline"
              size={32}
              color="#005A71"
            />
          </View>
        </View>

        {/* Pagination Dots */}
        <View className="flex-row justify-center gap-2 mb-8">
          <View className="w-2 h-2 rounded-full bg-content-muted" />
          <View className="w-2 h-2 rounded-full bg-brand-tint" />
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-line" />
        </View>

        {/* Content section */}
        <View className="mb-8">
          <Text className="font-sora-bold text-2xl text-brand-deep mb-4 leading-tight">
            Transparence totale sur les charges & loyers
          </Text>
          <Text className="font-sora text-sm text-content-muted leading-relaxed">
            Finí les litiges de fin de mois. Calculez vos factures d'eau et d'électricité au réel, validez les relevés ensemble et générez des quittances instantanées infalsifiables.
          </Text>
        </View>
      </ScrollView>

      {/* Navigation Buttons */}
      <View className="flex-row gap-4 pb-6">
        <TouchableOpacity
          onPress={handlePrevious}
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
