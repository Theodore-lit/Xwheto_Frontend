import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AppStackParamList } from '@/app/navigation/types';
import { SecondaryHeader } from '@/shared/components/navigation/SecondaryHeader';

type PropertiesListScreenProps = NativeStackScreenProps<AppStackParamList, 'PropertiesList'>;

interface PropertyItem {
  id: string;
  name: string;
  address: string;
  photoUrl: string;
  occupancy: { label: string; color: 'cyan' | 'green' | 'amber' };
  rent: string;
  rentNote?: string;
  rentStrike?: boolean;
  recovery?: { label: string; color: 'green' | 'cyan' | 'amber' };
  metrics?: {
    sbeeCount?: number;
    sonebCount?: number;
    receiptsEmitted?: boolean;
    relocationNote?: string;
  };
  categoryIcon: 'home-outline' | 'business-outline' | 'storefront-outline';
}

const DATA: PropertyItem[] = [
  {
    id: '1',
    name: 'Villa Cocotiers',
    address: 'Haie Vive, Cotonou · Rue 380',
    photoUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    occupancy: { label: '3 / 4 unités occupées', color: 'cyan' },
    rent: '650 000 FCFA',
    rentNote: '/ mois',
    recovery: { label: 'À jour · 100%', color: 'green' },
    metrics: { sbeeCount: 3, sonebCount: 1 },
    categoryIcon: 'home-outline',
  },
  {
    id: '2',
    name: 'Résidence Les Filaos',
    address: 'Fidjrossè Plage, Cotonou',
    photoUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop',
    occupancy: { label: '6 / 6 unités occupées', color: 'green' },
    rent: '920 000 FCFA',
    rentNote: '/ mois',
    recovery: { label: '6/6 MTN & Flooz', color: 'cyan' },
    metrics: { receiptsEmitted: true },
    categoryIcon: 'business-outline',
  },
  {
    id: '3',
    name: 'Immeuble Le Manguier',
    address: 'Cadjehoun, Cotonou',
    photoUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=800&auto=format&fit=crop',
    occupancy: { label: '2 / 4 unités (2 vacantes)', color: 'amber' },
    rent: '280 000',
    rentNote: '460 000 FCFA',
    rentStrike: true,
    recovery: { label: 'Relocation en cours', color: 'amber' },
    metrics: { relocationNote: 'Unités A1 & B2 prêtes à la visite' },
    categoryIcon: 'storefront-outline',
  },
];

const occupancyStyle = {
  cyan:  { dot: '#005A71', bg: 'rgba(0,90,113,0.06)', text: '#005A71' },
  green: { dot: '#059669', bg: 'rgba(5,150,105,0.06)', text: '#065F46' },
  amber: { dot: '#D97706', bg: 'rgba(217,119,6,0.06)', text: '#92400E' },
};

const recoveryStyle = {
  green: { bg: '#F0FDF4', border: 'rgba(5,150,105,0.15)', text: '#065F46' },
  cyan:  { bg: '#F0FAFB', border: 'rgba(0,90,113,0.12)', text: '#005A71' },
  amber: { bg: '#FFFBEB', border: 'rgba(217,119,6,0.15)', text: '#92400E' },
};

