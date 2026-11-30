import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/shared/theme/useThemeColors';

interface CleaningAlertBannerProps {
  dateLabel?: string;
  timeRemaining?: string;
  title?: string;
  description?: string;
}

export const CleaningAlertBanner: React.FC<CleaningAlertBannerProps> = ({
  dateLabel = 'Sam. 15 Mars',
  timeRemaining = 'Tour prévu dans 48h',
  title = 'Votre tour de salubrité approche',
  description = 'Gardons notre cadre de vie éclatant. Un geste citoyen pour l\'harmonie de notre résidence.',
}) => {
  const colors = useThemeColors();

  return (
    <View
      style={{
        backgroundColor: '#F0FAFB',
        borderRadius: 24,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(0, 90, 113, 0.12)',
        shadowColor: '#0F172A',
        shadowOpacity: 0.03,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        elevation: 1,
      }}
    >
      {/* Badges supérieurs */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: 'rgba(0, 90, 113, 0.12)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 }}>
          <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#005A71', marginRight: 6 }} />
          <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>
            {timeRemaining}
          </Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
          <Ionicons name="calendar-outline" size={13} color="#005A71" />
          <Text style={{ fontFamily: 'Sora-Medium', fontSize: 11, color: '#64748B' }}>
            {dateLabel}
          </Text>
        </View>
      </View>

      {/* Corps */}
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
        <View
          style={{
            width: 42,
            height: 42,
            borderRadius: 21,
            backgroundColor: '#FFFFFF',
            borderWidth: 1,
            borderColor: 'rgba(0, 90, 113, 0.1)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="sparkles-outline" size={20} color="#005A71" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: 'Sora-Bold', fontSize: 14, color: '#0F1729', lineHeight: 20, marginBottom: 4 }}>
            {title}
          </Text>
          <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', lineHeight: 17 }}>
            {description}
          </Text>
        </View>
      </View>
    </View>
  );
};
