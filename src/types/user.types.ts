// User roles
export type UserRole = 'admin' | 'manager' | 'user';

// User type
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  wallet: number;
  createdAt: string;
  isActive: boolean;
  // Manager specific
  managedPlantIds?: string[];
}

// Authentication state
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Login credentials (for demo)
export interface LoginCredentials {
  email: string;
  role: UserRole;
}
