import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { SecondaryHeader } from '@/shared/components/navigation/SecondaryHeader';

interface CreatePropertyScreenProps {
  navigation: any;
}

export const CreatePropertyScreen: React.FC<CreatePropertyScreenProps> = ({ navigation }) => {
  // Étape courante du formulaire en étapes (1 = Propriété & Commodités, 2 = Unités locatives)
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);

  // --- ÉTAPE 1 : Identité, Adresse, Commodités ---
  const [propertyName, setPropertyName] = useState('Villa Cocotiers');
  const [propertyType, setPropertyType] = useState('villa'); // villa, immeuble, concession, mixte
  const [city, setCity] = useState('Cotonou (Littoral)');
  const [district, setDistrict] = useState('Haie Vive, Cocotiers');
  const [lotNumber, setLotNumber] = useState('');
  
  // Commodités
  const [amenities, setAmenities] = useState({
    sbee: true,
    soneb: true,
    generator: false,
    security: false,
    other: false,
  });

  const toggleAmenity = (key: keyof typeof amenities) => {
    setAmenities((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // --- ÉTAPE 2 : Unité locative ---
  const [unitCategory, setUnitCategory] = useState<'appt' | 'shop' | 'office'>('appt');
  const [unitLabel, setUnitLabel] = useState('Appartement B3 - 1er Étage');
  const [roomsCount, setRoomsCount] = useState('3 pièces (Salon + 2 ch.)');
  const [surface, setSurface] = useState('85 m²');
  const [monthlyRent, setMonthlyRent] = useState('150 000');
  const [depositMonths, setDepositMonths] = useState<1 | 2 | 3>(3);
  const [advancePayment, setAdvancePayment] = useState('3 mois · 450 000 FCFA');
  const [fixedCharges, setFixedCharges] = useState('Gardiennage & Vidange (15 000 FCFA / m.)');
  const [sbeeMode, setSbeeMode] = useState<'sub' | 'flat'>('sub');
  const [waterMode, setWaterMode] = useState('divisionnaire');
  const [noticePeriod, setNoticePeriod] = useState<1 | 2 | 3>(3);

  // Validation / Transition
  const handleNext = () => {
    if (currentStep === 1) {
      if (!propertyName.trim()) {
        Alert.alert('Champ requis', 'Veuillez saisir le nom de la propriété.');
        return;
      }
      setCurrentStep(2);
    } else {
      Alert.alert(
        'Propriété enregistrée !',
        'La propriété et la première unité ont été créées avec succès et sont conformes au Code Foncier du Bénin.',
        [{ text: 'Super !', onPress: () => navigation.goBack() }]
      );
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <SecondaryHeader
        label={currentStep === 1 ? 'Créer une propriété (1/2)' : 'Nouvelle unité (2/2)'}
        onBackPress={() => {
          if (currentStep === 2) {
            setCurrentStep(1);
          } else {
            navigation.goBack();
          }
        }}
        onMenuPress={() => Alert.alert('Aide', 'Renseignez les données étape par étape pour certifier votre bien auprès de l\'ANDF.')}
      />

      {/* Barre de progression fluide en 2 étapes */}
      <View style={{ backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingTop: 6, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#EEF2F6' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>
            {currentStep === 1 ? 'Étape 1 : Propriété & Commodités' : 'Étape 2 : Unités & Bail'}
          </Text>
          <Text style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#36D6E7' }}>
            {currentStep === 1 ? '50%' : '100%'}
          </Text>
        </View>
        <View style={{ width: '100%', height: 5, borderRadius: 2.5, backgroundColor: '#F1F5F9', overflow: 'hidden' }}>
          <View
            style={{
              width: currentStep === 1 ? '50%' : '100%',
              height: '100%',
              backgroundColor: '#36D6E7',
              borderRadius: 2.5,
            }}
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 100 }}
      >
        {/* ========================================================================= */}
        {/* ÉTAPE 1 : IDENTITÉ, LOCALISATION ET COMMODITÉS                            */}
        {/* ========================================================================= */}
        {currentStep === 1 && (
          <View style={{ gap: 16 }}>
            {/* Carte Identité & Type */}
            <View
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: 18,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                shadowColor: '#0F172A',
                shadowOpacity: 0.03,
                shadowRadius: 10,
                elevation: 2,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#F0FAFB', borderWidth: 1, borderColor: 'rgba(0,90,113,0.12)', alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="home-outline" size={18} color="#005A71" />
                </View>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 16, color: '#0F1729' }}>
                  Identité de la propriété
                </Text>
              </View>
              <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', lineHeight: 16, marginBottom: 16 }}>
                Renseignez les détails généraux de votre bien pour initier la gestion locative et structurer vos loyers.
              </Text>

              {/* Nom de la propriété */}
              <View style={{ marginBottom: 16 }}>
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#0F1729', marginBottom: 6 }}>
                  Nom de la propriété <Text style={{ color: '#E11D48' }}>*</Text>
                </Text>
                <TextInput
                  value={propertyName}
                  onChangeText={setPropertyName}
                  placeholder="Ex : Villa Cocotiers"
                  placeholderTextColor="#94A3B8"
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderWidth: 1,
                    borderColor: '#CBD5E1',
                    borderRadius: 14,
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                    fontFamily: 'Sora-Medium',
                    fontSize: 13,
                    color: '#0F1729',
                  }}
                />
              </View>

              {/* Type de bien */}
              <View>
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#0F1729', marginBottom: 8 }}>
                  Type de bien <Text style={{ color: '#E11D48' }}>*</Text>
                </Text>
                <View style={{ gap: 8 }}>
                  {[
                    { id: 'villa', label: 'Villa individuelle', icon: 'home-outline' as const },
                    { id: 'immeuble', label: 'Immeuble à étages (R+n)', icon: 'business-outline' as const },
                    { id: 'concession', label: 'Cour commune / Concession', icon: 'people-outline' as const },
                    { id: 'mixte', label: 'Mixte commercial', icon: 'storefront-outline' as const },
                  ].map((t) => {
                    const isSelected = propertyType === t.id;
                    return (
                      <TouchableOpacity
                        key={t.id}
                        activeOpacity={0.8}
                        onPress={() => setPropertyType(t.id)}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 10,
                          paddingVertical: 11,
                          paddingHorizontal: 14,
                          borderRadius: 16,
                          backgroundColor: isSelected ? '#F0FAFB' : '#FFFFFF',
                          borderWidth: 1.5,
                          borderColor: isSelected ? '#36D6E7' : '#E2E8F0',
                        }}
                      >
                        <Ionicons name={t.icon} size={16} color={isSelected ? '#005A71' : '#64748B'} />
                        <Text style={{ fontFamily: isSelected ? 'Sora-Bold' : 'Sora-Medium', fontSize: 12, color: isSelected ? '#005A71' : '#334155' }}>
                          {t.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>

            {/* Carte Localisation & Adresse */}
            <View
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: 18,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                shadowColor: '#0F172A',
                shadowOpacity: 0.03,
                shadowRadius: 10,
                elevation: 2,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <Ionicons name="location-outline" size={18} color="#005A71" />
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 15, color: '#0F1729' }}>
                  Localisation &amp; Adresse au Bénin <Text style={{ color: '#E11D48' }}>*</Text>
                </Text>
              </View>

              {/* Ville */}
              <View style={{ marginBottom: 12 }}>
                <Text style={{ fontFamily: 'Sora-Medium', fontSize: 11, color: '#64748B', marginBottom: 5 }}>Ville</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12 }}>
                  <Text style={{ fontFamily: 'Sora-Medium', fontSize: 13, color: '#0F1729' }}>{city}</Text>
                  <Ionicons name="chevron-down" size={16} color="#64748B" />
                </View>
              </View>

              {/* Quartier */}
              <View style={{ marginBottom: 12 }}>
                <Text style={{ fontFamily: 'Sora-Medium', fontSize: 11, color: '#64748B', marginBottom: 5 }}>Quartier / Repère de proximité</Text>
                <TextInput
                  value={district}
                  onChangeText={setDistrict}
                  placeholder="Ex : Haie Vive, Cocotiers"
                  placeholderTextColor="#94A3B8"
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderWidth: 1,
                    borderColor: '#CBD5E1',
                    borderRadius: 14,
                    paddingHorizontal: 14,
                    paddingVertical: 11,
                    fontFamily: 'Sora-Medium',
                    fontSize: 13,
                    color: '#0F1729',
                  }}
                />
              </View>

              {/* Lot Foncier */}
              <View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>
                  <Text style={{ fontFamily: 'Sora-Medium', fontSize: 11, color: '#64748B' }}>Numéro de parcelle / Lot foncier</Text>
                  <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#94A3B8' }}>Facultatif</Text>
                </View>
                <TextInput
                  value={lotNumber}
                  onChangeText={setLotNumber}
                  placeholder="ex : Lot 142 Parcelle B (Titre Foncier)"
                  placeholderTextColor="#94A3B8"
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderWidth: 1,
                    borderColor: '#E2E8F0',
                    borderRadius: 14,
                    paddingHorizontal: 14,
                    paddingVertical: 11,
                    fontFamily: 'Sora',
                    fontSize: 12,
                    color: '#0F1729',
                  }}
                />
              </View>
            </View>

            {/* Carte Photo de Couverture */}
            <View
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: 18,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                shadowColor: '#0F172A',
                shadowOpacity: 0.03,
                shadowRadius: 10,
                elevation: 2,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Ionicons name="camera-outline" size={17} color="#005A71" />
                  <Text style={{ fontFamily: 'Sora-Bold', fontSize: 14, color: '#0F1729' }}>Photo de couverture</Text>
                </View>
                <View style={{ backgroundColor: '#F0FAFB', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 }}>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#005A71' }}>Haute visibilité</Text>
                </View>
              </View>

              <View
                style={{
                  borderWidth: 1.5,
                  borderStyle: 'dashed',
                  borderColor: '#36D6E7',
                  borderRadius: 20,
                  backgroundColor: '#F8FDFF',
                  padding: 20,
                  alignItems: 'center',
                }}
              >
                <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: 'rgba(54,214,231,0.3)', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
                  <Ionicons name="image-outline" size={24} color="#005A71" />
                </View>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 13, color: '#0F1729', textAlign: 'center', marginBottom: 4 }}>
                  Glissez une photo ou cliquez pour importer
                </Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', textAlign: 'center', marginBottom: 14, paddingHorizontal: 10 }}>
                  Une photo claire de la façade aide vos futurs locataires à identifier le bien.
                </Text>

                <View style={{ flexDirection: 'row', gap: 10 }}>
                  <TouchableOpacity
                    onPress={() => Alert.alert('Appareil Photo', 'Ouverture de la caméra')}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 6,
                      backgroundColor: '#FFFFFF',
                      borderWidth: 1,
                      borderColor: '#CBD5E1',
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      borderRadius: 18,
                    }}
                  >
                    <Ionicons name="camera-outline" size={15} color="#005A71" />
                    <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>Prendre photo</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => Alert.alert('Galerie', 'Sélection depuis la galerie')}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 6,
                      backgroundColor: '#E0F7FA',
                      borderWidth: 1,
                      borderColor: '#96E0E8',
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      borderRadius: 18,
                    }}
                  >
                    <Ionicons name="images-outline" size={15} color="#005A71" />
                    <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>Depuis galerie</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Carte Commodités & Raccordements */}
            <View
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: 18,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                shadowColor: '#0F172A',
                shadowOpacity: 0.03,
                shadowRadius: 10,
                elevation: 2,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <Ionicons name="flash-outline" size={18} color="#005A71" />
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 15, color: '#0F1729' }}>
                  Commodités &amp; Raccordements
                </Text>
              </View>
              <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', marginBottom: 14 }}>
                Cochez les installations déjà disponibles pour le décompte de charges.
              </Text>

              <View style={{ gap: 10 }}>
                {[
                  { key: 'sbee' as const, icon: 'flash-outline' as const, title: 'Compteur SBEE prépayé (carte)', sub: 'Recharge directe par le locataire' },
                  { key: 'soneb' as const, icon: 'water-outline' as const, title: 'Compteur SONEB individuel', sub: 'Facture d\'eau au nom du lot' },
                  { key: 'generator' as const, icon: 'hardware-chip-outline' as const, title: 'Groupe électrogène / Solaire', sub: 'Continuité en cas de délestage' },
                  { key: 'security' as const, icon: 'shield-outline' as const, title: 'Gardiennage / Sécurité 24/7', sub: 'Poste de garde à l\'entrée' },
                  { key: 'other' as const, icon: 'apps-outline' as const, title: 'Autres charges communes', sub: 'Entretien parties communes & vidange' },
                ].map((item) => {
                  const isChecked = amenities[item.key];
                  return (
                    <TouchableOpacity
                      key={item.key}
                      activeOpacity={0.8}
                      onPress={() => toggleAmenity(item.key)}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: 12,
                        borderRadius: 16,
                        backgroundColor: '#FFFFFF',
                        borderWidth: 1,
                        borderColor: isChecked ? '#36D6E7' : '#E2E8F0',
                      }}
                    >
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, paddingRight: 8 }}>
                        <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: isChecked ? '#F0FAFB' : '#F8FAFC', alignItems: 'center', justifyContent: 'center' }}>
                          <Ionicons name={item.icon} size={16} color={isChecked ? '#005A71' : '#64748B'} />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#0F1729' }}>{item.title}</Text>
                          <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B', marginTop: 1 }}>{item.sub}</Text>
                        </View>
                      </View>

                      <View
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 6,
                          backgroundColor: isChecked ? '#005A71' : 'transparent',
                          borderWidth: 1.5,
                          borderColor: isChecked ? '#005A71' : '#CBD5E1',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {isChecked && <Ionicons name="checkmark" size={13} color="#FFFFFF" />}
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Justificatif Titre Foncier */}
              <View style={{ marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: '#F1F5F9' }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#0F1729' }}>Justificatif de domicile ou Titre Foncier</Text>
                  <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#94A3B8' }}>Optionnel</Text>
                </View>
                <View style={{ borderWidth: 1, borderStyle: 'dashed', borderColor: '#36D6E7', borderRadius: 16, padding: 14, alignItems: 'center', backgroundColor: '#F8FDFF' }}>
                  <Ionicons name="cloud-upload-outline" size={24} color="#005A71" style={{ marginBottom: 4 }} />
                  <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#64748B', textAlign: 'center', marginBottom: 8 }}>
                    Attestation de recasement, quittance SBEE/SONEB ou Titre Foncier
                  </Text>
                  <TouchableOpacity
                    onPress={() => Alert.alert('Téléverser', 'Sélection de documents PDF ou JPG')}
                    style={{ backgroundColor: '#E0F7FA', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 14 }}
                  >
                    <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#005A71' }}>Téléverser (PDF, JPG)</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* ========================================================================= */}
        {/* ÉTAPE 2 : CONFIGURATION DE L'UNITÉ LOCATIVE ET CONDITIONS DU BAIL         */}
        {/* ========================================================================= */}
        {currentStep === 2 && (
          <View style={{ gap: 16 }}>
            {/* Bannière de confirmation Code Foncier */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#ECFDF5', borderWidth: 1, borderColor: '#A7F3D0', padding: 12, borderRadius: 16 }}>
              <Ionicons name="shield-checkmark" size={17} color="#059669" />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#065F46' }}>Bail d'habitation sécurisé</Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#047857', marginTop: 1 }}>
                  Paramétrage conforme aux plafonds légaux de dépôt de garantie (Code Foncier du Bénin).
                </Text>
              </View>
            </View>

            {/* Carte 1 : Type & Caractéristiques */}
            <View
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: 18,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                shadowColor: '#0F172A',
                shadowOpacity: 0.03,
                shadowRadius: 10,
                elevation: 2,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: '#005A71', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#FFFFFF' }}>1</Text>
                  </View>
                  <Text style={{ fontFamily: 'Sora-Bold', fontSize: 15, color: '#0F1729' }}>Type &amp; Caractéristiques</Text>
                </View>
                <View style={{ backgroundColor: '#F0FAFB', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 }}>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#005A71' }}>Requis</Text>
                </View>
              </View>

              {/* Sélection Type Unité */}
              <View style={{ flexDirection: 'row', gap: 8, marginBottom: 14 }}>
                {[
                  { id: 'appt' as const, label: 'Chambre /\nAppart.', icon: 'bed-outline' as const },
                  { id: 'shop' as const, label: 'Boutique /\nCommerce', icon: 'storefront-outline' as const },
                  { id: 'office' as const, label: 'Espace libre /\nBureau', icon: 'business-outline' as const },
                ].map((item) => {
                  const isSel = unitCategory === item.id;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      activeOpacity={0.8}
                      onPress={() => setUnitCategory(item.id)}
                      style={{
                        flex: 1,
                        paddingVertical: 12,
                        paddingHorizontal: 6,
                        borderRadius: 16,
                        backgroundColor: isSel ? '#F0FAFB' : '#FFFFFF',
                        borderWidth: 1.5,
                        borderColor: isSel ? '#36D6E7' : '#E2E8F0',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name={item.icon} size={18} color={isSel ? '#005A71' : '#64748B'} style={{ marginBottom: 4 }} />
                      <Text style={{ fontFamily: isSel ? 'Sora-Bold' : 'Sora', fontSize: 10, color: isSel ? '#005A71' : '#64748B', textAlign: 'center' }}>
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Libellé de l'unité */}
              <View style={{ marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#0F1729' }}>Libellé de l'unité <Text style={{ color: '#E11D48' }}>*</Text></Text>
                  <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#94A3B8' }}>Identifiant unique</Text>
                </View>
                <TextInput
                  value={unitLabel}
                  onChangeText={setUnitLabel}
                  placeholder="Ex : Appartement B3 - 1er Étage"
                  placeholderTextColor="#94A3B8"
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderWidth: 1,
                    borderColor: '#CBD5E1',
                    borderRadius: 14,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontFamily: 'Sora-Medium',
                    fontSize: 12,
                    color: '#0F1729',
                  }}
                />
              </View>

              {/* Pièces et Superficie */}
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: 'Sora-Medium', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Pièces</Text>
                  <TextInput
                    value={roomsCount}
                    onChangeText={setRoomsCount}
                    placeholder="Ex : 3 pièces"
                    placeholderTextColor="#94A3B8"
                    style={{
                      backgroundColor: '#F8FAFC',
                      borderWidth: 1,
                      borderColor: '#E2E8F0',
                      borderRadius: 14,
                      paddingHorizontal: 12,
                      paddingVertical: 10,
                      fontFamily: 'Sora',
                      fontSize: 12,
                      color: '#0F1729',
                    }}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: 'Sora-Medium', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Superficie</Text>
                  <TextInput
                    value={surface}
                    onChangeText={setSurface}
                    placeholder="Ex : 85 m²"
                    placeholderTextColor="#94A3B8"
                    style={{
                      backgroundColor: '#F8FAFC',
                      borderWidth: 1,
                      borderColor: '#E2E8F0',
                      borderRadius: 14,
                      paddingHorizontal: 12,
                      paddingVertical: 10,
                      fontFamily: 'Sora',
                      fontSize: 12,
                      color: '#0F1729',
                    }}
                  />
                </View>
              </View>
            </View>

            {/* Carte 2 : Conditions Financières */}
            <View
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: 18,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                shadowColor: '#0F172A',
                shadowOpacity: 0.03,
                shadowRadius: 10,
                elevation: 2,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: '#005A71', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#FFFFFF' }}>2</Text>
                  </View>
                  <Text style={{ fontFamily: 'Sora-Bold', fontSize: 15, color: '#0F1729' }}>Conditions financières</Text>
                </View>
                <View style={{ backgroundColor: '#E0F7FA', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 }}>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#005A71' }}>Devise : FCFA</Text>
                </View>
              </View>

              {/* Loyer net mensuel */}
              <View style={{ marginBottom: 14 }}>
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#0F1729', marginBottom: 5 }}>
                  Loyer mensuel net <Text style={{ color: '#E11D48' }}>*</Text>
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#36D6E7', borderRadius: 14, paddingHorizontal: 14 }}>
                  <TextInput
                    value={monthlyRent}
                    onChangeText={setMonthlyRent}
                    keyboardType="numeric"
                    style={{
                      flex: 1,
                      paddingVertical: 11,
                      fontFamily: 'Sora-Bold',
                      fontSize: 18,
                      color: '#0F1729',
                    }}
                  />
                  <View style={{ backgroundColor: '#E0F7FA', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 }}>
                    <Text style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#005A71' }}>FCFA</Text>
                  </View>
                </View>
              </View>

              {/* Caution exigée */}
              <View style={{ marginBottom: 14 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#0F1729' }}>Caution exigée (Dépôt de garantie)</Text>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#005A71' }}>Plafond légal 3 mois</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {([1, 2, 3] as (1 | 2 | 3)[]).map((m) => {
                    const isSel = depositMonths === m;
                    return (
                      <TouchableOpacity
                        key={m}
                        onPress={() => setDepositMonths(m)}
                        style={{
                          flex: 1,
                          paddingVertical: 8,
                          borderRadius: 12,
                          backgroundColor: isSel ? '#F0FAFB' : '#FFFFFF',
                          borderWidth: 1.5,
                          borderColor: isSel ? '#36D6E7' : '#E2E8F0',
                          alignItems: 'center',
                        }}
                      >
                        <Text style={{ fontFamily: isSel ? 'Sora-Bold' : 'Sora', fontSize: 11, color: isSel ? '#005A71' : '#64748B' }}>
                          {isSel ? `✓ ${m} mois` : `${m} mois`}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Avance sur loyer convenue */}
              <View style={{ marginBottom: 12 }}>
                <Text style={{ fontFamily: 'Sora-Medium', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Avance sur loyer convenue</Text>
                <TextInput
                  value={advancePayment}
                  onChangeText={setAdvancePayment}
                  placeholder="Ex : 3 mois · 450 000 FCFA"
                  placeholderTextColor="#94A3B8"
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderWidth: 1,
                    borderColor: '#E2E8F0',
                    borderRadius: 14,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontFamily: 'Sora',
                    fontSize: 12,
                    color: '#0F1729',
                  }}
                />
              </View>

              {/* Charges fixes */}
              <View>
                <Text style={{ fontFamily: 'Sora-Medium', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Charges fixes communes</Text>
                <TextInput
                  value={fixedCharges}
                  onChangeText={setFixedCharges}
                  placeholder="Ex : Gardiennage & Vidange (15 000 FCFA)"
                  placeholderTextColor="#94A3B8"
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderWidth: 1,
                    borderColor: '#E2E8F0',
                    borderRadius: 14,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontFamily: 'Sora',
                    fontSize: 12,
                    color: '#0F1729',
                  }}
                />
              </View>
            </View>

            {/* Carte 3 : Compteurs & Préavis */}
            <View
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: 18,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                shadowColor: '#0F172A',
                shadowOpacity: 0.03,
                shadowRadius: 10,
                elevation: 2,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: '#005A71', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontFamily: 'Sora-Bold', fontSize: 11, color: '#FFFFFF' }}>3</Text>
                  </View>
                  <Text style={{ fontFamily: 'Sora-Bold', fontSize: 15, color: '#0F1729' }}>Compteurs &amp; Préavis</Text>
                </View>
                <Ionicons name="information-circle-outline" size={17} color="#64748B" />
              </View>

              {/* Électricité SBEE */}
              <View style={{ marginBottom: 14 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 6 }}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#D97706' }} />
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#0F1729' }}>Électricité SBEE</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <TouchableOpacity
                    onPress={() => setSbeeMode('sub')}
                    style={{
                      flex: 1,
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 6,
                      padding: 10,
                      borderRadius: 12,
                      backgroundColor: sbeeMode === 'sub' ? '#F0FAFB' : '#FFFFFF',
                      borderWidth: 1.5,
                      borderColor: sbeeMode === 'sub' ? '#36D6E7' : '#E2E8F0',
                    }}
                  >
                    <Ionicons name={sbeeMode === 'sub' ? 'radio-button-on' : 'radio-button-off'} size={15} color="#005A71" />
                    <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#0F1729' }}>Décompteur dédié</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setSbeeMode('flat')}
                    style={{
                      flex: 1,
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 6,
                      padding: 10,
                      borderRadius: 12,
                      backgroundColor: sbeeMode === 'flat' ? '#F0FAFB' : '#FFFFFF',
                      borderWidth: 1.5,
                      borderColor: sbeeMode === 'flat' ? '#36D6E7' : '#E2E8F0',
                    }}
                  >
                    <Ionicons name={sbeeMode === 'flat' ? 'radio-button-on' : 'radio-button-off'} size={15} color="#005A71" />
                    <Text style={{ fontFamily: 'Sora-Medium', fontSize: 11, color: '#64748B' }}>Forfait mensuel</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Eau SONEB */}
              <View style={{ marginBottom: 14 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 6 }}>
                  <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#005A71' }} />
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#0F1729' }}>Alimentation Eau (SONEB / Forage)</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10 }}>
                  <Text style={{ fontFamily: 'Sora-Medium', fontSize: 12, color: '#0F1729' }}>Compteur divisionnaire SONEB</Text>
                  <Ionicons name="chevron-down" size={15} color="#64748B" />
                </View>
              </View>

              {/* Préavis Légal */}
              <View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 11, color: '#0F1729' }}>Délai de préavis légal</Text>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#059669' }}>Législation Bénin</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {([1, 2, 3] as (1 | 2 | 3)[]).map((m) => {
                    const isSel = noticePeriod === m;
                    return (
                      <TouchableOpacity
                        key={m}
                        onPress={() => setNoticePeriod(m)}
                        style={{
                          flex: 1,
                          paddingVertical: 8,
                          borderRadius: 12,
                          backgroundColor: isSel ? '#F0FAFB' : '#FFFFFF',
                          borderWidth: 1.5,
                          borderColor: isSel ? '#36D6E7' : '#E2E8F0',
                          alignItems: 'center',
                        }}
                      >
                        <Text style={{ fontFamily: isSel ? 'Sora-Bold' : 'Sora', fontSize: 11, color: isSel ? '#005A71' : '#64748B' }}>
                          {m === 3 ? '3 mois (Standard)' : `${m} mois`}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>

            {/* Carte Photos de l'unité */}
            <View
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: 18,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                shadowColor: '#0F172A',
                shadowOpacity: 0.03,
                shadowRadius: 10,
                elevation: 2,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Ionicons name="images-outline" size={17} color="#005A71" />
                  <Text style={{ fontFamily: 'Sora-Bold', fontSize: 14, color: '#0F1729' }}>Photos de l'unité</Text>
                </View>
                <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#94A3B8' }}>Optionnel (3 max)</Text>
              </View>

              <View style={{ flexDirection: 'row', gap: 10 }}>
                {/* Photo 1 Salon */}
                <View style={{ flex: 1, height: 95, borderRadius: 16, overflow: 'hidden', position: 'relative' }}>
                  <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=300' }}
                    style={{ width: '100%', height: '100%' }}
                  />
                  <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.5)', paddingVertical: 2, alignItems: 'center' }}>
                    <Text style={{ fontFamily: 'Sora', fontSize: 9, color: '#FFFFFF' }}>Salon</Text>
                  </View>
                  <View style={{ position: 'absolute', top: 4, right: 4, width: 18, height: 18, borderRadius: 9, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name="close" size={12} color="#FFFFFF" />
                  </View>
                </View>

                {/* Photo 2 Chambre */}
                <View style={{ flex: 1, height: 95, borderRadius: 16, overflow: 'hidden', position: 'relative' }}>
                  <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=300' }}
                    style={{ width: '100%', height: '100%' }}
                  />
                  <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.5)', paddingVertical: 2, alignItems: 'center' }}>
                    <Text style={{ fontFamily: 'Sora', fontSize: 9, color: '#FFFFFF' }}>Chambre</Text>
                  </View>
                  <View style={{ position: 'absolute', top: 4, right: 4, width: 18, height: 18, borderRadius: 9, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name="close" size={12} color="#FFFFFF" />
                  </View>
                </View>

                {/* Bouton Ajout 3 */}
                <TouchableOpacity
                  onPress={() => Alert.alert('Ajouter', 'Ajouter une photo de la salle d\'eau')}
                  style={{
                    flex: 1,
                    height: 95,
                    borderRadius: 16,
                    borderWidth: 1.5,
                    borderStyle: 'dashed',
                    borderColor: '#CBD5E1',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#F8FAFC',
                  }}
                >
                  <Ionicons name="cloud-upload-outline" size={20} color="#94A3B8" />
                  <Text style={{ fontFamily: 'Sora', fontSize: 9, color: '#64748B', marginTop: 4, textAlign: 'center' }}>
                    Salle d'eau
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Barre d'action fixe en bas (Boutons conformes au Design System) */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#EEF2F6',
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: 24,
          shadowColor: '#000',
          shadowOpacity: 0.05,
          shadowRadius: 10,
          elevation: 10,
        }}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleNext}
          style={{
            backgroundColor: '#36D6E7',
            paddingVertical: 14,
            borderRadius: 50,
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
          <Text style={{ fontFamily: 'Sora-Bold', fontSize: 14, color: '#FFFFFF' }}>
            {currentStep === 1 ? 'Continuer vers les unités' : 'Enregistrer l\'unité'}
          </Text>
          <Ionicons name={currentStep === 1 ? 'arrow-forward' : 'checkmark-circle-outline'} size={18} color="#FFFFFF" />
        </TouchableOpacity>

        {currentStep === 1 ? (
          <TouchableOpacity
            onPress={() => {
              Alert.alert('Brouillon', 'Propriété enregistrée comme brouillon.');
              navigation.goBack();
            }}
            style={{ alignItems: 'center', marginTop: 10, paddingVertical: 4 }}
          >
            <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#005A71' }}>
              Enregistrer en brouillon
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, marginTop: 8 }}>
            <Ionicons name="shield-checkmark" size={12} color="#059669" />
            <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#64748B' }}>
              Conforme au Code Foncier et Domanial de la République du Bénin
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};
