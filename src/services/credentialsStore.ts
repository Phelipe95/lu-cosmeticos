const STORAGE_KEY = 'lu-cosmeticos:credentials';

/**
 * Keeps the admin Basic credentials for the browser session only.
 */
export const credentialsStore = {
  get(): string | null {
    return sessionStorage.getItem(STORAGE_KEY);
  },

  save(username: string, password: string): string {
    const bytes = new TextEncoder().encode(`${username}:${password}`);
    const token = btoa(String.fromCharCode(...bytes));
    sessionStorage.setItem(STORAGE_KEY, token);
    return token;
  },

  clear(): void {
    sessionStorage.removeItem(STORAGE_KEY);
  },
};
