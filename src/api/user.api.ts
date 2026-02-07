import axiosClient from './axiosClient';

export interface User {
  username: string;
  email: string;
  firstname: string;
  lastname: string;
  dateOfBirth: string;
}

interface UpdateProfilePayload {
  username?: string;
  firstname?: string;
  lastname?: string;
  dateOfBirth?: string;
}

interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}

interface CreateUserPayload {
  username: string;
  email: string;
  firstname: string;
  lastname: string;
  password: string;
  dateOfBirth: string;
}

/**
 * Get current authenticated user profile
 * @returns Response data containing user information
 */
export const getMe = async (): Promise<User> => {
  const response = await axiosClient.get<{ result: User }>('/users/me');
  return response.data.result;
};

/**
 * Update current user profile
 * @param payload - User data to update
 * @returns Response data containing updated user information
 */
export const updateProfile = async (payload: UpdateProfilePayload): Promise<User> => {
  const response = await axiosClient.put<{ result: User }>('/users/me', payload);
  return response.data.result;
};

/**
 * Change current user password
 * @param payload - { oldPassword, newPassword }
 * @returns Response data
 */
export const changePassword = async (payload: ChangePasswordPayload): Promise<any> => {
  const response = await axiosClient.put<{ result: any }>('/users/me/change-password', payload);
  return response.data.result;
};

/**
 * Create new user account (registration)
 * @param payload - User registration data
 * @returns Response data
 */
export const createUser = async (payload: CreateUserPayload): Promise<any> => {
  const response = await axiosClient.post<{ result: any }>('/users', payload);
  return response.data.result;
};
