import { httpClient } from './httpClient';

interface CurrentUser {
  username: string;
}

export const authService = {
  getCurrentUser(): Promise<CurrentUser> {
    return httpClient.get<CurrentUser>('/api/auth/me', { authenticated: true });
  },
};
