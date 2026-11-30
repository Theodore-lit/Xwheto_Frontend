import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/shared/theme/useThemeColors';

export interface ActiveLeaseCardProps {
  reference?: string;
  propertyName?: string;
  unitLabel?: string;
  address?: string;
  photoUrl?: string | null;
  tenantName?: string;
  tenantRoleLabel?: string;
  managerLabel?: string;
  monthlyRent?: string;
  currency?: string;
  dueDateBadge?: string;
  duePeriodLabel?: string;
  onCallPress?: () => void;
  onMessagePress?: () => void;
  onViewHousingPress?: () => void;
  onPayRentPress?: () => void;
  onReceiptRequestPress?: () => void;
}

export const ActiveLeaseCard: React.FC<ActiveLeaseCardProps> = ({
  reference = 'Réf. XW-092',
  propertyName = 'Villa Cocotiers',
  unitLabel = 'Unité A1',
  address = 'Haie Vive, Cotonou',
  photoUrl,
  tenantName = 'Kofi Dossou',
  tenantRoleLabel = 'Locataire',
  managerLabel = 'Bailleur: Gestion directe',
  monthlyRent = '250 000',
  currency = 'FCFA',
  dueDateBadge = 'Dans 12 jours',
  duePeriodLabel = 'Prochain versement',
  onCallPress,
  onMessagePress,
  onViewHousingPress,
  onPayRentPress,
  onReceiptRequestPress,
}) => {
  const colors = useThemeColors();
  const tenantInitials = tenantName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        shadowColor: '#0F172A',
        shadowOpacity: 0.04,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 3 },
        elevation: 2,
      }}
    >
      {/* 1. En-tête : Miniature photo + Réf + Titre + Localisation */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <View style={{ width: 60, height: 60, borderRadius: 16, overflow: 'hidden', backgroundColor: '#F1F5F9' }}>
          <Image
            source={{
              uri:
                photoUrl ||
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=400&auto=format&fit=crop',
            }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', marginBottom: 2 }}>
            {reference}
          </Text>
          <Text
            numberOfLines={1}
            style={{ fontFamily: 'Sora-Bold', fontSize: 15, color: '#0F1729' }}
          >
            {propertyName} · {unitLabel}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 }}>
            <Ionicons name="location-outline" size={13} color="#005A71" />
            <Text
              numberOfLines={1}
              style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B' }}
            >
              {address}
            </Text>
          </View>
        </View>
      </View>

      {/* 2. Cartouche contact locataire */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#F8FAFC',
          borderRadius: 16,
          paddingHorizontal: 12,
          paddingVertical: 10,
          marginBottom: 14,
          borderWidth: 1,
          borderColor: '#EDF2F7',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, paddingRight: 8 }}>
          <View
            style={{
              width: 34,
              height: 34,
              borderRadius: 17,
              backgroundColor: '#F0FAFB',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: 'rgba(0, 90, 113, 0.15)',
            }}
          >
            <Text style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#005A71' }}>
              {tenantInitials}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text numberOfLines={1} style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#0F1729' }}>
              {tenantName}
            </Text>
            <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', marginTop: 1 }}>
              {tenantRoleLabel} · {managerLabel}
            </Text>
          </View>
        </View>

        {/* Boutons d'appel et de message */}
        <View style={{ flexDirection: 'row', gap: 6 }}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onCallPress}
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: '#FFFFFF',
              borderWidth: 1,
              borderColor: '#E2E8F0',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="call-outline" size={14} color="#005A71" />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onMessagePress}
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: '#FFFFFF',
              borderWidth: 1,
              borderColor: '#E2E8F0',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="chatbubble-outline" size={14} color="#005A71" />
          </TouchableOpacity>
        </View>
      </View>

      {/* 3. Ligne financière : Loyer et Badge d'échéance */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#F0FAFB',
          borderWidth: 1,
          borderColor: 'rgba(0, 90, 113, 0.12)',
          borderRadius: 18,
          padding: 12,
          marginBottom: 14,
        }}
      >
        <View>
          <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#005A71', textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Loyer Mensuel
          </Text>
          <Text style={{ fontFamily: 'Sora-Bold', fontSize: 18, color: '#005A71', marginTop: 1 }}>
            {monthlyRent} <Text style={{ fontFamily: 'Sora', fontSize: 11 }}>{currency}</Text>
          </Text>
        </View>

        <View style={{ alignItems: 'flex-end', backgroundColor: '#FFFFFF', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(0, 90, 113, 0.1)' }}>
          <Text style={{ fontFamily: 'Sora-Bold', fontSize: 10, color: '#059669' }}>
            {dueDateBadge}
          </Text>
          <Text style={{ fontFamily: 'Sora', fontSize: 9, color: '#64748B', marginTop: 1 }}>
            {duePeriodLabel}
          </Text>
        </View>
      </View>

      {/* 4. Barre d'actions */}
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onViewHousingPress}
          style={{
            flex: 1,
            paddingVertical: 11,
            borderRadius: 20,
            borderWidth: 1.5,
            borderColor: '#36D6E7',
            backgroundColor: '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            gap: 5,
          }}
        >
          <Ionicons name="eye-outline" size={15} color="#36D6E7" />
          <Text style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#36D6E7' }}>
            Voir bail
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.9}
          onPress={onPayRentPress}
          style={{
            flex: 1.3,
            paddingVertical: 11,
            borderRadius: 20,
            backgroundColor: '#36D6E7',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            gap: 5,
            shadowColor: '#36D6E7',
            shadowOpacity: 0.35,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 2 },
            elevation: 3,
          }}
        >
          <Ionicons name="card-outline" size={15} color="#FFFFFF" />
          <Text style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#FFFFFF' }}>
            Payer loyer MoMo
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onReceiptRequestPress}
          style={{
            width: 40,
            borderRadius: 20,
            borderWidth: 1.5,
            borderColor: '#36D6E7',
            backgroundColor: '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="document-text-outline" size={16} color="#36D6E7" />
        </TouchableOpacity>
      </View>
    </View>
  );
};
