import { queryClient } from "./queryClient";

export interface AuthUser {
  id: string;
  email: string;
  role: string;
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
  role?: string;
}

class AuthService {
  private tokenKey = "talentrix_token";
  private userKey = "talentrix_user";

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUser(): AuthUser | null {
    const userStr = localStorage.getItem(this.userKey);
    return userStr ? JSON.parse(userStr) : null;
  }

  setAuth(token: string, user: AuthUser): void {
    localStorage.setItem(this.tokenKey, token);
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  clearAuth(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    queryClient.clear();
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  hasRole(role: string): boolean {
    const user = this.getUser();
    return user?.role === role;
  }

  isAdmin(): boolean {
    return this.hasRole("admin");
  }

  isEmployee(): boolean {
    return this.hasRole("employee");
  }

  isCandidate(): boolean {
    return this.hasRole("candidate");
  }

  async login(credentials: LoginCredentials): Promise<{ user: AuthUser; token: string }> {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Login failed");
    }

    const data = await response.json();
    this.setAuth(data.token, data.user);
    return data;
  }

  async register(registerData: RegisterData): Promise<{ user: AuthUser; token: string }> {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(registerData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Registration failed");
    }

    const data = await response.json();
    this.setAuth(data.token, data.user);
    return data;
  }

  logout(): void {
    this.clearAuth();
    window.location.href = "/login";
  }
}

export const authService = new AuthService();
