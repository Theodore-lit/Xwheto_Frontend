import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AppStackParamList } from '@/app/navigation/types';
import { SecondaryHeader } from '@/shared/components/navigation/SecondaryHeader';

type UnitDetailScreenProps = NativeStackScreenProps<AppStackParamList, 'UnitDetail'>;

export const UnitDetailScreen: React.FC<UnitDetailScreenProps> = ({ navigation }) => {
  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <SecondaryHeader
        label="Unité A1 · Villa Cocotiers"
        onBackPress={() => navigation.goBack()}
        onMenuPress={() => Alert.alert('Options', 'Gérer l\'unité, modifier le loyer, résilier')}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 48 }}
      >
        {/* 1. Carte Profil Locataire & Statut */}
        <View
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            padding: 16,
            marginBottom: 20,
            borderWidth: 1,
            borderColor: '#E2E8F0',
            shadowColor: '#0F172A',
            shadowOpacity: 0.04,
            shadowRadius: 12,
            elevation: 2,
          }}
        >
          {/* Ligne Profil */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ position: 'relative' }}>
                <Image
                  source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200' }}
                  style={{ width: 52, height: 52, borderRadius: 26 }}
                />
                <View
                  style={{
                    position: 'absolute',
                    bottom: -1,
                    right: -1,
                    width: 18,
                    height: 18,
                    borderRadius: 9,
                    backgroundColor: '#005A71',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 2,
                    borderColor: '#FFFFFF',
                  }}
                >
                  <Ionicons name="checkmark-sharp" size={10} color="#FFFFFF" />
                </View>
              </View>

              <View>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 16, color: '#0F1729' }}>Koffi Agbodjan</Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 4,
                    backgroundColor: '#F0FAFB',
                    paddingHorizontal: 7,
                    paddingVertical: 2,
                    borderRadius: 10,
                    marginTop: 3,
                    alignSelf: 'flex-start',
                  }}
                >
                  <Ionicons name="shield-checkmark" size={11} color="#005A71" />
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#005A71' }}>
                    Locataire principal certifié
                  </Text>
                </View>
              </View>
            </View>

            {/* Pastille ACTIF */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
                backgroundColor: '#F0FDF4',
                borderWidth: 1,
                borderColor: '#BBF7D0',
                paddingHorizontal: 8,
                paddingVertical: 3,
                borderRadius: 14,
              }}
            >
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#059669' }} />
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 10, color: '#065F46' }}>ACTIF</Text>
            </View>
          </View>

          {/* Cartouches Téléphone / MoMo & Courriel */}
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 12 }}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => Alert.alert('Téléphone', '+229 97 45 88 00')}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                backgroundColor: '#F8FAFC',
                borderWidth: 1,
                borderColor: '#EDF2F7',
                padding: 10,
                borderRadius: 14,
              }}
            >
              <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="call-outline" size={15} color="#005A71" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'Sora', fontSize: 9, color: '#64748B' }}>Téléphone / MoMo</Text>
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#0F1729', marginTop: 1 }}>+229 97 45 88</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => Alert.alert('Courriel', 'koffi.agbodjan@email.com')}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                backgroundColor: '#F8FAFC',
                borderWidth: 1,
                borderColor: '#EDF2F7',
                padding: 10,
                borderRadius: 14,
              }}
            >
              <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="mail-outline" size={15} color="#005A71" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'Sora', fontSize: 9, color: '#64748B' }}>Courriel</Text>
                <Text numberOfLines={1} style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#0F1729', marginTop: 1 }}>koffi.agbodjan(</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Encart Bail numérique & Statut paiement */}
          <View
            style={{
              backgroundColor: '#F0FAFB',
              borderWidth: 1,
              borderColor: 'rgba(0, 90, 113, 0.12)',
              borderRadius: 16,
              padding: 12,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <Feather name="edit-3" size={13} color="#005A71" />
              <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>
                Bail numérique actif <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B' }}>· Signé le 15 Janv. 2024</Text>
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: 6, borderTopWidth: 1, borderTopColor: 'rgba(0, 90, 113, 0.08)' }}>
              <View>
                <Text style={{ fontFamily: 'Sora', fontSize: 9, color: '#64748B' }}>Échéance du mois</Text>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 13, color: '#0F1729', marginTop: 2 }}>05 Mars 2025</Text>
              </View>

              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontFamily: 'Sora', fontSize: 9, color: '#64748B', marginBottom: 2 }}>Statut paiement</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#A7F3D0', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 }}>
                  <Ionicons name="checkmark-circle" size={11} color="#059669" />
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#065F46' }}>À jour (MTN MoMo)</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* 2. Section Opérations & Documents (Grille 2x2) */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={{ fontFamily: 'Sora-Bold', fontSize: 16, color: '#0F1729' }}>
              Opérations &amp; Documents
            </Text>
            <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>
              Unité A1
            </Text>
          </View>

          <View style={{ gap: 10 }}>
            {/* Ligne 1 */}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {/* Carte Index SBEE & SONEB */}
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={() => Alert.alert('Index SBEE & SONEB', 'Relevés compteurs eau et électricité')}
                style={{
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 18,
                  padding: 12,
                  borderWidth: 1,
                  borderColor: '#E2E8F0',
                  shadowColor: '#0F172A',
                  shadowOpacity: 0.03,
                  shadowRadius: 8,
                  elevation: 1,
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: '#E0F7FA', alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name="flash" size={17} color="#005A71" />
                  </View>
                  <Ionicons name="arrow-forward" size={14} color="#94A3B8" />
                </View>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 12, color: '#0F1729' }}>Index SBEE &amp; SONEB</Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', marginTop: 3 }}>Dernier : 04 892 kWh</Text>
                <View style={{ backgroundColor: '#F0FAFB', borderWidth: 1, borderColor: 'rgba(0,90,113,0.12)', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8, marginTop: 8, alignSelf: 'flex-start' }}>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 9, color: '#005A71' }}>18 450 F validé</Text>
                </View>
              </TouchableOpacity>

              {/* Carte Historique MoMo */}
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={() => Alert.alert('Historique MoMo', 'Historique des paiements et quittances')}
                style={{
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 18,
                  padding: 12,
                  borderWidth: 1,
                  borderColor: '#E2E8F0',
                  shadowColor: '#0F172A',
                  shadowOpacity: 0.03,
                  shadowRadius: 8,
                  elevation: 1,
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: '#E0F7FA', alignItems: 'center', justifyContent: 'center' }}>
                    <MaterialCommunityIcons name="receipt-text-outline" size={18} color="#005A71" />
                  </View>
                  <Ionicons name="arrow-forward" size={14} color="#94A3B8" />
                </View>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 12, color: '#0F1729' }}>Historique MoMo</Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', marginTop: 3 }}>14 quittances scellées</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 8 }}>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 9, color: '#005A71' }}>Téléchargeables</Text>
                  <Ionicons name="download-outline" size={10} color="#005A71" />
                </View>
              </TouchableOpacity>
            </View>

            {/* Ligne 2 */}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {/* Carte Contrat de bail */}
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={() => Alert.alert('Contrat de bail', 'Télécharger le contrat officiel ANDF')}
                style={{
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 18,
                  padding: 12,
                  borderWidth: 1,
                  borderColor: '#E2E8F0',
                  shadowColor: '#0F172A',
                  shadowOpacity: 0.03,
                  shadowRadius: 8,
                  elevation: 1,
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: '#E0F7FA', alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name="document-text-outline" size={17} color="#005A71" />
                  </View>
                  <Ionicons name="arrow-forward" size={14} color="#94A3B8" />
                </View>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 12, color: '#0F1729' }}>Contrat de bail</Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', marginTop: 3 }}>N° XW-2024-A1</Text>
                <View style={{ backgroundColor: '#F0FDF4', borderWidth: 1, borderColor: '#BBF7D0', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8, marginTop: 8, alignSelf: 'flex-start' }}>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 9, color: '#065F46' }}>Conforme ANDF</Text>
                </View>
              </TouchableOpacity>

              {/* Carte Signaler / SAV */}
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={() => Alert.alert('Signaler / SAV', 'Gestion des pannes et entretiens')}
                style={{
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 18,
                  padding: 12,
                  borderWidth: 1,
                  borderColor: '#E2E8F0',
                  shadowColor: '#0F172A',
                  shadowOpacity: 0.03,
                  shadowRadius: 8,
                  elevation: 1,
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: '#E0F7FA', alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name="build-outline" size={16} color="#005A71" />
                  </View>
                  <Ionicons name="arrow-forward" size={14} color="#94A3B8" />
                </View>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 12, color: '#0F1729' }}>Signaler / SAV</Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', marginTop: 3 }}>Entretien &amp; pannes</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 }}>
                  <View style={{ width: 5, height: 5, borderRadius: 2.5, backgroundColor: '#005A71' }} />
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 9, color: '#005A71' }}>0 incident en cours</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* 3. Section Décompte Mensuel */}
        <View
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            padding: 16,
            marginBottom: 20,
            borderWidth: 1,
            borderColor: '#E2E8F0',
            shadowColor: '#0F172A',
            shadowOpacity: 0.04,
            shadowRadius: 12,
            elevation: 2,
          }}
        >
          {/* Header Décompte */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <View>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 10, color: '#005A71', letterSpacing: 0.8, textTransform: 'uppercase' }}>
                DÉCOMPTE MENSUEL
              </Text>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 17, color: '#0F1729', marginTop: 2 }}>
                Période : Février 2025
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
                backgroundColor: '#F0FAFB',
                borderWidth: 1,
                borderColor: 'rgba(0, 90, 113, 0.15)',
                paddingHorizontal: 8,
                paddingVertical: 3,
                borderRadius: 10,
              }}
            >
              <MaterialCommunityIcons name="qrcode-scan" size={12} color="#005A71" />
              <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 9, color: '#005A71' }}>Scellé ANDF</Text>
            </View>
          </View>

          {/* Lignes détaillées du décompte avec icônes exactes */}
          <View style={{ gap: 10, marginBottom: 14 }}>
            {[
              {
                icon: 'home-outline' as const,
                label: 'Loyer mensuel de base',
                amount: '250 000 FCFA',
              },
              {
                icon: 'flash-outline' as const,
                label: 'Quote-part électricité (SBEE)',
                amount: '18 450 FCFA',
              },
              {
                icon: 'water-outline' as const,
                label: 'Quote-part eau (SONEB)',
                amount: '6 200 FCFA',
              },
              {
                icon: 'brush-outline' as const,
                label: 'Charges d\'entretien &\ngardiennage',
                amount: '10 000\nFCFA',
              },
            ].map((row, idx) => (
              <View key={idx} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, paddingRight: 8 }}>
                  <Ionicons name={row.icon} size={15} color="#64748B" />
                  <Text style={{ fontFamily: 'Sora', fontSize: 12, color: '#64748B', lineHeight: 16 }}>{row.label}</Text>
                </View>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 13, color: '#0F1729', textAlign: 'right' }}>{row.amount}</Text>
              </View>
            ))}
          </View>

          {/* Ligne Total */}
          <View
            style={{
              borderTopWidth: 1,
              borderTopColor: '#F1F5F9',
              paddingTop: 12,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <View>
              <Text style={{ fontFamily: 'Sora', fontSize: 9, color: '#64748B' }}>Total décompte acquitté</Text>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 22, color: '#005A71', marginTop: 2 }}>
                284 650 <Text style={{ fontSize: 12, fontFamily: 'Sora' }}>FCFA</Text>
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
                backgroundColor: '#F0FAFB',
                borderWidth: 1,
                borderColor: 'rgba(0, 90, 113, 0.15)',
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 14,
              }}
            >
              <Ionicons name="checkmark-circle" size={13} color="#005A71" />
              <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#005A71' }}>Quittance scellée</Text>
            </View>
          </View>
        </View>

        {/* 4. Boutons d'Action Principaux */}
        <View style={{ gap: 12 }}>
          {/* Bouton Primaire : Générer la quittance MoMo */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => Alert.alert('Quittance MoMo', 'Génération et envoi immédiat de la quittance')}
            style={{
              backgroundColor: '#36D6E7',
              paddingVertical: 14,
              borderRadius: 24,
              alignItems: 'center',
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 8,
              shadowColor: '#36D6E7',
              shadowOpacity: 0.35,
              shadowRadius: 10,
              shadowOffset: { width: 0, height: 4 },
              elevation: 4,
            }}
          >
            <Ionicons name="mail-outline" size={18} color="#FFFFFF" />
            <Text style={{ fontFamily: 'Sora-Bold', fontSize: 14, color: '#FFFFFF' }}>
              Générer la quittance MoMo
            </Text>
          </TouchableOpacity>

          {/* Bouton Secondaire : Saisir nouveau relevé d'index */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => Alert.alert('Relevé index', 'Formulaire de saisie des index de compteurs')}
            style={{
              backgroundColor: '#FFFFFF',
              borderWidth: 1.5,
              borderColor: '#36D6E7',
              paddingVertical: 14,
              borderRadius: 24,
              alignItems: 'center',
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <MaterialCommunityIcons name="clipboard-text-outline" size={18} color="#36D6E7" />
            <Text style={{ fontFamily: 'Sora-Bold', fontSize: 14, color: '#36D6E7' }}>
              Saisir nouveau relevé d'index
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};
