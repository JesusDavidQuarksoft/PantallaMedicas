import { ApiService } from '../../../shared/infrastructure/ApiService';
import { API_ENDPOINTS } from '../../../config/api.config';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  message: string;
  user: {
    id: string;
    name: string;
    email: string;
    createdAt: string;
    updatedAt: string;
  };
  token?: string;
}

export class AuthService extends ApiService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await this.http.post<AuthResponse>(
      API_ENDPOINTS.auth.login,
      credentials
    );
    
    if (response.token) {
      this.http.setAuthToken(response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
    }
    
    return response;
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await this.http.post<AuthResponse>(
      API_ENDPOINTS.auth.register,
      data
    );
    
    return response;
  }

  logout(): void {
    this.http.clearAuthToken();
    localStorage.removeItem('user');
  }

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('authToken');
  }
}

export const authService = new AuthService();
