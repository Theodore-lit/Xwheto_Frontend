import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useThemeColors } from '@/shared/theme/useThemeColors';

interface FinancialSummaryCardProps {
  categoryTitle?: string;
  collectedRate?: string;
  targetAmount?: string;
  currency?: string;
  collectedNote?: string;
  occupationLabel?: string;
  unitsOccupied?: number;
  totalUnits?: number;
  pendingUnitsNote?: string;
  onManagePress?: () => void;
}

export const FinancialSummaryCard: React.FC<FinancialSummaryCardProps> = ({
  categoryTitle = 'COTISATION VIDANGE DE FOSSE',
  collectedRate = '65% encaissé',
  targetAmount = '1 850 000',
  currency = 'FCFA',
  collectedNote = '1 672 500 FCFA déjà perçus sur MTN MoMo & Flooz',
  occupationLabel = "Taux d'occupation global",
  unitsOccupied = 11,
  totalUnits = 14,
  pendingUnitsNote = '3 unités en attente de relocation',
  onManagePress,
}) => {
  const colors = useThemeColors();
  const occupationPercent = Math.round((unitsOccupied / (totalUnits || 1)) * 100);

  return (
    <View
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 18,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        shadowColor: '#0F172A',
        shadowOpacity: 0.04,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 3 },
        elevation: 2,
      }}
    >
      {/* En-tête : catégorie et taux de collecte */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, paddingRight: 8 }}>
          <MaterialCommunityIcons name="file-document-outline" size={17} color="#005A71" />
          <Text
            numberOfLines={1}
            style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#0F1729', letterSpacing: 0.6 }}
          >
            {categoryTitle}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: '#F0FAFB',
            borderWidth: 1,
            borderColor: 'rgba(0, 90, 113, 0.12)',
            paddingHorizontal: 9,
            paddingVertical: 3,
            borderRadius: 14,
          }}
        >
          <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#005A71' }}>
            {collectedRate}
          </Text>
        </View>
      </View>

      {/* Montant total */}
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
        <Text style={{ fontFamily: 'Sora-Bold', fontSize: 26, color: '#0F1729' }}>
          {targetAmount}
        </Text>
        <Text style={{ fontFamily: 'Sora-Bold', fontSize: 16, color: '#005A71' }}>
          {currency}
        </Text>
      </View>

      {/* Note sur les encaissements */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 16 }}>
        <MaterialCommunityIcons name="check-circle-outline" size={14} color="#059669" />
        <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B' }}>
          {collectedNote}
        </Text>
      </View>

      {/* Taux d'occupation global */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <Text style={{ fontFamily: 'Sora-Medium', fontSize: 12, color: '#0F1729' }}>
          {occupationLabel}
        </Text>
        <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>
          {unitsOccupied} / {totalUnits} Unités ({occupationPercent}%)
        </Text>
      </View>

      {/* Barre de progression */}
      <View style={{ width: '100%', height: 6, borderRadius: 3, backgroundColor: '#F1F5F9', overflow: 'hidden', marginBottom: 12 }}>
        <View
          style={{
            width: `${occupationPercent}%`,
            height: '100%',
            backgroundColor: '#005A71',
            borderRadius: 3,
          }}
        />
      </View>

      {/* Pied de carte : unités en attente + lien Gestion active */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTopWidth: 1, borderTopColor: '#F1F5F9' }}>
        <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B' }}>
          {pendingUnitsNote}
        </Text>

        <TouchableOpacity activeOpacity={0.7} onPress={onManagePress}>
          <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>
            Gestion active &gt;
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
