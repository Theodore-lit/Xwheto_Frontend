import React, { useState } from 'react';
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

type ResidentHousingsScreenProps = NativeStackScreenProps<AppStackParamList, 'ResidentHousings'>;

type TabKey = 'active' | 'pending' | 'past';

export const ResidentHousingsScreen: React.FC<ResidentHousingsScreenProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<TabKey>('active');

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <SecondaryHeader
        label="Espace Résident · Mes logements"
        onBackPress={() => navigation.goBack()}
        onMenuPress={() => Alert.alert('Options', 'Filtrer, trier ou exporter vos locations.')}
      />

      {/* Tabs navigation épurée */}
      <View style={{ backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingTop: 6, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#EEF2F6' }}>
        <View style={{ flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 16, padding: 3, borderWidth: 1, borderColor: '#E2E8F0' }}>
          {[
            { key: 'active' as const, label: 'Actifs', count: 1 },
            { key: 'pending' as const, label: 'En attente', count: 1 },
            { key: 'past' as const, label: 'Historique', count: 2 },
          ].map((tab) => {
            const isSelected = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                activeOpacity={0.85}
                onPress={() => setActiveTab(tab.key)}
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingVertical: 7,
                  borderRadius: 13,
                  backgroundColor: isSelected ? '#FFFFFF' : 'transparent',
                  borderWidth: isSelected ? 1 : 0,
                  borderColor: isSelected ? '#E2E8F0' : 'transparent',
                  shadowColor: isSelected ? '#0F172A' : 'transparent',
                  shadowOpacity: isSelected ? 0.04 : 0,
                  shadowRadius: 4,
                  shadowOffset: { width: 0, height: 1 },
                  elevation: isSelected ? 1 : 0,
                  gap: 6,
                }}
              >
                <Text
                  style={{
                    fontFamily: isSelected ? 'Sora-SemiBold' : 'Sora',
                    fontSize: 12,
                    color: isSelected ? '#005A71' : '#64748B',
                  }}
                >
                  {tab.label}
                </Text>
                <View
                  style={{
                    paddingHorizontal: 6,
                    paddingVertical: 1,
                    borderRadius: 10,
                    backgroundColor: isSelected ? '#F0FAFB' : '#E2E8F0',
                  }}
                >
                  <Text
                    style={{
                      fontFamily: 'Sora-Bold',
                      fontSize: 10,
                      color: isSelected ? '#005A71' : '#64748B',
                    }}
                  >
                    {tab.count}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 48 }}
      >
        {/* Section 1: BAIL EN COURS */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="key-outline" size={16} color="#005A71" />
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 13, color: '#0F1729', letterSpacing: 0.5, textTransform: 'uppercase' }}>
                Bail Actif en cours
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#F0FAFB', borderWidth: 1, borderColor: 'rgba(0,90,113,0.12)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 }}>
              <Ionicons name="shield-checkmark" size={12} color="#005A71" />
              <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#005A71' }}>Certifié ANDF</Text>
            </View>
          </View>

          {/* Carte Bailleur / Logement */}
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
            {/* Entête Logement */}
            <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center', marginBottom: 14 }}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=400&auto=format&fit=crop' }}
                style={{ width: 64, height: 64, borderRadius: 16 }}
                resizeMode="cover"
              />
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#059669' }} />
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#059669', textTransform: 'uppercase' }}>À jour</Text>
                </View>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 16, color: '#0F1729' }}>Villa Cocotiers · Unité A1</Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 12, color: '#64748B', marginTop: 2 }}>Haie Vive, Cotonou (Bénin)</Text>
              </View>
            </View>

            {/* Ligne Bailleur */}
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F8FAFC', padding: 12, borderRadius: 16, marginBottom: 14, borderWidth: 1, borderColor: '#EDF2F7' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Image
                  source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' }}
                  style={{ width: 36, height: 36, borderRadius: 18 }}
                />
                <View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#0F1729' }}>M. Christian Akindès</Text>
                    <Ionicons name="checkmark-circle" size={13} color="#005A71" />
                  </View>
                  <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B' }}>Bailleur certifié Xwétô</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                <TouchableOpacity
                  onPress={() => Alert.alert('Appel', 'Contacter le bailleur')}
                  style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Ionicons name="call-outline" size={15} color="#005A71" />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => Alert.alert('Message', 'Envoyer un message')}
                  style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Ionicons name="chatbubble-outline" size={15} color="#005A71" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Cadre financier */}
            <View style={{ backgroundColor: '#F0FAFB', borderWidth: 1, borderColor: 'rgba(0,90,113,0.12)', borderRadius: 18, padding: 14, marginBottom: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View>
                <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#005A71', textTransform: 'uppercase', letterSpacing: 0.5 }}>Loyer Mensuel</Text>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 20, color: '#005A71', marginTop: 2 }}>250 000 <Text style={{ fontSize: 11, fontFamily: 'Sora' }}>FCFA</Text></Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', marginTop: 2 }}>Échéance : 05 de chaque mois</Text>
              </View>
              <View style={{ backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: 'rgba(0,90,113,0.1)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, alignItems: 'center' }}>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#059669' }}>Dans 12 jours</Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 9, color: '#64748B' }}>Prochain versement</Text>
              </View>
            </View>

            {/* Boutons d'actions */}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => navigation.navigate('LeaseDetailResident')}
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  borderRadius: 24,
                  borderWidth: 1.5,
                  borderColor: '#36D6E7',
                  backgroundColor: '#FFFFFF',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  gap: 6,
                }}
              >
                <Ionicons name="eye-outline" size={16} color="#36D6E7" />
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 12, color: '#36D6E7' }}>Voir mon bail</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => Alert.alert('Paiement MoMo', 'Règlement sécurisé MTN / Moov')}
                style={{
                  flex: 1.2,
                  paddingVertical: 12,
                  borderRadius: 24,
                  backgroundColor: '#36D6E7',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  gap: 6,
                  shadowColor: '#36D6E7',
                  shadowOpacity: 0.35,
                  shadowRadius: 8,
                  shadowOffset: { width: 0, height: 3 },
                  elevation: 3,
                }}
              >
                <Ionicons name="card-outline" size={16} color="#FFFFFF" />
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 12, color: '#FFFFFF' }}>Payer loyer MoMo</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Section 2: DEMANDES EN COURS */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={{ fontFamily: 'Sora-Bold', fontSize: 13, color: '#0F1729', letterSpacing: 0.5, textTransform: 'uppercase' }}>
              Demande en cours
            </Text>
            <View style={{ backgroundColor: '#FFFBEB', borderWidth: 1, borderColor: '#FDE68A', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 }}>
              <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#92400E' }}>Action requise</Text>
            </View>
          </View>

          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              padding: 16,
              borderWidth: 1,
              borderColor: '#E2E8F0',
              shadowColor: '#0F172A',
              shadowOpacity: 0.03,
              shadowRadius: 10,
              elevation: 2,
            }}
          >
            <View style={{ flexDirection: 'row', gap: 12, marginBottom: 12 }}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=400&auto=format&fit=crop' }}
                style={{ width: 60, height: 60, borderRadius: 16 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 15, color: '#0F1729' }}>Résidence Les Filaos · Studio 3B</Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 12, color: '#64748B', marginTop: 2 }}>Fidjrossè Plage, Cotonou</Text>
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71', marginTop: 4 }}>Bailleur : Mme Nadia Houngbo</Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => Alert.alert('Signature de bail', 'Lecture et signature électronique certifiée')}
              style={{
                backgroundColor: '#36D6E7',
                paddingVertical: 12,
                borderRadius: 24,
                alignItems: 'center',
                flexDirection: 'row',
                justifyContent: 'center',
                gap: 6,
                shadowColor: '#36D6E7',
                shadowOpacity: 0.3,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 3 },
                elevation: 3,
              }}
            >
              <Ionicons name="create-outline" size={16} color="#FFFFFF" />
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 13, color: '#FFFFFF' }}>Examiner le bail &amp; Signer</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section 3: HISTORIQUE */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontFamily: 'Sora-Bold', fontSize: 13, color: '#0F1729', letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 12 }}>
            Historique des logements (2)
          </Text>

          {[
            { name: 'Appartement Cadjehoun B2', period: 'Janv 2022 - Déc 2023 · 24 quittances archivées', note: 'Caution restituée à 100%' },
            { name: 'Maison Akpakpa', period: '2020 - 2021 · Cotonou Est', note: 'Bail clôturé en règle' },
          ].map((item, index) => (
            <View
              key={index}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 18,
                padding: 14,
                marginBottom: 10,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderWidth: 1,
                borderColor: '#E2E8F0',
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 14, color: '#0F1729' }}>{item.name}</Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', marginTop: 2 }}>{item.period}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
                  <Ionicons name="checkmark-circle-outline" size={12} color="#059669" />
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#059669' }}>{item.note}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
