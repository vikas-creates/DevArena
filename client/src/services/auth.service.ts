import api from './api';
import { type LoginPayload, type SignupPayload } from '../types/auth.types';

export const signup = async (payload: SignupPayload) => {
  const response = await api.post('/auth/signup', payload);
  return response.data;
}

export const login = async (payload: LoginPayload) => {
  const response = await api.post('/auth/login', payload);
  return response.data;
}