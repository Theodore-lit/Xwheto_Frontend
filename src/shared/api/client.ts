import axios, { AxiosInstance, AxiosError } from 'axios';
import { useSessionStore } from '@/shared/store/sessionStore';

declare const process: { env: { [key: string]: string | undefined } };

const API_BASE_URL = process.env.API_URL || 'http://localhost:8000/api/v1';

/**
 * Client API pour Xwétô
 * Gère les appels HTTP, les tokens JWT et les erreurs
 */
class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Intercepteur de requête : ajouter le token JWT
    this.client.interceptors.request.use(
      (config) => {
        const { accessToken } = useSessionStore.getState();
        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Intercepteur de réponse : gérer les erreurs et refresh token
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as any;

        // Si 401 et pas déjà retried, essayer de refresh le token
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const { refreshToken } = useSessionStore.getState();
            if (!refreshToken) throw new Error('No refresh token');

            const response = await this.client.post('/auth/refresh', {
              refresh_token: refreshToken,
            });

            const { access_token, refresh_token } = response.data;
            useSessionStore.getState().setTokens(access_token, refresh_token);

            // Retry la requête originale avec le nouveau token
            originalRequest.headers.Authorization = `Bearer ${access_token}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            // Refresh failed, clear session
            useSessionStore.getState().clearSession();
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  /**
   * POST /auth/register
   */
  async register(data: {
    full_name: string;
    phone: string;
    email: string;
    password: string;
  }) {
    return this.client.post('/auth/register', data);
  }

  /**
   * POST /auth/login
   */
  async login(data: { identifier: string; password: string }) {
    return this.client.post('/auth/login', data);
  }

  /**
   * POST /auth/request-otp
   */
  async requestOtp(data: { identifier: string; purpose?: string }) {
    return this.client.post('/auth/request-otp', data);
  }

  /**
   * POST /auth/verify-otp
   */
  async verifyOtp(data: { identifier: string; code: string }) {
    return this.client.post('/auth/verify-otp', data);
  }

  /**
   * GET /auth/me
   */
  async getMe() {
    return this.client.get('/auth/me');
  }

  /**
   * POST /auth/refresh
   */
  async refreshTokens(refreshToken: string) {
    return this.client.post('/auth/refresh', {
      refresh_token: refreshToken,
    });
  }

  /**
   * GET /houses
   */
  async getHouses() {
    return this.client.get('/houses');
  }

  /**
   * GET /houses/{id}
   */
  async getHouseDetails(houseId: string) {
    return this.client.get(`/houses/${houseId}`);
  }

  /**
   * GET /leases
   */
  async getLeases() {
    return this.client.get('/leases');
  }

  /**
   * GET /leases/{id}
   */
  async getLeaseDetails(leaseId: string) {
    return this.client.get(`/leases/${leaseId}`);
  }

  /**
   * GET /contributions/houses/{house_id}
   */
  async getHouseContributions(houseId: string) {
    return this.client.get(`/contributions/houses/${houseId}`);
  }

  /**
   * GET /cleaning/houses/{house_id}
   */
  async getHouseCleaningSchedule(houseId: string) {
    return this.client.get(`/cleaning/houses/${houseId}`);
  }
}

export const apiClient = new ApiClient();