export const PropertiesListScreen: React.FC<PropertiesListScreenProps> = ({ navigation }) => {
  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <SecondaryHeader
        label="Vos Propriétés · 3 sites"
        onBackPress={() => navigation.goBack()}
        onMenuPress={() => Alert.alert('Filtres', 'Filtrer par quartier, statut ou disponibilité')}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 110 }}
      >
        {/* Résumé rapide */}
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 18 }}>
          {[
            { label: 'Sites', value: '3', icon: 'business-outline' as const, color: '#005A71' },
            { label: 'Occupées', value: '11', icon: 'people-outline' as const, color: '#059669' },
            { label: 'Collecte', value: '1,85M', icon: 'cash-outline' as const, color: '#005A71' },
          ].map((s) => (
            <View
              key={s.label}
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                padding: 12,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#EDF2F7',
                shadowColor: '#0F172A',
                shadowOpacity: 0.03,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 2 },
                elevation: 1,
              }}
            >
              <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(0,90,113,0.06)', alignItems: 'center', justifyContent: 'center', marginBottom: 6 }}>
                <Ionicons name={s.icon} size={16} color={s.color} />
              </View>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 15, color: '#0F1729' }}>{s.value}</Text>
              <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', marginTop: 1 }}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Cartes propriétés avec bordures épurées */}
        {DATA.map((item) => {
          const occ = occupancyStyle[item.occupancy.color];
          const rec = item.recovery ? recoveryStyle[item.recovery.color] : null;
          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.93}
              onPress={() => navigation.navigate('PropertyDetail')}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                marginBottom: 16,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                shadowColor: '#0F172A',
                shadowOpacity: 0.04,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 4 },
                elevation: 2,
                overflow: 'hidden',
              }}
            >
              {/* Hero image */}
              <View style={{ height: 160, position: 'relative' }}>
                <Image source={{ uri: item.photoUrl }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 90, backgroundColor: 'rgba(15,23,42,0.45)' }} />
                
                <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 16, paddingBottom: 12 }}>
                  <Text style={{ fontFamily: 'Sora-Bold', fontSize: 18, color: '#FFFFFF' }}>{item.name}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
                    <Ionicons name="location-outline" size={13} color="rgba(255,255,255,0.9)" />
                    <Text style={{ fontFamily: 'Sora', fontSize: 12, color: 'rgba(255,255,255,0.9)', marginLeft: 4 }}>{item.address}</Text>
                  </View>
                </View>

                {/* Top badges */}
                <View style={{ position: 'absolute', top: 12, left: 12 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, gap: 5, borderWidth: 1, borderColor: 'rgba(255,255,255,0.8)' }}>
                    <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: occ.dot }} />
                    <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: occ.text }}>{item.occupancy.label.toUpperCase()}</Text>
                  </View>
                </View>

                <View style={{ position: 'absolute', top: 12, right: 12 }}>
                  <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.95)', alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name={item.categoryIcon} size={16} color="#005A71" />
                  </View>
                </View>
              </View>

              {/* Détails */}
              <View style={{ padding: 16 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <View>
                    <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                      {item.id === '3' ? 'ACTUEL / POTENTIEL' : 'LOYER MENSUEL'}
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4, marginTop: 2 }}>
                      <Text style={{ fontFamily: 'Sora-Bold', fontSize: 20, color: '#0F1729' }}>{item.rent}</Text>
                      {item.rentNote && (
                        <Text style={{ fontFamily: 'Sora', fontSize: 12, color: '#64748B', textDecorationLine: item.rentStrike ? 'line-through' : 'none' }}>{item.rentNote}</Text>
                      )}
                    </View>
                  </View>
                  {rec && item.recovery && (
                    <View style={{ backgroundColor: rec.bg, borderWidth: 1, borderColor: rec.border, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4 }}>
                      <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: rec.text }}>{item.recovery.label}</Text>
                    </View>
                  )}
                </View>

                {/* Métriques */}
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F1F5F9' }}>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    {item.metrics?.sbeeCount ? (
                      <>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 }}>
                          <Ionicons name="flash-outline" size={12} color="#005A71" />
                          <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>SBEE · {item.metrics.sbeeCount}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 }}>
                          <Ionicons name="water-outline" size={12} color="#005A71" />
                          <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>SONEB · {item.metrics.sonebCount}</Text>
                        </View>
                      </>
                    ) : item.metrics?.receiptsEmitted ? (
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                        <Ionicons name="checkmark-circle-outline" size={15} color="#059669" />
                        <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#065F46' }}>Toutes les quittances émises</Text>
                      </View>
                    ) : item.metrics?.relocationNote ? (
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                        <Ionicons name="document-text-outline" size={14} color="#005A71" />
                        <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#005A71' }}>{item.metrics.relocationNote}</Text>
                      </View>
                    ) : null}
                  </View>
                  <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#F0FAFB', borderWidth: 1, borderColor: 'rgba(0,90,113,0.1)', alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name="arrow-forward" size={14} color="#005A71" />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Bannière versement avec bordure subtile */}
        <View style={{ backgroundColor: '#F0FAFB', borderWidth: 1, borderColor: 'rgba(0,90,113,0.12)', borderRadius: 20, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: '#005A71', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="calendar-outline" size={18} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#005A71' }}>Prochain versement automatique</Text>
            <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', marginTop: 2 }}>Virement global vers compte BOA Bénin prévu le 10 du mois.</Text>
          </View>
        </View>
      </ScrollView>

      {/* FAB */}
      <View style={{ position: 'absolute', bottom: 24, left: 0, right: 0, alignItems: 'center' }} pointerEvents="box-none">
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => navigation.navigate('CreateProperty')}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#36D6E7', paddingHorizontal: 22, paddingVertical: 13, borderRadius: 50, shadowColor: '#36D6E7', shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 6 }}
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={{ fontFamily: 'Sora-Bold', fontSize: 14, color: '#FFFFFF' }}>Nouvelle unité locative</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
