export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  role: 'CUSTOMER' | 'STAFF';
  userId: number;
  email: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  role: 'CUSTOMER' | 'STAFF' | null;
  userId: number | null;
  token: string | null;
}
