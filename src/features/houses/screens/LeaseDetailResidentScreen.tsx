import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { SecondaryHeader } from '@/shared/components/navigation/SecondaryHeader';
import type { AppStackParamList } from '@/app/navigation/types';

type LeaseDetailResidentScreenProps = NativeStackScreenProps<AppStackParamList, 'LeaseDetailResident'>;

export const LeaseDetailResidentScreen: React.FC<LeaseDetailResidentScreenProps> = ({ navigation }) => {
  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <SecondaryHeader
        label="MON LOGEMENT · VILLA COCOTIERS A1"
        onBackPress={() => navigation.goBack()}
        onMenuPress={() => Alert.alert('Options', 'Télécharger le contrat, contacter le bailleur, signaler un problème.')}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 40 }}
      >
        {/* Fiche Principale du Bail */}
        <View
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            padding: 16,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: '#E2E8F0',
            shadowColor: '#0F172A',
            shadowOpacity: 0.04,
            shadowRadius: 12,
            elevation: 2,
          }}
        >
          {/* Header carte */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <View>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 18, color: '#0F1729' }}>Mon bail d'habitation</Text>
              <Text style={{ fontFamily: 'Sora', fontSize: 12, color: '#64748B', marginTop: 2 }}>Villa Cocotiers · Unité A1</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#F0FDF4', borderWidth: 1, borderColor: 'rgba(5,150,105,0.2)', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 20 }}>
              <Ionicons name="checkmark-circle" size={13} color="#059669" />
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 10, color: '#065F46' }}>ANDF VALIDÉ</Text>
            </View>
          </View>

          {/* Photo & spécifications */}
          <View style={{ borderRadius: 16, overflow: 'hidden', height: 130, position: 'relative', marginBottom: 14 }}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop' }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
            <View style={{ position: 'absolute', bottom: 8, left: 8, backgroundColor: 'rgba(15, 23, 41, 0.75)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 }}>
              <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#FFFFFF' }}>Appartement 3 pièces · 85 m² · 1er Étage</Text>
            </View>
            <View style={{ position: 'absolute', bottom: 8, right: 8, backgroundColor: '#F59E0B', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 }}>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 10, color: '#FFFFFF' }}>Caution : 3 mois</Text>
            </View>
          </View>

          {/* Bailleur contact rapide */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#EDF2F7', padding: 12, borderRadius: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' }}
                style={{ width: 38, height: 38, borderRadius: 19 }}
              />
              <View>
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 13, color: '#0F1729' }}>M. Christian Akindès</Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B' }}>Bailleur Propriétaire Mandataire</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              <TouchableOpacity
                onPress={() => Alert.alert('Appel', 'Numéro: +229 97 00 00 00')}
                style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' }}
              >
                <Ionicons name="call-outline" size={15} color="#005A71" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => Alert.alert('Message', 'Messagerie instantanée Xwétô')}
                style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center', justifyContent: 'center' }}
              >
                <Ionicons name="chatbubble-outline" size={15} color="#005A71" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Dates Clés & Décompte */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontFamily: 'Sora-Bold', fontSize: 13, color: '#0F1729', marginBottom: 10, letterSpacing: 0.5, textTransform: 'uppercase' }}>
            Échéances &amp; Durée du bail
          </Text>

          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 12 }}>
            <View style={{ flex: 1, backgroundColor: '#005A71', borderRadius: 20, padding: 14 }}>
              <Text style={{ fontFamily: 'Sora', fontSize: 10, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase' }}>Prochain Loyer</Text>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 18, color: '#FFFFFF', marginTop: 4 }}>250 000 <Text style={{ fontSize: 10, fontFamily: 'Sora' }}>F</Text></Text>
              <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#96E0E8', marginTop: 2 }}>05 Nov. 2024</Text>
            </View>

            <View style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 14, borderWidth: 1, borderColor: '#E2E8F0' }}>
              <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', textTransform: 'uppercase' }}>Fin de bail</Text>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 16, color: '#0F1729', marginTop: 4 }}>31 Oct 2025</Text>
              <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#059669', marginTop: 2 }}>Tacite reconduction</Text>
            </View>

            <View style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 14, borderWidth: 1, borderColor: '#E2E8F0' }}>
              <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', textTransform: 'uppercase' }}>Préavis légal</Text>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 16, color: '#0F1729', marginTop: 4 }}>3 mois</Text>
              <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', marginTop: 2 }}>Avant le terme</Text>
            </View>
          </View>

          {/* Timeline bail */}
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 18, padding: 14, borderWidth: 1, borderColor: '#E2E8F0' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#0F1729' }}>Progression temporelle</Text>
              <Text style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#005A71' }}>Mois 4 sur 12 (33%)</Text>
            </View>
            <View style={{ height: 6, backgroundColor: '#F1F5F9', borderRadius: 3, overflow: 'hidden' }}>
              <View style={{ width: '33%', height: '100%', backgroundColor: '#005A71' }} />
            </View>
          </View>
        </View>

        {/* Modules & Services Locataire */}
        <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 6, borderWidth: 1, borderColor: '#E2E8F0' }}>
          {[
            {
              icon: 'card-outline' as const,
              title: 'Payer mon loyer en ligne',
              subtitle: 'MTN Mobile Money & Moov Money · Quittance scellée',
              badge: 'Automatisé',
              action: () => Alert.alert('Paiement MoMo', 'Lancement passerelle de paiement'),
            },
            {
              icon: 'flash-outline' as const,
              title: 'Relevé index SBEE & SONEB',
              subtitle: 'Dernier relevé validé le 01 Oct 2024',
              badge: 'À jour',
              action: () => Alert.alert('Compteurs', 'Affichage des relevés d\'eau et électricité'),
            },
            {
              icon: 'document-text-outline' as const,
              title: 'Contrat de bail certifié',
              subtitle: 'Télécharger le contrat numérique ANDF (PDF scellé)',
              badge: 'PDF',
              action: () => Alert.alert('Téléchargement', 'Génération du PDF officiel en cours...'),
            },
            {
              icon: 'construct-outline' as const,
              title: 'Signaler un problème ou SAV',
              subtitle: 'Plomberie, électricité, réparations à charge bailleur',
              badge: '0 en cours',
              action: () => Alert.alert('SAV', 'Formulaire de déclaration de panne'),
            },
          ].map((item, index, arr) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.7}
              onPress={item.action}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                paddingHorizontal: 12,
                borderBottomWidth: index === arr.length - 1 ? 0 : 1,
                borderBottomColor: '#F1F5F9',
                gap: 12,
              }}
            >
              <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: '#F0FAFB', borderWidth: 1, borderColor: 'rgba(0,90,113,0.1)', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={item.icon} size={18} color="#005A71" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 13, color: '#0F1729' }}>{item.title}</Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', marginTop: 2 }}>{item.subtitle}</Text>
              </View>
              <View style={{ backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 }}>
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#005A71' }}>{item.badge}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
