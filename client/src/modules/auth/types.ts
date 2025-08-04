// Authentication Module Types

export interface AuthUser {
  id: string;
  email: string;
  role: 'candidate' | 'employee' | 'admin';
  fullName: string;
  profileImage?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
  role: 'candidate' | 'employee' | 'admin';
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}

export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  token: string | null;
}