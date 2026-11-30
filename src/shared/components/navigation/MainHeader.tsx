import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/shared/theme/useThemeColors';

export interface MainHeaderProps {
  avatarUrl?: string | null;
  userName?: string;
  isVerified?: boolean;
  hasUnreadNotifications?: boolean;
  onLogoPress?: () => void;
  onAvatarPress?: () => void;
  /** Appelé après la fermeture interne du menu (optionnel). */
  onMenuPress?: () => void;
}

// ─── Notification Item ────────────────────────────────────────────────────────
interface NotifItem {
  id: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  iconColor: string;
  iconBg: string;
  title: string;
  subtitle: string;
  time: string;
  unread: boolean;
}

const NOTIFS: NotifItem[] = [
  {
    id: '1',
    icon: 'cash-outline',
    iconColor: '#059669',
    iconBg: '#D1FAE5',
    title: 'Loyer reçu',
    subtitle: 'Koffi Agbodjan · 250 000 FCFA via MoMo',
    time: 'Il y a 2 h',
    unread: true,
  },
  {
    id: '2',
    icon: 'document-text-outline',
    iconColor: '#005A71',
    iconBg: '#E0F7FA',
    title: 'Bail signé',
    subtitle: 'Résidence Les Filaos Studio 3B · ANDF conforme',
    time: 'Hier',
    unread: true,
  },
  {
    id: '3',
    icon: 'construct-outline',
    iconColor: '#D97706',
    iconBg: '#FEF3C7',
    title: 'Panne signalée',
    subtitle: 'Villa Cocotiers A1 · Plomberie RDC',
    time: '2 jours',
    unread: false,
  },
];

// ─── Menu Item ────────────────────────────────────────────────────────────────
interface MenuItem {
  id: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  sub?: string;
}

const MENU_ITEMS: MenuItem[] = [
  { id: 'settings', icon: 'settings-outline', label: 'Paramètres', sub: 'Compte, sécurité, confidentialité' },
  { id: 'language', icon: 'language-outline', label: 'Langue', sub: 'Français (FR)' },
  { id: 'theme', icon: 'contrast-outline', label: 'Thème', sub: 'Mode clair / sombre' },
];

