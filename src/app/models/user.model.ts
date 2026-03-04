export interface User {
  id: string;
  email: string;
  fullName: string;
  firstName: string;
  lastName: string;
  roles: string[];
  permissions: string[];
  companyId?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginResponse {
  status: string;
  message: string;
  data?: {
    token: string;
    user: User;
  };
}
