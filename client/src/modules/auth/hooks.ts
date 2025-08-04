// Authentication Module Hooks

import { useQuery, useMutation } from '@tanstack/react-query';
import { authService } from './services';
import type { LoginCredentials, RegisterData } from './types';

export function useAuth() {
  const user = authService.getUser();
  const isAuthenticated = authService.isAuthenticated();
  
  return {
    user,
    isAuthenticated,
    hasRole: (role: string) => authService.hasRole(role),
    hasAnyRole: (roles: string[]) => authService.hasAnyRole(roles),
    logout: () => authService.logout(),
  };
}

export function useLogin() {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: () => {
      // Redirect will be handled by the service
      window.location.href = '/dashboard';
    },
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterData) => authService.register(data),
    onSuccess: () => {
      window.location.href = '/dashboard';
    },
  });
}

export function useProfile() {
  const { user } = useAuth();
  
  return useQuery({
    queryKey: ['/api/auth/profile'],
    enabled: !!user,
  });
}