// ─── Dropdown Notifications ───────────────────────────────────────────────────
function NotificationDropdown({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  if (!visible) return null;
  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <Pressable style={{ flex: 1 }} onPress={onClose}>
        <View
          style={{
            position: 'absolute',
            top: 60,
            right: 52,
            width: 300,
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
          {/* En-tête */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E8F4F7' }}>
            <Text style={{ fontFamily: 'Sora-Bold', fontSize: 14, color: '#0F1729' }}>
              Notifications
            </Text>
            <View style={{ backgroundColor: '#E0F7FA', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20 }}>
              <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 10, color: '#005A71' }}>
                2 non lues
              </Text>
            </View>
          </View>

          {/* Liste */}
          {NOTIFS.map((n, i) => (
            <TouchableOpacity
              key={n.id}
              activeOpacity={0.75}
              style={{
                flexDirection: 'row',
                alignItems: 'flex-start',
                paddingHorizontal: 14,
                paddingVertical: 11,
                borderBottomWidth: i < NOTIFS.length - 1 ? 1 : 0,
                borderBottomColor: '#F1F5F9',
                backgroundColor: n.unread ? '#F0FAFB' : '#FFFFFF',
              }}
            >
              <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: n.iconBg, alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
                <Ionicons name={n.icon} size={16} color={n.iconColor} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#0F1729', flex: 1, marginRight: 6 }} numberOfLines={1}>
                    {n.title}
                  </Text>
                  <Text style={{ fontFamily: 'Sora', fontSize: 10, color: '#65758B' }}>{n.time}</Text>
                </View>
                <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#65758B', marginTop: 2 }} numberOfLines={2}>
                  {n.subtitle}
                </Text>
              </View>
              {n.unread && (
                <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: '#36D6E7', marginLeft: 6, marginTop: 4 }} />
              )}
            </TouchableOpacity>
          ))}

          {/* Pied */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onClose}
            style={{ paddingVertical: 11, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#E8F4F7' }}
          >
            <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#005A71' }}>
              Voir toutes les notifications
            </Text>
          </TouchableOpacity>
        </View>
      </Pressable>
    </Modal>
  );
}

// ─── Dropdown Menu ────────────────────────────────────────────────────────────
function MenuDropdown({
  visible,
  onClose,
  anchorRight,
}: {
  visible: boolean;
  onClose: () => void;
  anchorRight?: number;
}) {
  if (!visible) return null;
  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <Pressable style={{ flex: 1 }} onPress={onClose}>
        <View
          style={{
            position: 'absolute',
            top: 60,
            right: anchorRight ?? 12,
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
              <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#E0F7FA', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                <Ionicons name={item.icon} size={18} color="#005A71" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'Sora-SemiBold', fontSize: 13, color: '#0F1729' }}>
                  {item.label}
                </Text>
                {item.sub ? (
                  <Text style={{ fontFamily: 'Sora', fontSize: 11, color: '#65758B', marginTop: 1 }}>
                    {item.sub}
                  </Text>
                ) : null}
              </View>
              <Ionicons name="chevron-forward" size={14} color="#96E0E8" />
            </TouchableOpacity>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}

// ─── MainHeader ───────────────────────────────────────────────────────────────
export function MainHeader({
  avatarUrl,
  userName,
  isVerified = false,
  hasUnreadNotifications = false,
  onLogoPress,
  onAvatarPress,
  onMenuPress,
}: MainHeaderProps) {
  const colors = useThemeColors();
  const initial = userName?.trim().charAt(0).toUpperCase() ?? '';

  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <View className="w-full flex-row items-center justify-between bg-app-card border-b border-line px-4 py-2">
        {/* Logo */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onLogoPress}
          accessibilityRole="button"
          accessibilityLabel="Accueil Xwétô"
        >
          <Image
            source={require('../../../../assets/app_name_header.png')}
            style={{ width: 110, height: 30 }}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Actions */}
        <View className="flex-row items-center gap-1">
          {/* Avatar */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onAvatarPress}
            accessibilityRole="button"
            accessibilityLabel={userName ? `Profil de ${userName}` : 'Profil'}
            className="w-11 h-11 items-center justify-center"
          >
            <View className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-tint bg-app-tint items-center justify-center">
              {avatarUrl ? (
                <Image source={{ uri: avatarUrl }} className="w-full h-full" resizeMode="cover" />
              ) : initial ? (
                <Text className="font-sora-semibold text-base text-content-accent">{initial}</Text>
              ) : (
                <Ionicons name="person" size={20} color={colors.accent} />
              )}
            </View>
            {isVerified ? (
              <View className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-app-card items-center justify-center">
                <Ionicons name="shield-checkmark" size={11} color={colors.accent} />
              </View>
            ) : null}
          </TouchableOpacity>

          {/* Notifications */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setNotifOpen(true)}
            accessibilityRole="button"
            accessibilityLabel={hasUnreadNotifications ? 'Notifications, nouvelles notifications' : 'Notifications'}
            className="w-11 h-11 items-center justify-center"
          >
            <Ionicons name="notifications" size={24} color={colors.brandDeep} />
            {hasUnreadNotifications ? (
              <View className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-brand-accent border border-app-card" />
            ) : null}
          </TouchableOpacity>

          {/* Menu ⋮ */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => { setMenuOpen(true); onMenuPress?.(); }}
            accessibilityRole="button"
            accessibilityLabel="Menu"
            className="w-8 h-11 items-center justify-center"
          >
            <Ionicons name="ellipsis-vertical" size={20} color={colors.brandDeep} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Dropdowns */}
      <NotificationDropdown visible={notifOpen} onClose={() => setNotifOpen(false)} />
      <MenuDropdown visible={menuOpen} onClose={() => setMenuOpen(false)} anchorRight={12} />
    </>
  );
}
