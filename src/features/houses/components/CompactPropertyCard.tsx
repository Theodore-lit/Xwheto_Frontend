import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/shared/theme/useThemeColors';

export interface PropertyCardItem {
  id: string;
  name: string;
  photoUrl?: string | null;
  occupancyLabel: string;
  occupancyStatusColor?: 'emerald' | 'amber' | 'cyan';
  price: string;
  currency?: string;
  statusBadge: string;
  statusBadgeType?: 'positive' | 'neutral' | 'warning';
  detailNote: string;
  detailNoteIcon?: 'flash' | 'checkmark-circle' | 'calendar' | 'time';
}

interface CompactPropertyCardProps {
  item: PropertyCardItem;
  onPress?: () => void;
}

export const CompactPropertyCard: React.FC<CompactPropertyCardProps> = ({ item, onPress }) => {
  const colors = useThemeColors();

  const statusStyle =
    item.statusBadgeType === 'warning'
      ? { bg: '#FFFBEB', border: '#FDE68A', text: '#92400E' }
      : item.statusBadgeType === 'neutral'
      ? { bg: '#F0FAFB', border: 'rgba(0, 90, 113, 0.15)', text: '#005A71' }
      : { bg: '#F0FDF4', border: '#BBF7D0', text: '#065F46' };

  const dotColor =
    item.occupancyStatusColor === 'amber'
      ? '#D97706'
      : item.occupancyStatusColor === 'cyan'
      ? '#005A71'
      : '#059669';

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        overflow: 'hidden',
        shadowColor: '#0F172A',
        shadowOpacity: 0.03,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
        flex: 1,
        margin: 5,
      }}
    >
      {/* Image & Badges superposés */}
      <View style={{ position: 'relative', width: '100%', height: 110, backgroundColor: '#F1F5F9' }}>
        <Image
          source={{
            uri:
              item.photoUrl ||
              'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop',
          }}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />

        {/* Dégradé léger en bas d'image */}
        <View style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.35)', justifyContent: 'space-between', padding: 8 }}>
          {/* Badge occupation en haut à droite */}
          <View style={{ alignSelf: 'flex-end', flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.95)', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 20 }}>
            <View style={{ width: 5, height: 5, borderRadius: 2.5, backgroundColor: dotColor, marginRight: 5 }} />
            <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 9, color: '#0F1729' }}>
              {item.occupancyLabel}
            </Text>
          </View>

          {/* Nom du bien */}
          <Text
            numberOfLines={1}
            style={{ fontFamily: 'Sora-Bold', fontSize: 12, color: '#FFFFFF' }}
          >
            {item.name}
          </Text>
        </View>
      </View>

      {/* Détails du bas */}
      <View style={{ padding: 10 }}>
        {/* Prix & badge statut */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 2 }}>
            <Text style={{ fontFamily: 'Sora-Bold', fontSize: 13, color: '#0F1729' }}>
              {item.price}
            </Text>
            <Text style={{ fontFamily: 'Sora', fontSize: 9, color: '#64748B' }}>
              {item.currency || 'FCFA'}
            </Text>
          </View>

          <View style={{ paddingHorizontal: 6, paddingVertical: 1.5, borderRadius: 8, backgroundColor: statusStyle.bg, borderWidth: 1, borderColor: statusStyle.border }}>
            <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 9, color: statusStyle.text }}>
              {item.statusBadge}
            </Text>
          </View>
        </View>

        {/* Pied : note secondaire + flèche circulaire */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 6, borderTopWidth: 1, borderTopColor: '#F8FAFC' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons
              name={
                item.detailNoteIcon === 'flash'
                  ? 'flash-outline'
                  : item.detailNoteIcon === 'calendar'
                  ? 'calendar-outline'
                  : item.detailNoteIcon === 'time'
                  ? 'time-outline'
                  : 'checkmark-circle-outline'
              }
              size={12}
              color="#005A71"
            />
            <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B' }}>
              {item.detailNote}
            </Text>
          </View>

          <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: '#F0FAFB', borderWidth: 1, borderColor: 'rgba(0,90,113,0.1)', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="arrow-forward" size={11} color="#005A71" />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
