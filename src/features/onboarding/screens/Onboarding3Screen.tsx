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

type Onboarding3ScreenProps = NativeStackScreenProps<OnboardingStackParamList, 'Onboarding3'>;

/**
 * Page 3 d'onboarding - Paiement des loyers
 */
export const Onboarding3Screen: React.FC<Onboarding3ScreenProps> = ({ navigation }) => {
  const handleNext = () => {
    navigation.navigate('Onboarding4');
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
              name="calendar-today"
              size={14}
              color="#005A71"
            />
            <Text className="font-sora-semibold text-xs text-brand-deep">
              À loyer de novembre
            </Text>
            <MaterialCommunityIcons
              name="information"
              size={14}
              color="#005A71"
            />
            <Text className="font-sora-semibold text-xs text-brand-deep">
              Échéance 05/11
            </Text>
          </View>
        </View>

        {/* Loyer Payment Card */}
        <View className="bg-gradient-to-br from-brand-tint to-blue-100 rounded-3xl p-6 mb-6">
          {/* Loyer à Payer */}
          <View className="bg-white/60 rounded-2xl p-5 mb-4">
            <Text className="font-sora-semibold text-xs text-content-muted mb-2">
              LOYER À PAYER
            </Text>
            <Text className="font-sora-bold text-4xl text-brand-deep mb-2">
              75 000
            </Text>
            <Text className="font-sora-bold text-xl text-brand-deep">
              FCFA
            </Text>
          </View>

          {/* Payer Maintenant Button */}
          <Button
            label="Payer maintenant"
            onPress={() => {}}
            rightIcon={
              <MaterialCommunityIcons
                name="cash-multiple"
                size={18}
                color="white"
              />
            }
            className="mb-4"
          />

          {/* Payment Methods */}
          <View className="flex-row gap-3 mb-4">
            {/* Mobile Money */}
            <TouchableOpacity className="flex-1 border-2 border-brand-deep rounded-2xl p-4 bg-white/40 items-center">
              <MaterialCommunityIcons
                name="cellphone"
                size={24}
                color="#005A71"
              />
              <Text className="font-sora-semibold text-xs text-brand-deep mt-2 text-center">
                Mobile Money
              </Text>
              <Text className="font-sora text-xs text-content-muted">
                Actif
              </Text>
            </TouchableOpacity>

            {/* Espèces */}
            <TouchableOpacity className="flex-1 border-2 border-line rounded-2xl p-4 bg-gray-50 items-center opacity-60">
              <MaterialCommunityIcons
                name="cash"
                size={24}
                color="#64748B"
              />
              <Text className="font-sora-semibold text-xs text-content-muted mt-2 text-center">
                Espèces
              </Text>
              <Text className="font-sora text-xs text-gray-400">
                Bientôt disponible
              </Text>
            </TouchableOpacity>
          </View>

          {/* Confirmation Info */}
          <View className="flex-row items-center gap-2 bg-green-100 rounded-full px-3 py-2">
            <MaterialCommunityIcons
              name="check-circle"
              size={16}
              color="#34A853"
            />
            <Text className="font-sora-semibold text-xs text-green-600 flex-1">
              Reçu PDF généré
            </Text>
            <MaterialCommunityIcons
              name="check-circle"
              size={14}
              color="#34A853"
            />
            <Text className="font-sora-semibold text-xs text-green-600">
              Infalsifiable
            </Text>
          </View>
        </View>

        {/* Pagination Dots */}
        <View className="flex-row justify-center gap-2 mb-8">
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-brand-tint" />
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-line" />
        </View>

        {/* Content section */}
        <View className="mb-8">
          <Text className="font-sora-bold text-2xl text-brand-deep mb-4 leading-tight">
            Payez votre loyer en 2 minutes
          </Text>
          <Text className="font-sora text-sm text-content-muted leading-relaxed">
            Réglez en ligne par Mobile Money ou enregistrez un prélèvement en espèces. Un reçu officiel est généré automatiquement dans les deux cas.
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
