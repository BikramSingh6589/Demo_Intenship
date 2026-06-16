import api from './api';

export const register = (payload) => api.post('/auth/register', payload);
export const verifyRegisterOtp = (payload) => api.post('/auth/verify-register-otp', payload);
export const login = (payload) => api.post('/auth/login', payload);
export const verifyLoginOtp = (payload) => api.post('/auth/verify-login-otp', payload);
export const getProfile = () => api.get('/auth/profile');

export default { register, verifyRegisterOtp, login, verifyLoginOtp, getProfile };
import apiClient from './apiClient';

export const authService = {
  login: async (payload) => {
    const { data } = await apiClient.post('/auth/login', payload);
    return data;
  },

  register: async (payload) => {
    const { data } = await apiClient.post('/auth/register', payload);
    return data;
  },

  getProfile: async () => {
    const { data } = await apiClient.get('/auth/me');
    return data;
  },
};
