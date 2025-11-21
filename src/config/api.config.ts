export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
};

export const API_ENDPOINTS = {
  // Auth
  auth: {
    login: '/auth/login',
    register: '/auth/register',
  },
  // Users
  users: {
    list: '/users',
    byId: (id: string) => `/users/${id}`,
    create: '/users',
    delete: (id: string) => `/users/${id}`,
  },
  // Products
  products: {
    list: '/products',
    byId: (id: string) => `/products/${id}`,
    create: '/products',
    update: (id: string) => `/products/${id}`,
    delete: (id: string) => `/products/${id}`,
  },
  // Roles
  roles: {
    list: '/roles',
    byId: (id: string) => `/roles/${id}`,
    create: '/roles',
    update: (id: string) => `/roles/${id}`,
    delete: (id: string) => `/roles/${id}`,
  },
  // Medical History (si lo implementas en el backend)
  medicalHistory: {
    list: '/medical-history',
    byId: (id: string) => `/medical-history/${id}`,
    create: '/medical-history',
    update: (id: string) => `/medical-history/${id}`,
    delete: (id: string) => `/medical-history/${id}`,
  },
};
