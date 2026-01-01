import axios from 'axios';
import type {
  LoginCredentials,
  AuthResponse,
  DashboardStats,
  Order,
  Driver
} from '../types';

const API_BASE_URL = 'http://192.168.0.71:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/api/admin/login', credentials);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

export const dashboardAPI = {
  getStats: async (): Promise<DashboardStats> => {
    const response = await api.get<DashboardStats>('/api/admin/dashboard');
    return response.data;
  },
};

export const ordersAPI = {
  getAll: async (params?: {
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{ orders: Order[]; total: number; page: number; totalPages: number }> => {
    const response = await api.get('/api/admin/orders', { params });
    return response.data;
  },

  getById: async (id: string): Promise<Order> => {
    const response = await api.get<Order>(`/api/admin/orders/${id}`);
    return response.data;
  },

  updateStatus: async (id: string, status: Order['status']): Promise<Order> => {
    const response = await api.patch<Order>(`/api/admin/orders/${id}`, { status });
    return response.data;
  },
};

export const driversAPI = {
  getAll: async (): Promise<Driver[]> => {
    const response = await api.get<Driver[]>('/api/admin/drivers');
    return response.data;
  },

  getById: async (id: string): Promise<Driver> => {
    const response = await api.get<Driver>(`/api/admin/drivers/${id}`);
    return response.data;
  },

  create: async (driver: Omit<Driver, 'id' | 'createdAt'>): Promise<Driver> => {
    const response = await api.post<Driver>('/api/admin/drivers', driver);
    return response.data;
  },

  update: async (id: string, driver: Partial<Driver>): Promise<Driver> => {
    const response = await api.put<Driver>(`/api/admin/drivers/${id}`, driver);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/admin/drivers/${id}`);
  },
};

export default api;
