/**
 * Future authentication service placeholder.
 * Ready for Supabase or Firebase Auth integration.
 *
 * Integration steps:
 * 1. Install @supabase/supabase-js or firebase/auth
 * 2. Configure environment variables in .env
 * 3. Implement signIn, signOut, and session management below
 */

export interface AuthUser {
  id: string;
  email: string;
  displayName?: string;
  role?: 'admin' | 'leader' | 'coordinator';
}

export interface AuthService {
  signIn(email: string, password: string): Promise<AuthUser>;
  signOut(): Promise<void>;
  getCurrentUser(): Promise<AuthUser | null>;
  onAuthStateChange(callback: (user: AuthUser | null) => void): () => void;
}

export const authService: AuthService = {
  async signIn() {
    throw new Error('Auth not configured. Integrate Supabase or Firebase.');
  },
  async signOut() {
    throw new Error('Auth not configured. Integrate Supabase or Firebase.');
  },
  async getCurrentUser() {
    return null;
  },
  onAuthStateChange() {
    return () => {};
  },
};
