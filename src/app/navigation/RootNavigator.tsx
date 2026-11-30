import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { useSessionStore } from '@/shared/store/sessionStore';
import type {
  AuthStackParamList,
  AppTabsParamList,
  AppStackParamList,
  OnboardingStackParamList,
} from './types';
import { LoginScreen } from '@/features/auth/screens/LoginScreen';
import { RegisterScreen } from '@/features/auth/screens/RegisterScreen';
import { OtpScreen } from '@/features/auth/screens/OtpScreen';
import { SplashScreen } from '@/features/splash';
import { Onboarding1Screen } from '@/features/onboarding/screens/Onboarding1Screen';
import { Onboarding2Screen } from '@/features/onboarding/screens/Onboarding2Screen';
import { Onboarding3Screen } from '@/features/onboarding/screens/Onboarding3Screen';
import { Onboarding4Screen } from '@/features/onboarding/screens/Onboarding4Screen';
import { Onboarding5Screen } from '@/features/onboarding/screens/Onboarding5Screen';
import { OnboardingCompleteScreen } from '@/features/onboarding/screens/OnboardingCompleteScreen';
import {
  DashboardScreen,
  PropertiesListScreen,
  ResidentHousingsScreen,
  PropertyDetailScreen,
  LeaseDetailResidentScreen,
  UnitDetailScreen,
  CreatePropertyScreen,
  InviteTenantScreen,
} from '@/features/houses';
import { CustomBottomBar, type BottomTabKey } from '@/shared/components/navigation';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const OnboardingStack = createNativeStackNavigator<OnboardingStackParamList>();
const Tabs = createBottomTabNavigator<AppTabsParamList>();
const AppStack = createNativeStackNavigator<AppStackParamList>();

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Splash" component={SplashScreen} />
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
      <AuthStack.Screen name="Otp" component={OtpScreen} />
    </AuthStack.Navigator>
  );
}

function OnboardingNavigator() {
  return (
    <OnboardingStack.Navigator screenOptions={{ headerShown: false }}>
      <OnboardingStack.Screen name="Onboarding1" component={Onboarding1Screen} />
      <OnboardingStack.Screen name="Onboarding2" component={Onboarding2Screen} />
      <OnboardingStack.Screen name="Onboarding3" component={Onboarding3Screen} />
      <OnboardingStack.Screen name="Onboarding4" component={Onboarding4Screen} />
      <OnboardingStack.Screen name="Onboarding5" component={Onboarding5Screen} />
      <OnboardingStack.Screen
        name="OnboardingComplete"
        component={OnboardingCompleteScreen}
      />
    </OnboardingStack.Navigator>
  );
}

function PlaceholderScreen({ title }: { title: string }) {
  const clearSession = useSessionStore((s) => s.clearSession);
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 16 }}>{title}</Text>
      <TouchableOpacity
        onPress={clearSession}
        style={{ paddingHorizontal: 20, paddingVertical: 10, backgroundColor: '#38E1E9', borderRadius: 8 }}
      >
        <Text style={{ color: '#111827', fontWeight: 'bold' }}>Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
}

function SearchScreen() {
  return <InviteTenantScreen navigation={{} as any} route={{} as any} />;
}

function CreateScreen() {
  return <PlaceholderScreen title="Ajouter une propriété / unité" />;
}

function InboxScreen() {
  return <PlaceholderScreen title="Messagerie & Annonces" />;
}

function ProfileScreen() {
  return <PlaceholderScreen title="Mon Profil Xwétô" />;
}

function TabsNavigator() {
  return (
    <Tabs.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => {
        const routeName = state.routes[state.index].name as BottomTabKey;
        return (
          <CustomBottomBar
            activeTab={routeName}
            onTabPress={(tab: BottomTabKey) => {
              navigation.navigate(tab);
            }}
            onLogoPress={() => {
              navigation.navigate('Home');
            }}
          />
        );
      }}
    >
      <Tabs.Screen name="Home" component={DashboardScreen} />
      <Tabs.Screen name="Search" component={SearchScreen} />
      <Tabs.Screen name="Create" component={CreatePropertyScreen} />
      <Tabs.Screen name="Inbox" component={InboxScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

function AppNavigator() {
  return (
    <AppStack.Navigator screenOptions={{ headerShown: false }}>
      <AppStack.Screen name="AppTabs" component={TabsNavigator} />
      <AppStack.Screen
        name="PropertiesList"
        component={PropertiesListScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <AppStack.Screen
        name="ResidentHousings"
        component={ResidentHousingsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <AppStack.Screen
        name="PropertyDetail"
        component={PropertyDetailScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <AppStack.Screen
        name="LeaseDetailResident"
        component={LeaseDetailResidentScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <AppStack.Screen
        name="UnitDetail"
        component={UnitDetailScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <AppStack.Screen
        name="CreateProperty"
        component={CreatePropertyScreen}
        options={{ animation: 'slide_from_bottom' }}
      />
      <AppStack.Screen
        name="InviteTenant"
        component={InviteTenantScreen}
        options={{ animation: 'slide_from_right' }}
      />
    </AppStack.Navigator>
  );
}

export function RootNavigator() {
  const status = useSessionStore((s) => s.status);
  const onboardingCompleted = useSessionStore((s) => s.onboardingCompleted);

  if (status === 'hydrating') {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {status === 'authenticated' ? (
        onboardingCompleted ? (
          <AppNavigator />
        ) : (
          <OnboardingNavigator />
        )
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}
 
