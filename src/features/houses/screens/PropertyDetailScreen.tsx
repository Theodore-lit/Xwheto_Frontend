import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppStackParamList } from '@/app/navigation/types';
import { SecondaryHeader } from '@/shared/components/navigation/SecondaryHeader';

type PropertyDetailScreenProps = NativeStackScreenProps<AppStackParamList, 'PropertyDetail'>;

type UnitTab = 'all' | 'occupied' | 'free';

const HERO_IMAGE_URI =
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80';

const HERO_HEIGHT = 240;

interface Unit {
  id: string;
  name: string;
  status: 'occupied' | 'commercial' | 'free';
  details: string;
  tenant: string | null;
  price: string;
}

const UNITS: Unit[] = [
  {
    id: 'A1',
    name: 'A1 · Appartement 3P',
    status: 'occupied',
    details: 'RDC · Entrée A · 85 m²',
    tenant: 'Koffi Agbodjan',
    price: '250 000',
  },
  {
    id: 'A2',
    name: 'A2 · Studio Meublé',
    status: 'occupied',
    details: '1er étage · Balcon',
    tenant: 'Amina Bello',
    price: '180 000',
  },
  {
    id: 'B1',
    name: 'B1 · Boutique com.',
    status: 'commercial',
    details: 'Façade rue pavée',
    tenant: 'La Grâce Divine',
    price: '220 000',
  },
  {
    id: 'B2',
    name: 'B2 · Espace Bureau',
    status: 'free',
    details: '1er étage · 48 m² modulables',
    tenant: null,
    price: '120 000',
  },
];

