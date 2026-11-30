import React, { useState } from 'react';
import {
  Image,
  LayoutChangeEvent,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '@/shared/theme/useThemeColors';

export type BottomTabKey = 'Home' | 'Search' | 'Create' | 'Inbox' | 'Profile';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

interface TabConfig {
  key: BottomTabKey;
  label: string;
  icon: IconName;
  iconActive: IconName;
}

const TABS: readonly TabConfig[] = [
  { key: 'Search', label: 'Recherche', icon: 'search-outline', iconActive: 'search' },
  { key: 'Create', label: 'Créer', icon: 'add', iconActive: 'add' },
  { key: 'Inbox', label: 'Messages', icon: 'chatbubble-outline', iconActive: 'chatbubble' },
  { key: 'Profile', label: 'Profil', icon: 'person-outline', iconActive: 'person' },
];

const BAR_HEIGHT = 72;
const LINE_INSET = 6;

export interface CustomBottomBarProps {
  /** Onglet actif. Contrôlé par le parent (pas d'état local). */
  activeTab: BottomTabKey;
  onTabPress: (tab: BottomTabKey) => void;
  /** Appui sur le bouton rond à gauche (logo Xwétô). Redirige vers Home. */
  onLogoPress?: () => void;
  /** Point de notification sur l'onglet Messages. */
  hasUnreadMessages?: boolean;
}

/**
 * Trace la ligne fine du bas de la barre : elle court sur toute la largeur et
 * monte en arche autour de l'onglet actif.
 * Retourne null si centerX n'est pas défini (ex. : onglet Home actif, pas d'arc).
 */
function buildLinePath(
  width: number,
  height: number,
  centerX: number | null,
  halfBase: number,
): string {
  const yBase = height - LINE_INSET;
  const yTop = LINE_INSET;

  // Pas d'arc (Home actif) : ligne droite à plat
  if (centerX === null) {
    return `M 0 ${yBase} H ${width}`;
  }

  const left = centerX - halfBase;
  const right = centerX + halfBase;
  return [
    `M 0 ${yBase}`,
    `H ${left}`,
    `C ${centerX - halfBase * 0.35} ${yBase}, ${centerX - halfBase * 0.55} ${yTop}, ${centerX} ${yTop}`,
    `C ${centerX + halfBase * 0.55} ${yTop}, ${centerX + halfBase * 0.35} ${yBase}, ${right} ${yBase}`,
    `H ${width}`,
  ].join(' ');
}

/**
 * Barre de navigation flottante en pilule : bouton logo à gauche (= Home),
 * 4 onglets (Search, Create, Inbox, Profile), ligne fine en arche autour de
 * l'onglet actif. Quand Home est actif, le logo a une bordure primaire et
 * la ligne est plate (pas d'arc).
 */
export function CustomBottomBar({
  activeTab,
  onTabPress,
  onLogoPress,
  hasUnreadMessages = false,
}: CustomBottomBarProps) {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const [tabsWidth, setTabsWidth] = useState(0);

  const onTabsLayout = (event: LayoutChangeEvent) => {
    setTabsWidth(event.nativeEvent.layout.width);
  };

  const isHomeActive = activeTab === 'Home';

  // Index dans TABS (-1 si Home actif, car Home n'est pas dans TABS)
  const activeIndex = TABS.findIndex((tab) => tab.key === activeTab);

  // Si Home est actif → pas d'arc (centerX = null)
  const centerX: number | null =
    activeIndex >= 0 && tabsWidth > 0
      ? (tabsWidth / TABS.length) * (activeIndex + 0.5)
      : null;

  const cellWidth = tabsWidth / TABS.length;

  return (
    <View
      className="w-full items-center bg-app-bg pt-2"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      <View
        className="w-[92%] max-w-md flex-row items-center gap-2 rounded-full border-[1.5px] border-liquid-border bg-liquid-bg px-3 shadow-liquid-soft dark:border-glass-border dark:bg-glass-bg dark:shadow-glass-glow"
        style={{ height: BAR_HEIGHT }}
      >
        {/* Bouton logo — actif quand Home est sélectionné */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onLogoPress}
          accessibilityRole="button"
          accessibilityLabel="Accueil Xwétô"
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: isHomeActive ? 2 : 0,
            borderColor: isHomeActive ? colors.brandDeep : 'transparent',
            backgroundColor: isHomeActive ? '#E0F7FA' : '#FFFFFF',
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <Image
            source={require('../../../../assets/logo.png')}
            style={{ width: 29, height: 29 }}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Onglets + ligne en arche (ou plate si Home) */}
        <View className="h-full flex-1" onLayout={onTabsLayout}>
          {tabsWidth > 0 ? (
            <Svg
              width={tabsWidth}
              height={BAR_HEIGHT}
              style={{ position: 'absolute', top: 0, left: 0 }}
              pointerEvents="none"
            >
              <Path
                d={buildLinePath(tabsWidth, BAR_HEIGHT, centerX, cellWidth * 0.95)}
                stroke={colors.brandPrimary}
                strokeWidth={1.5}
                strokeLinecap="round"
                fill="none"
              />
            </Svg>
          ) : null}

          <View className="flex-1 flex-row">
            {TABS.map((tab) => {
              const isActive = tab.key === activeTab;
              const tint = isActive ? colors.accent : colors.muted;
              const showDot = tab.key === 'Inbox' && hasUnreadMessages;

              return (
                <TouchableOpacity
                  key={tab.key}
                  activeOpacity={0.8}
                  onPress={() => onTabPress(tab.key)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: isActive }}
                  accessibilityLabel={
                    showDot ? `${tab.label}, nouveaux messages` : tab.label
                  }
                  className="flex-1 items-center justify-center"
                >
                  <View>
                    <Ionicons
                      name={isActive ? tab.iconActive : tab.icon}
                      size={tab.key === 'Create' ? 26 : 22}
                      color={tint}
                    />
                    {showDot ? (
                      <View className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-brand-accent" />
                    ) : null}
                  </View>
                  <Text
                    className={`mt-1 font-sora-semibold text-[10px] ${
                      isActive ? 'text-content-accent' : 'text-content-muted'
                    }`}
                    numberOfLines={1}
                  >
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}
