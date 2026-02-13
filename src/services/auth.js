import { mockApi } from './api';

export const authService = {
  login: async (email, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (email === 'admin@clinic.com' && password === 'password') {
      return {
        user: {
          id: 1,
          name: 'Clinic Administrator',
          email: 'admin@clinic.com',
          role: 'admin',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
        },
        token: 'mock-jwt-token-12345',
      };
    }
    
    throw new Error('Invalid credentials');
  },
  
  logout: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return { success: true };
  },
  
  getCurrentUser: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      id: 1,
      name: 'Clinic Administrator',
      email: 'admin@clinic.com',
      role: 'admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    };
  },
};