import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { secureStorage } from '@/shared/api/tokenStorage';

type SessionStatus = 'hydrating' | 'authenticated' | 'unauthenticated';

interface SessionState {
  accessToken: string | null;
  refreshToken: string | null;
  status: SessionStatus;
  onboardingCompleted: boolean;
  setTokens: (access: string, refresh: string) => void;
  clearSession: () => void;
  completeOnboarding: () => void;
  _setHydrated: () => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      status: 'hydrating',
      onboardingCompleted: false,
      setTokens: (accessToken, refreshToken) =>
        set({ accessToken, refreshToken, status: 'authenticated' }),
      clearSession: () =>
        set({ 
          accessToken: null, 
          refreshToken: null, 
          status: 'unauthenticated',
          onboardingCompleted: false,
        }),
      completeOnboarding: () =>
        set({ onboardingCompleted: true }),
      _setHydrated: () =>
        set({ status: get().refreshToken ? 'authenticated' : 'unauthenticated' }),
    }),
    {
      name: 'xweto-session',
      storage: createJSONStorage(() => secureStorage),
      // Persister les tokens et onboardingCompleted
      partialize: (s) => ({ 
        accessToken: s.accessToken, 
        refreshToken: s.refreshToken,
        onboardingCompleted: s.onboardingCompleted,
      }),
      onRehydrateStorage: () => (state) => state?._setHydrated(),
    },
  ),
);