import React, { useState } from 'react';
import { Modal, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '@/shared/theme/useThemeColors';

export interface SecondaryHeaderProps {
  /** Texte de la capsule centrale (affiché en majuscules). */
  label: string;
  onBackPress: () => void;
  /** La cloche n'est affichée que si ce handler est fourni. */
  onNotificationPress?: () => void;
  /** Affiche le point de notification sur la cloche. */
  hasUnreadNotifications?: boolean;
  /**
   * Si fourni, le bouton ⋮ est affiché et ouvre le dropdown
   * Paramètres / Langue / Thème.
   */
  onMenuPress?: () => void;
  /**
   * Superpose l'en-tête au contenu (position absolue en haut), pour l'utiliser
   * sur une image de couverture. Le fond reste toujours transparent.
   */
  overlay?: boolean;
  /** Ajoute la hauteur de la barre d'état en haut. */
  safeArea?: boolean;
}

// ─── Items du menu ⋮ ─────────────────────────────────────────────────────────
const MENU_ITEMS = [
  { id: 'settings', icon: 'settings-outline' as const, label: 'Paramètres', sub: 'Compte, sécurité, confidentialité' },
  { id: 'language', icon: 'language-outline' as const, label: 'Langue', sub: 'Français (FR)' },
  { id: 'theme', icon: 'contrast-outline' as const, label: 'Thème', sub: 'Mode clair / sombre' },
];

// ─── Dropdown menu ────────────────────────────────────────────────────────────
function MenuDropdown({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  if (!visible) return null;
  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <Pressable style={{ flex: 1 }} onPress={onClose}>
        <View
          style={{
            position: 'absolute',
            top: 72,
            right: 12,
            width: 240,
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.12,
            shadowRadius: 16,
            elevation: 10,
            borderWidth: 1,
            borderColor: '#E8F4F7',
            overflow: 'hidden',
          }}
        >
          {MENU_ITEMS.map((item, i) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.75}
              onPress={onClose}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 13,
                borderBottomWidth: i < MENU_ITEMS.length - 1 ? 1 : 0,
                borderBottomColor: '#F1F5F9',
              }}
            >
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: '#E0F7FA',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}
              >
                <Ionicons name={item.icon} size={18} color="#005A71" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 13, color: '#0F1729' }}>
                  {item.label}
                </Text>
                <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#65758B', marginTop: 1 }}>
                  {item.sub}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={14} color="#96E0E8" />
            </TouchableOpacity>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}

// ─── SecondaryHeader ──────────────────────────────────────────────────────────
/**
 * En-tête secondaire à fond transparent : retour à gauche, capsule d'état au centre,
 * cloche et menu ⋮ à droite (tous deux optionnels).
 * Le bouton ⋮ ouvre un dropdown Paramètres / Langue / Thème.
 */
export function SecondaryHeader({
  label,
  onBackPress,
  onNotificationPress,
  hasUnreadNotifications = false,
  onMenuPress,
  overlay = false,
  safeArea = true,
}: SecondaryHeaderProps) {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuPress = () => {
    setMenuOpen(true);
    onMenuPress?.();
  };

  return (
    <>
      <View
        className={`flex-row items-center px-4 pb-2 bg-transparent ${
          overlay ? 'absolute top-0 left-0 right-0 z-10' : ''
        }`}
        style={{ paddingTop: (safeArea ? insets.top : 0) + 8 }}
      >
        {/* Gauche : retour */}
        <View className="flex-1 items-start">
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onBackPress}
            accessibilityRole="button"
            accessibilityLabel="Retour"
            hitSlop={{ top: 2, bottom: 2, left: 2, right: 2 }}
            className="w-10 h-10 rounded-full bg-app-card items-center justify-center shadow-md"
          >
            <Ionicons name="arrow-back" size={20} color={colors.brandDeep} />
          </TouchableOpacity>
        </View>

        {/* Centre : capsule d'état */}
        <View className="flex-row items-center gap-2 rounded-full bg-app-card/90 px-4 py-2 shadow-sm">
          <View className="w-2 h-2 rounded-full bg-brand-deep" />
          <Text
            className="font-sora-semibold text-xs uppercase tracking-wide text-brand-deep"
            numberOfLines={1}
          >
            {label}
          </Text>
        </View>

        {/* Droite : cloche + menu ⋮ */}
        <View className="flex-1 flex-row items-center justify-end gap-1">
          {onNotificationPress ? (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onNotificationPress}
              accessibilityRole="button"
              accessibilityLabel={
                hasUnreadNotifications
                  ? 'Notifications, nouvelles notifications'
                  : 'Notifications'
              }
              className="w-11 h-11 items-center justify-center"
            >
              <Ionicons name="notifications" size={22} color={colors.brandDeep} />
              {hasUnreadNotifications ? (
                <View className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-brand-deep border border-app-card" />
              ) : null}
            </TouchableOpacity>
          ) : null}

          {onMenuPress ? (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleMenuPress}
              accessibilityRole="button"
              accessibilityLabel="Menu"
              hitSlop={{ top: 2, bottom: 2, left: 2, right: 2 }}
              className="w-10 h-10 rounded-full bg-app-card items-center justify-center shadow-md"
            >
              <Ionicons name="ellipsis-vertical" size={20} color={colors.brandDeep} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      <MenuDropdown visible={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
