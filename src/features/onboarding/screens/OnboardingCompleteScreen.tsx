import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { OnboardingStackParamList } from '@/app/navigation/types';
import { Button } from '@/shared/components/ui/Button';
import { ScreenContainer } from '@/shared/components/layout';
import { useSessionStore } from '@/shared/store/sessionStore';

type OnboardingCompleteScreenProps = NativeStackScreenProps<
  OnboardingStackParamList,
  'OnboardingComplete'
>;

/**
 * Écran de fin d'onboarding
 */
export const OnboardingCompleteScreen: React.FC<OnboardingCompleteScreenProps> = ({
  navigation,
}) => {
  const completeOnboarding = useSessionStore((s) => s.completeOnboarding);

  const handleStartApp = () => {
    completeOnboarding();
    // La navigation change automatiquement via RootNavigator
  };

  return (
    <ScreenContainer bgColor="bg-white" paddingX="px-6" className="justify-center">
      {/* Content */}
      <View className="items-center mb-12">
        {/* Success Icon */}
        <View className="w-24 h-24 rounded-full bg-green-100 items-center justify-center mb-8">
          <MaterialCommunityIcons
            name="check-circle"
            size={60}
            color="#34A853"
          />
        </View>

        {/* Title */}
        <Text className="font-sora-bold text-3xl text-brand-deep mb-4 text-center">
          Bienvenue sur Xwétô !
        </Text>

        {/* Subtitle */}
        <Text className="font-sora text-sm text-content-muted text-center leading-relaxed mb-8">
          Vous êtes prêt à gérer vos propriétés avec transparence et efficacité.
        </Text>

        {/* Features List */}
        <View className="w-full bg-blue-50 rounded-3xl p-6 mb-8">
          <FeatureRow
            icon="shield-check"
            title="Sécurité garantie"
            subtitle="Vos données sont chiffrées"
          />
          <FeatureRow
            icon="sync"
            title="Synchronisation automatique"
            subtitle="Même sans internet"
          />
          <FeatureRow
            icon="phone-chat"
            title="Support 24/7"
            subtitle="Via Xwétô-Assist"
          />
        </View>
      </View>

      {/* Action Buttons */}
      <View className="gap-4">
        <Button
          label="Commencer"
          onPress={handleStartApp}
          rightIcon={
            <MaterialCommunityIcons
              name="arrow-right"
              size={18}
              color="white"
            />
          }
        />
        <TouchableOpacity
          onPress={() => navigation.navigate('Onboarding1')}
          className="border-2 border-brand-deep rounded-full h-14 items-center justify-center"
        >
          <Text className="font-sora-semibold text-sm text-brand-deep">
            Revoir la présentation
          </Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
};

/**
 * Composant réutilisable pour les features
 */
function FeatureRow({
  icon,
  title,
  subtitle,
}: {
  icon: string;
  title: string;
  subtitle: string;
}) {
  return (
    <View className="flex-row items-center gap-4 mb-4 pb-4 border-b border-white/40 last:border-b-0 last:mb-0 last:pb-0">
      <View className="w-12 h-12 rounded-full bg-white items-center justify-center">
        <MaterialCommunityIcons
          name={icon as any}
          size={24}
          color="#005A71"
        />
      </View>
      <View className="flex-1">
        <Text className="font-sora-semibold text-sm text-brand-deep">
          {title}
        </Text>
        <Text className="font-sora text-xs text-content-muted">
          {subtitle}
        </Text>
      </View>
    </View>
  );
}
