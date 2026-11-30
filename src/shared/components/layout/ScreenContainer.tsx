import React, { ReactNode } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  ViewStyle,
} from 'react-native';


interface ScreenContainerProps {
  /** Contenu à afficher */
  children: ReactNode;
  /** Classe CSS additionnelle */
  className?: string;
  /** Background color class */
  bgColor?: string;
  /** Horizontal padding class */
  paddingX?: string;
  /** Padding en bas pour le clavier */
  bottomPadding?: number;
  /** Style additionnels */
  style?: ViewStyle;
}

/**
 * Composant de layout général pour tous les écrans
 * Fournit ScrollView avec configuration cohérente
 * 
 * Utilisation:
 * ```tsx
 * <ScreenContainer bgColor="bg-brand-tint">
 *   <Text>Contenu</Text>
 * </ScreenContainer>
 * ```
 */
export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  className = '',
  bgColor = 'bg-brand-tint',
  paddingX = 'px-6',
  bottomPadding = 32,
  style,
}) => {
  return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: bottomPadding,
        }}
        scrollEnabled={true}
        className={`${paddingX} ${className} ${bgColor}`}
        style={style}
      >
        {children}
      </ScrollView>
  );
};
