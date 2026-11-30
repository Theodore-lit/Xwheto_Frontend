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

type Onboarding5ScreenProps = NativeStackScreenProps<OnboardingStackParamList, 'Onboarding5'>;

/**
 * Page 5 d'onboarding - Assistance Xwétô-Assist
 */
export const Onboarding5Screen: React.FC<Onboarding5ScreenProps> = ({ navigation }) => {
  const handleComplete = () => {
    navigation.navigate('OnboardingComplete');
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
          onPress={handleComplete}
          className="px-4 py-2"
        >
          <Text className="font-sora-semibold text-sm text-brand-deep">Passer</Text>
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 mb-6">
        {/* Badge - En ligne */}
        <View className="mb-6">
          <View className="flex-row items-center gap-2 bg-blue-50 px-4 py-3 rounded-full self-start">
            <MaterialCommunityIcons
              name="check-circle"
              size={14}
              color="#005A71"
            />
            <Text className="font-sora-semibold text-xs text-brand-deep">
              Xwétô-Assist
            </Text>
            <Text className="font-sora text-xs text-content-muted">
              Et l'noscure à charges
            </Text>
            <View className="flex-1" />
            <View className="bg-green-100 rounded-full px-2 py-1">
              <Text className="font-sora-semibold text-xs text-green-600">
                En ligne
              </Text>
            </View>
          </View>
        </View>

        {/* Assistance Card */}
        <View className="bg-gradient-to-br from-brand-tint to-blue-100 rounded-3xl p-6 mb-6">
          {/* Question Box */}
          <View className="bg-white/60 rounded-2xl p-4 mb-4">
            <Text className="font-sora-semibold text-sm text-brand-deep">
              Combien dois-je payer le courant ?
            </Text>
          </View>

          {/* Response Box */}
          <View className="bg-brand-tint/50 rounded-2xl p-4 mb-4">
            <Text className="font-sora text-sm text-brand-deep leading-relaxed">
              Ce mois-ci, votre part est de{' '}
              <Text className="font-sora-bold text-brand-deep">
                18 450 F pour 04 892 kWh
              </Text>
              . Voulez-vous la loger ?
            </Text>
          </View>

          {/* CTA Button */}
          <Button
            label="Payer"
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

          {/* Additional Action */}
          <View className="flex-row items-center gap-3 bg-white/60 rounded-2xl px-4 py-3">
            <MaterialCommunityIcons
              name="camera"
              size={20}
              color="#005A71"
            />
            <Text className="font-sora-semibold text-sm text-brand-deep flex-1">
              Photographier mon compteur
            </Text>
          </View>
        </View>

        {/* Pagination Dots */}
        <View className="flex-row justify-center gap-2 mb-8">
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-brand-tint" />
        </View>

        {/* Content section */}
        <View className="mb-8">
          <Text className="font-sora-bold text-2xl text-brand-deep mb-4 leading-tight">
            Posez vos questions à Xwétô-Assist
          </Text>
          <Text className="font-sora text-sm text-content-muted leading-relaxed">
            Une question sur votre loyer, vos charges ou l'application ? Obtenez une réponse immédiate, et pré-remplissez votre index en photographiant le compteur.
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
          onPress={handleComplete}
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
