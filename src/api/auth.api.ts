import axiosClient from './axiosClient';

interface LoginPayload {
  email: string;
  password: string;
}

interface AuthResponse {
  token: string;
}

/**
 * Login with username and password
 * @param payload - { username, password }
 * @returns Response data containing token
 */
export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  const response = await axiosClient.post<{ result: AuthResponse }>('/auth/token', payload);
  return response.data.result;
};

/**
 * Refresh authentication token
 * @returns Response data containing new token
 */
export const refreshToken = async (): Promise<AuthResponse> => {
  const token = localStorage.getItem('auth_token');
  
  if (!token) {
    throw new Error('No token available to refresh');
  }
  
  const response = await axiosClient.post<{ result: AuthResponse }>('/auth/refresh', { token });
  return response.data.result;
};

/**
 * Logout and invalidate current token
 * @returns Response data
 */
export const logout = async (): Promise<any> => {
  const token = localStorage.getItem('auth_token');
  
  if (!token) {
    throw new Error('No token available for logout');
  }
  
  const response = await axiosClient.post<{ result: any }>('/auth/logout', { token });
  return response.data.result;
};
