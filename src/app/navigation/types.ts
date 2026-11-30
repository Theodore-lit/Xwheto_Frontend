import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  Otp: { identifier: string };
};

export type OnboardingStackParamList = {
  Onboarding1: undefined;
  Onboarding2: undefined;
  Onboarding3: undefined;
  Onboarding4: undefined;
  Onboarding5: undefined;
  OnboardingComplete: undefined;
};

export type AppTabsParamList = {
  Home: undefined;
  Search: undefined;
  Create: undefined;
  Inbox: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  AppTabs: NavigatorScreenParams<AppTabsParamList>;
  PropertiesList: undefined;
  ResidentHousings: undefined;
  PropertyDetail: undefined;
  LeaseDetailResident: undefined;
  UnitDetail: undefined;
  CreateProperty: undefined;
  InviteTenant: { unitId?: string; unitName?: string } | undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Onboarding: NavigatorScreenParams<OnboardingStackParamList>;
  App: NavigatorScreenParams<AppStackParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
