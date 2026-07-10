import { useQuery, useQueryClient } from '@tanstack/react-query';
import { createContext, useContext, useState, type PropsWithChildren } from 'react';
import { apiClient } from '@/lib/api/client';
import type { User } from '@/types/api';

interface AuthContextValue { user?: User; loading: boolean; isAuthenticated: boolean; setSession: (token: string) => Promise<void>; logout: () => void }
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState(() => localStorage.getItem('roomconnect_token'));
  const { data: user, isLoading } = useQuery({ queryKey: ['me'], queryFn: async () => (await apiClient.get<User>('/users')).data, enabled: Boolean(token), retry: false });
  const setSession = async (nextToken: string) => { localStorage.setItem('roomconnect_token', nextToken); setToken(nextToken); await queryClient.fetchQuery({ queryKey: ['me'], queryFn: async () => (await apiClient.get<User>('/users')).data }); };
  const logout = () => { localStorage.removeItem('roomconnect_token'); setToken(null); queryClient.clear(); window.location.href = '/'; };
  return <AuthContext.Provider value={{ user, loading: isLoading, isAuthenticated: Boolean(token && user), setSession, logout }}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error('useAuth must be inside AuthProvider'); return value; }
