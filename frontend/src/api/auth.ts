import apiClient from './client';
import type { AuthResponse, LoginRequest, RegisterRequest, UserDto, UpdateUserRequest } from '../types';

export const authApi = {
  register: (data: RegisterRequest) =>
    apiClient.post<AuthResponse>('/auth/register', data).then((r) => r.data),

  login: (data: LoginRequest) =>
    apiClient.post<AuthResponse>('/auth/login', data).then((r) => r.data),
};

export const userApi = {
  getMe: () =>
    apiClient.get<UserDto>('/users/me').then((r) => r.data),

  updateMe: (data: UpdateUserRequest) =>
    apiClient.put<UserDto>('/users/me', data).then((r) => r.data),
};
