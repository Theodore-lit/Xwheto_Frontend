import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MainHeader } from '@/shared/components/navigation';
import { useThemeColors } from '@/shared/theme/useThemeColors';
import { apiClient } from '@/shared/api';
import type {
  HouseResource,
  LeaseResource,
  UserResource,
  CleaningScheduleResource,
  ContributionResource,
} from '@/shared/api';
import {
  CleaningAlertBanner,
  FinancialSummaryCard,
  CompactPropertyCard,
  ActiveLeaseCard,
  type PropertyCardItem,
} from '../components';

interface DashboardScreenProps {
  navigation: any;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();

  // États des données
  const [user, setUser] = useState<UserResource | null>(null);
  const [houses, setHouses] = useState<HouseResource[]>([]);
  const [leases, setLeases] = useState<LeaseResource[]>([]);
  const [cleaningSchedule, setCleaningSchedule] = useState<CleaningScheduleResource | null>(null);
  const [contributions, setContributions] = useState<ContributionResource[]>([]);

  // États d'affichage
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      // Charger le profil de l'utilisateur
      const meRes = await apiClient.getMe().catch(() => null);
      if (meRes?.data) {
        setUser(meRes.data);
      }

      // Charger les maisons de l'utilisateur
      const housesRes = await apiClient.getHouses().catch(() => ({ data: [] }));
      const housesList: HouseResource[] = housesRes?.data || [];
      setHouses(housesList);

      // Charger les baux
      const leasesRes = await apiClient.getLeases().catch(() => ({ data: [] }));
      const leasesList: LeaseResource[] = leasesRes?.data || [];
      setLeases(leasesList);