export const PropertyDetailScreen: React.FC<PropertyDetailScreenProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<UnitTab>('all');

  const filteredUnits = UNITS.filter((u) => {
    if (activeTab === 'occupied') return u.status === 'occupied' || u.status === 'commercial';
    if (activeTab === 'free') return u.status === 'free';
    return true;
  });

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      {/* Hero Header */}
      <View style={{ height: HERO_HEIGHT, position: 'relative' }}>
        <Image
          source={{ uri: HERO_IMAGE_URI }}
          style={StyleSheet.absoluteFillObject}
          resizeMode="cover"
        />
        <View style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(15, 23, 41, 0.35)' }]} />

        <SecondaryHeader
          label="BAILLEUR · 4 UNITÉS"
          onBackPress={() => navigation.goBack()}
          onMenuPress={() => Alert.alert('Options', 'Gérer les documents, mandats et options')}
          overlay
        />

        {/* Badges d'état hero */}
        <View style={{ position: 'absolute', bottom: 16, left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.95)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.8)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, gap: 5 }}>
            <Ionicons name="location-outline" size={13} color="#005A71" />
            <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#0F1729' }}>Haie Vive, Cotonou</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0FDF4', borderWidth: 1, borderColor: 'rgba(5,150,105,0.2)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, gap: 4 }}>
            <Ionicons name="shield-checkmark" size={13} color="#059669" />
            <Text style={{ fontFamily: 'Sora-Bold', fontSize: 10, color: '#065F46' }}>TITRE FONCIER VALIDÉ</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Propriété fiche d'identité avec bordure épurée */}
        <View style={{ backgroundColor: '#FFFFFF', padding: 20, borderBottomLeftRadius: 28, borderBottomRightRadius: 28, borderWidth: 1, borderTopWidth: 0, borderColor: '#E2E8F0', shadowColor: '#0F172A', shadowOpacity: 0.04, shadowRadius: 12, elevation: 2 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <Text style={{ fontFamily: 'Sora-Bold', fontSize: 22, color: '#0F1729' }}>Villa Cocotiers</Text>
            <View style={{ backgroundColor: '#F0FAFB', borderWidth: 1, borderColor: 'rgba(0,90,113,0.12)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 }}>
              <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>Actif Géré</Text>
            </View>
          </View>
          <Text style={{ fontFamily: 'Sora', fontSize: 13, color: '#64748B', marginBottom: 16 }}>
            Complexe résidentiel &amp; mixte R+1
          </Text>

          {/* Cartes KPI */}
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
            <View style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: 18, padding: 14, borderWidth: 1, borderColor: '#E2E8F0' }}>
              <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', textTransform: 'uppercase' }}>Revenu Collecté</Text>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 18, color: '#0F1729', marginTop: 4 }}>650 000 <Text style={{ fontSize: 10, fontFamily: 'Sora' }}>FCFA</Text></Text>
              <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#059669', marginTop: 4 }}>↗ 84.4% collecté</Text>
            </View>

            <View style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: 18, padding: 14, borderWidth: 1, borderColor: '#E2E8F0' }}>
              <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', textTransform: 'uppercase' }}>Occupation</Text>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 18, color: '#0F1729', marginTop: 4 }}>3 / 4 <Text style={{ fontSize: 11, fontFamily: 'Sora', color: '#64748B' }}>Unités</Text></Text>
              <View style={{ height: 4, backgroundColor: '#E2E8F0', borderRadius: 2, marginTop: 10, overflow: 'hidden' }}>
                <View style={{ width: '75%', height: '100%', backgroundColor: '#005A71' }} />
              </View>
            </View>
          </View>

          {/* Action Clauses */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => Alert.alert('Règlement', 'Gestion du règlement intérieur et des clauses contractuelles')}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#F0FAFB',
              borderWidth: 1,
              borderColor: 'rgba(0,90,113,0.12)',
              paddingVertical: 12,
              paddingHorizontal: 16,
              borderRadius: 16,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="document-lock-outline" size={17} color="#005A71" />
              <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#005A71' }}>Règlement intérieur &amp; clauses</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#005A71" />
          </TouchableOpacity>
        </View>

        {/* Section Unités */}
        <View style={{ paddingHorizontal: 16, paddingTop: 20 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <View>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 16, color: '#0F1729' }}>Unités locatives</Text>
              <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B' }}>Sélectionnez une unité pour inspecter le bail</Text>
            </View>
          </View>

          {/* Onglets Filtre */}
          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
            {[
              { key: 'all' as const, label: 'Toutes (4)' },
              { key: 'occupied' as const, label: 'Occupées (3)' },
              { key: 'free' as const, label: 'Disponibles (1)' },
            ].map((t) => (
              <TouchableOpacity
                key={t.key}
                onPress={() => setActiveTab(t.key)}
                style={{
                  paddingHorizontal: 14,
                  paddingVertical: 6,
                  borderRadius: 20,
                  backgroundColor: activeTab === t.key ? '#005A71' : '#FFFFFF',
                  borderWidth: 1,
                  borderColor: activeTab === t.key ? '#005A71' : '#E2E8F0',
                }}
              >
                <Text
                  style={{
                    fontFamily: 'Sora-SemiBold',
                    fontSize: 11,
                    color: activeTab === t.key ? '#FFFFFF' : '#64748B',
                  }}
                >
                  {t.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Liste d'unités avec bordures soignées */}
          <View style={{ gap: 12 }}>
            {filteredUnits.map((u) => {
              const isFree = u.status === 'free';
              return (
                <TouchableOpacity
                  key={u.id}
                  activeOpacity={0.9}
                  onPress={() => navigation.navigate('UnitDetail')}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 20,
                    padding: 16,
                    borderWidth: 1,
                    borderColor: isFree ? '#CBD5E1' : '#E2E8F0',
                    shadowColor: '#0F172A',
                    shadowOpacity: 0.03,
                    shadowRadius: 8,
                    elevation: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <Text style={{ fontFamily: 'Sora-Bold', fontSize: 15, color: '#0F1729' }}>{u.name}</Text>
                      <View
                        style={{
                          backgroundColor: isFree ? '#FFFBEB' : '#F0FDF4',
                          borderWidth: 1,
                          borderColor: isFree ? '#FDE68A' : '#BBF7D0',
                          paddingHorizontal: 7,
                          paddingVertical: 1,
                          borderRadius: 8,
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: 'Sora-SemiBold',
                            fontSize: 10,
                            color: isFree ? '#92400E' : '#065F46',
                          }}
                        >
                          {isFree ? 'LIBRE' : 'OCCUPÉ'}
                        </Text>
                      </View>
                    </View>

                    <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', marginBottom: 6 }}>
                      {u.details}
                    </Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <Ionicons name={isFree ? 'person-add-outline' : 'person-outline'} size={13} color="#005A71" />
                      <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#005A71' }}>
                        {u.tenant ? u.tenant : 'Inviter un locataire'}
                      </Text>
                    </View>
                  </View>

                  <View style={{ alignItems: 'flex-end', gap: 8 }}>
                    <Text style={{ fontFamily: 'Sora-Bold', fontSize: 15, color: '#0F1729' }}>
                      {u.price} <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B' }}>F</Text>
                    </Text>
                    <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#F0FAFB', borderWidth: 1, borderColor: 'rgba(0,90,113,0.1)', alignItems: 'center', justifyContent: 'center' }}>
                      <Ionicons name="chevron-forward" size={14} color="#005A71" />
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
