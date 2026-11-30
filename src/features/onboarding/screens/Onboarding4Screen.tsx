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

type Onboarding4ScreenProps = NativeStackScreenProps<OnboardingStackParamList, 'Onboarding4'>;

/**
 * Page 4 d'onboarding - Synchronisation offline
 */
export const Onboarding4Screen: React.FC<Onboarding4ScreenProps> = ({ navigation }) => {
  const handleNext = () => {
    navigation.navigate('Onboarding5');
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
        {/* Badge - Hors connexion */}
        <View className="mb-6">
          <View className="flex-row items-center gap-2 bg-amber-50 px-4 py-3 rounded-full self-start">
            <MaterialCommunityIcons
              name="wifi-off"
              size={14}
              color="#FF9500"
            />
            <Text className="font-sora-semibold text-xs text-amber-700">
              Hors connexion
            </Text>
            <MaterialCommunityIcons
              name="signal-off"
              size={14}
              color="#FF9500"
            />
            <Text className="font-sora-semibold text-xs text-amber-700">
              Stockage local
            </Text>
          </View>
        </View>

        {/* Offline Features Card */}
        <View className="bg-gradient-to-br from-brand-tint to-blue-100 rounded-3xl p-6 mb-6">
          {/* Feature 1 - Relevé d'index */}
          <View className="flex-row items-start gap-4 mb-4 pb-4 border-b border-white/30">
            <View className="w-10 h-10 rounded-full bg-white/60 items-center justify-center">
              <MaterialCommunityIcons
                name="speedometer"
                size={20}
                color="#005A71"
              />
            </View>
            <View className="flex-1">
              <Text className="font-sora-semibold text-sm text-brand-deep mb-1">
                Relevé d'index
              </Text>
              <Text className="font-sora text-xs text-content-muted">
                02 mai 15h1
              </Text>
            </View>
            <View className="bg-amber-100 rounded-full px-3 py-1">
              <Text className="font-sora-semibold text-xs text-amber-700">
                En attente
              </Text>
            </View>
          </View>

          {/* Feature 2 - Tâche de salarité */}
          <View className="flex-row items-start gap-4 mb-4 pb-4 border-b border-white/30">
            <View className="w-10 h-10 rounded-full bg-white/60 items-center justify-center">
              <MaterialCommunityIcons
                name="briefcase-check"
                size={20}
                color="#005A71"
              />
            </View>
            <View className="flex-1">
              <Text className="font-sora-semibold text-sm text-brand-deep mb-1">
                Tâche de salarité
              </Text>
              <Text className="font-sora text-xs text-content-muted">
                Cloisir & sauvegarder
              </Text>
            </View>
            <View className="bg-amber-100 rounded-full px-3 py-1">
              <Text className="font-sora-semibold text-xs text-amber-700">
                En attente
              </Text>
            </View>
          </View>

          {/* Feature 3 - Synchronisation auto */}
          <View className="flex-row items-center gap-3 bg-brand-deep rounded-full px-4 py-3 mb-4">
            <MaterialCommunityIcons
              name="sync"
              size={18}
              color="white"
            />
            <Text className="font-sora-semibold text-sm text-white flex-1">
              Synchronisation auto
            </Text>
          </View>

          {/* Feature 4 - Connexion fiable */}
          <View className="flex-row items-start gap-4 mb-4 pb-4 border-b border-white/30">
            <View className="w-10 h-10 rounded-full bg-white/60 items-center justify-center">
              <MaterialCommunityIcons
                name="wifi-check"
                size={20}
                color="#34A853"
              />
            </View>
            <View className="flex-1">
              <Text className="font-sora-semibold text-sm text-brand-deep mb-1">
                Connexion fiable
              </Text>
              <Text className="font-sora text-xs text-content-muted">
                Index 03 BBC 65h1
              </Text>
            </View>
            <View className="bg-green-100 rounded-full px-3 py-1">
              <Text className="font-sora-semibold text-xs text-green-600">
                Confirmé
              </Text>
            </View>
          </View>

          {/* Feature 5 - Salubrité couloir */}
          <View className="flex-row items-start gap-4">
            <View className="w-10 h-10 rounded-full bg-white/60 items-center justify-center">
              <MaterialCommunityIcons
                name="home"
                size={20}
                color="#34A853"
              />
            </View>
            <View className="flex-1">
              <Text className="font-sora-semibold text-sm text-brand-deep mb-1">
                Salubrité couloir
              </Text>
              <Text className="font-sora text-xs text-content-muted">
                Vérifiée
              </Text>
            </View>
            <View className="bg-green-100 rounded-full px-3 py-1">
              <Text className="font-sora-semibold text-xs text-green-600">
                Confirmé
              </Text>
            </View>
          </View>
        </View>

        {/* Pagination Dots */}
        <View className="flex-row justify-center gap-2 mb-8">
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-line" />
          <View className="w-2 h-2 rounded-full bg-brand-tint" />
          <View className="w-2 h-2 rounded-full bg-line" />
        </View>

        {/* Content section */}
        <View className="mb-8">
          <Text className="font-sora-bold text-2xl text-brand-deep mb-4 leading-tight">
            Même sans internet, ça marche
          </Text>
          <Text className="font-sora text-sm text-content-muted leading-relaxed">
            Saisissez un index ou validez une page sans réseau. Tout est conservé sur votre téléphone et se synchronise dès le retour de la connexion.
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