      // Si l'utilisateur a au moins une maison, charger son calendrier de nettoyage et ses cotisations
      if (housesList.length > 0) {
        const firstHouseId = housesList[0].id;
        const [cleanRes, contribRes] = await Promise.all([
          apiClient.getHouseCleaningSchedule(firstHouseId).catch(() => null),
          apiClient.getHouseContributions(firstHouseId).catch(() => ({ data: [] })),
        ]);
        if (cleanRes?.data) setCleaningSchedule(cleanRes.data);
        if (contribRes?.data) setContributions(contribRes.data);
      }
    } catch (err: any) {
      setError('Impossible de synchroniser le tableau de bord avec le serveur.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  // Préparation des cartes de propriétés pour la grille 2 colonnes
  const defaultPropertyCards: PropertyCardItem[] = [
    {
      id: 'prop-1',
      name: 'Villa Cocotiers',
      photoUrl:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop',
      occupancyLabel: '3/4 OCC.',
      occupancyStatusColor: 'emerald',
      price: '650k',
      currency: 'FCFA',
      statusBadge: '100%',
      statusBadgeType: 'positive',
      detailNote: '3 SBEE',
      detailNoteIcon: 'flash',
    },
    {
      id: 'prop-2',
      name: 'Résidence Plage',
      photoUrl:
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=600&auto=format&fit=crop',
      occupancyLabel: '8/10 OCC.',
      occupancyStatusColor: 'cyan',
      price: '920k',
      currency: 'FCFA',
      statusBadge: '8/8 MoMo',
      statusBadgeType: 'neutral',
      detailNote: 'À jour',
      detailNoteIcon: 'checkmark-circle',
    },
    {
      id: 'prop-3',
      name: 'Immeuble Manguier',
      photoUrl:
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=600&auto=format&fit=crop',
      occupancyLabel: '2/4 OCC.',
      occupancyStatusColor: 'amber',
      price: '280k',
      currency: 'FCFA',
      statusBadge: '2 vac.',
      statusBadgeType: 'warning',
      detailNote: 'Visites',
      detailNoteIcon: 'calendar',
    },
    {
      id: 'prop-4',
      name: 'Pavillon Marina',
      photoUrl:
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=600&auto=format&fit=crop',
      occupancyLabel: '1/1 OCC.',
      occupancyStatusColor: 'emerald',
      price: '400k',
      currency: 'FCFA',
      statusBadge: '100%',
      statusBadgeType: 'positive',
      detailNote: '1 SBEE',
      detailNoteIcon: 'flash',
    },
  ];

  // Si des maisons sont renvoyées par l'API, les projeter avec des valeurs réelles
  const propertyCards: PropertyCardItem[] =
    houses.length > 0
      ? houses.slice(0, 4).map((h, index) => {
          const fallback = defaultPropertyCards[index % defaultPropertyCards.length];
          return {
            id: h.id,
            name: h.name,
            photoUrl: h.photo_url || fallback.photoUrl,
            occupancyLabel: fallback.occupancyLabel,
            occupancyStatusColor: fallback.occupancyStatusColor,
            price: fallback.price,
            currency: 'FCFA',
            statusBadge: fallback.statusBadge,
            statusBadgeType: fallback.statusBadgeType,
            detailNote: fallback.detailNote,
            detailNoteIcon: fallback.detailNoteIcon,
          };
        })
      : defaultPropertyCards;

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      {/* 1. Safe Area Header Container */}
      <View style={{ paddingTop: insets.top, backgroundColor: '#FFFFFF' }}>
        <MainHeader
          userName={user?.full_name || 'Theodore Lima'}
          avatarUrl={user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'}
          isVerified={true}
          hasUnreadNotifications={true}
          onLogoPress={() => {}}
          onAvatarPress={() => navigation?.navigate?.('Profile')}
        />
      </View>

      {/* 2. Scrollable Body */}
      {loading && !refreshing ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color="#005A71" />
          <Text style={{ fontFamily: 'Sora', fontSize: 12, color: '#64748B', marginTop: 12 }}>
            Chargement de votre tableau de bord...
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 16,
            paddingBottom: 96,
          }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#005A71']}
              tintColor="#005A71"
            />
          }
        >
          {error && (
            <View style={{ marginBottom: 16, backgroundColor: '#FFFBEB', borderWidth: 1, borderColor: '#FDE68A', padding: 12, borderRadius: 16, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="information-circle-outline" size={18} color="#D97706" />
              <Text style={{ fontFamily: 'Sora', fontSize: 12, color: '#92400E', flex: 1 }}>
                {error}
              </Text>
            </View>
          )}

          {/* Section A : Bannière Salubrité */}
          <View style={{ marginBottom: 16 }}>
            <CleaningAlertBanner
              dateLabel="Sam. 15 Mars"
              timeRemaining="Tour prévu dans 48h"
              title="Votre tour de salubrité approche"
              description="Gardons notre cadre de vie éclatant. Un geste citoyen pour l'harmonie de notre résidence."
            />
          </View>

          {/* Section B : Résumé Financier & Taux d'occupation */}
          <View style={{ marginBottom: 24 }}>
            <FinancialSummaryCard
              categoryTitle={
                contributions.length > 0
                  ? contributions[0].title.toUpperCase()
                  : 'COTISATION VIDANGE DE FOSSE'
              }
              collectedRate="65% encaissé"
              targetAmount={
                contributions.length > 0
                  ? Number(contributions[0].amount_per_unit).toLocaleString('fr-FR')
                  : '1 850 000'
              }
              currency="FCFA"
              collectedNote="1 672 500 FCFA déjà perçus sur MTN MoMo & Flooz"
              occupationLabel="Taux d'occupation global"
              unitsOccupied={11}
              totalUnits={14}
              pendingUnitsNote="3 unités en attente de relocation"
              onManagePress={() => Alert.alert('Gestion active', 'Redirection vers la gestion locative.')}
            />
          </View>

          {/* Section C : Vos Propriétés (Grille 2x2) */}
          <View style={{ marginBottom: 24 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 18, color: '#0F1729' }}>
                  Vos Propriétés
                </Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 12, color: '#64748B' }}>
                  ({houses.length > 0 ? houses.length : 3} sites)
                </Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('PropertiesList')}
                  style={{ paddingVertical: 4, paddingHorizontal: 6 }}
                >
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#005A71' }}>
                    Voir tout
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => Alert.alert('Filtres', 'Filtrer par statut ou localisation.')}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 5,
                    backgroundColor: '#FFFFFF',
                    borderWidth: 1,
                    borderColor: '#E2E8F0',
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    borderRadius: 20,
                  }}
                >
                  <Ionicons name="options-outline" size={13} color="#005A71" />
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>
                    Filtres
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Grille 2 colonnes */}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5 }}>
              {propertyCards.map((item) => (
                <View key={item.id} style={{ width: '50%' }}>
                  <CompactPropertyCard
                    item={item}
                    onPress={() => navigation.navigate('PropertyDetail')}
                  />
                </View>
              ))}
            </View>
          </View>

          {/* Section D : Mes locations & Baux en cours */}
          <View style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 18, color: '#0F1729' }}>
                Mes locations &amp; Baux en cours
              </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate('ResidentHousings')}
                style={{ paddingVertical: 4, paddingHorizontal: 6 }}
              >
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#005A71' }}>
                  Voir tout
                </Text>
              </TouchableOpacity>
            </View>

            <ActiveLeaseCard
              reference="Réf. XW-092"
              propertyName="Villa Cocotiers"
              unitLabel="Unité A1"
              address="Haie Vive, Cotonou"
              tenantName="Kofi Dossou"
              tenantRoleLabel="Locataire"
              managerLabel="Bailleur: Gestion directe"
              monthlyRent={
                leases.length > 0
                  ? Number(leases[0].rent_amount).toLocaleString('fr-FR')
                  : '250 000'
              }
              currency="FCFA"
              dueDateBadge="Dans 12 jours"
              duePeriodLabel="Prochain versement"
              onCallPress={() => Alert.alert('Appel', 'Contacter Kofi Dossou au +229 97 00 00 00')}
              onMessagePress={() => Alert.alert('Message', 'Ouvrir le chat Xwétô')}
              onViewHousingPress={() => navigation.navigate('LeaseDetailResident')}
              onPayRentPress={() => Alert.alert('Paiement MoMo', 'Redirection vers Fedapay (MTN MoMo / Moov Flooz)')}
              onReceiptRequestPress={() => Alert.alert('Quittance', 'Téléchargement de la dernière quittance en PDF')}
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
};
