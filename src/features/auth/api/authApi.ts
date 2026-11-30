import { apiClient } from '@/shared/api/client';

export const authApi = {
  login: async (payload: { identifier: string; password: string }) => {
    const { data } = await apiClient.login(payload);
    return data;
  },
};