import apiClient from './api-client';
import type { ApiResponse, User } from '@/types';

export const authService = {
  register: async (data: { name: string; email: string; password: string }) => {
    const res = await apiClient.post<ApiResponse<{ user: User; accessToken: string; refreshToken: string }>>('/auth/register', data);
    return res.data;
  },

  login: async (data: { email: string; password: string }) => {
    const res = await apiClient.post<ApiResponse<{ user: User; accessToken: string; refreshToken: string }>>('/auth/login', data);
    return res.data;
  },

  logout: async () => {
    const res = await apiClient.post<ApiResponse<null>>('/auth/logout');
    return res.data;
  },
};

export const usersService = {
  getProfile: async () => {
    const res = await apiClient.get<ApiResponse<User>>('/users/me');
    return res.data;
  },
  updateProfile: async (data: { name?: string }) => {
    const res = await apiClient.patch<ApiResponse<User>>('/users/me', data);
    return res.data;
  },
};

export const technologiesService = {
  getAll: async () => {
    const res = await apiClient.get('/technologies');
    return res.data;
  },
  getBySlug: async (slug: string) => {
    const res = await apiClient.get(`/technologies/${slug}`);
    return res.data;
  },
};

export const topicsService = {
  getByTechnology: async (slug: string) => {
    const res = await apiClient.get(`/topics/by-technology/${slug}`);
    return res.data;
  },
  getBySlugs: async (techSlug: string, topicSlug: string) => {
    const res = await apiClient.get(`/topics/${techSlug}/${topicSlug}`);
    return res.data;
  },
  getById: async (id: string) => {
    const res = await apiClient.get(`/topics/${id}`);
    return res.data;
  },
};

export const questionsService = {
  getAll: async (params?: { technologyId?: string; topicId?: string; difficulty?: string; page?: number; limit?: number }) => {
    const res = await apiClient.get('/questions', { params });
    return res.data;
  },
};

export const testsService = {
  getAll: async (technologyId?: string) => {
    const res = await apiClient.get('/tests', { params: technologyId ? { technologyId } : {} });
    return res.data;
  },
  getById: async (id: string) => {
    const res = await apiClient.get(`/tests/${id}`);
    return res.data;
  },
};

export const attemptsService = {
  submit: async (data: { testId: string; answers: { questionId: string; selectedOptionId?: string }[]; timeTaken?: number }) => {
    const res = await apiClient.post('/attempts/submit', data);
    return res.data;
  },
  getMyAttempts: async () => {
    const res = await apiClient.get('/attempts/my');
    return res.data;
  },
  getById: async (id: string) => {
    const res = await apiClient.get(`/attempts/${id}`);
    return res.data;
  },
};

export const progressService = {
  getMyProgress: async () => {
    const res = await apiClient.get('/progress/me');
    return res.data;
  },
};

export const adminTechnologiesService = {
  getAll: async () => {
    const res = await apiClient.get('/admin/technologies');
    return res.data;
  },
  create: async (data: any) => {
    const res = await apiClient.post('/admin/technologies', data);
    return res.data;
  },
  update: async (id: string, data: any) => {
    const res = await apiClient.put(`/admin/technologies/${id}`, data);
    return res.data;
  },
  delete: async (id: string) => {
    const res = await apiClient.delete(`/admin/technologies/${id}`);
    return res.data;
  },
};

export const adminTopicsService = {
  getAll: async () => {
    const res = await apiClient.get('/admin/topics');
    return res.data;
  },
  create: async (data: any) => {
    const res = await apiClient.post('/admin/topics', data);
    return res.data;
  },
  update: async (id: string, data: any) => {
    const res = await apiClient.put(`/admin/topics/${id}`, data);
    return res.data;
  },
  delete: async (id: string) => {
    const res = await apiClient.delete(`/admin/topics/${id}`);
    return res.data;
  },
};

export const adminTestsService = {
  getAll: async () => {
    const res = await apiClient.get('/admin/tests');
    return res.data;
  },
  create: async (data: any) => {
    const res = await apiClient.post('/admin/tests', data);
    return res.data;
  },
  update: async (id: string, data: any) => {
    const res = await apiClient.put(`/admin/tests/${id}`, data);
    return res.data;
  },
  delete: async (id: string) => {
    const res = await apiClient.delete(`/admin/tests/${id}`);
    return res.data;
  },
};

export const adminQuestionsService = {
  getAll: async () => {
    const res = await apiClient.get('/admin/questions');
    return res.data;
  },
  create: async (data: any) => {
    const res = await apiClient.post('/admin/questions', data);
    return res.data;
  },
  update: async (id: string, data: any) => {
    const res = await apiClient.put(`/admin/questions/${id}`, data);
    return res.data;
  },
  delete: async (id: string) => {
    const res = await apiClient.delete(`/admin/questions/${id}`);
    return res.data;
  },
};

export const adminUsersService = {
  getAll: async () => {
    const res = await apiClient.get('/admin/users');
    return res.data;
  },
  toggleStatus: async (id: string, isActive: boolean) => {
    const res = await apiClient.put(`/admin/users/${id}/status`, { isActive });
    return res.data;
  },
};
