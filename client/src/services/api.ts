import axios from 'axios';
import type {
  ApiResponse,
  ContactFormInput,
  ContactMessage,
  Experience,
  Profile,
  Project,
  Skill,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const RESUME_DOWNLOAD_URL = `${API_BASE_URL.replace(/\/+$/, '')}/resume`;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getErrorMessage = (error: unknown, fallback = 'Something went wrong'): string => {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string; data?: Array<{ message: string }> }
      | undefined;
    if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
      return data.data.map((e) => e.message).join(', ');
    }
    return data?.message || error.message || fallback;
  }
  if (error instanceof Error) return error.message;
  return fallback;
};

export const profileApi = {
  get: async (): Promise<Profile> => {
    const res = await apiClient.get<ApiResponse<Profile>>('/profile');
    return res.data.data;
  },
};

export const projectsApi = {
  list: async (params?: { category?: string; featured?: boolean; search?: string }): Promise<Project[]> => {
    const res = await apiClient.get<ApiResponse<Project[]>>('/projects', { params });
    return res.data.data;
  },
};

export const skillsApi = {
  list: async (category?: string): Promise<Skill[]> => {
    const res = await apiClient.get<ApiResponse<Skill[]>>('/skills', {
      params: category ? { category } : undefined,
    });
    return res.data.data;
  },
};

export const experienceApi = {
  list: async (): Promise<Experience[]> => {
    const res = await apiClient.get<ApiResponse<Experience[]>>('/experience');
    return res.data.data;
  },
};

export const contactApi = {
  submit: async (payload: ContactFormInput): Promise<ContactMessage> => {
    const res = await apiClient.post<ApiResponse<ContactMessage>>('/contact', payload);
    return res.data.data;
  },
};
