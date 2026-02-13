import axios from 'axios';

// Mock API base URL - will be replaced with actual backend URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('clinic_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('clinic_token');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

// Mock data generators
const generateMockPatients = (count) => {
  const names = ['John Doe', 'Jane Smith', 'Robert Johnson', 'Emily Davis', 'Michael Wilson'];
  const statuses = ['Active', 'Inactive', 'Pending'];
  const conditions = ['Hypertension', 'Diabetes', 'Asthma', 'Arthritis', 'Migraine'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: names[Math.floor(Math.random() * names.length)],
    email: `patient${i + 1}@example.com`,
    phone: `+1 (555) ${Math.floor(Math.random() * 9000000) + 1000000}`,
    age: Math.floor(Math.random() * 50) + 20,
    gender: ['Male', 'Female'][Math.floor(Math.random() * 2)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    condition: conditions[Math.floor(Math.random() * conditions.length)],
    lastVisit: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  }));
};

const generateMockAppointments = (count) => {
  const patients = generateMockPatients(10);
  const statuses = ['Scheduled', 'Completed', 'Cancelled', 'No-show'];
  const types = ['Consultation', 'Follow-up', 'Procedure', 'Check-up'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    patient: patients[Math.floor(Math.random() * patients.length)],
    date: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    time: `${Math.floor(Math.random() * 12) + 8}:${['00', '15', '30', '45'][Math.floor(Math.random() * 4)]} AM`,
    type: types[Math.floor(Math.random() * types.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    doctor: `Dr. ${['Smith', 'Johnson', 'Williams', 'Brown'][Math.floor(Math.random() * 4)]}`,
  }));
};

const generateMockDoctors = (count) => {
  const specialties = ['Cardiology', 'Dermatology', 'Neurology', 'Pediatrics', 'Orthopedics'];
  const statuses = ['On Duty', 'Off Duty', 'On Leave'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Dr. ${['Smith', 'Johnson', 'Williams', 'Brown', 'Davis'][i % 5]}`,
    specialty: specialties[Math.floor(Math.random() * specialties.length)],
    email: `dr.${['smith', 'johnson', 'williams', 'brown', 'davis'][i % 5]}@clinic.com`,
    phone: `+1 (555) ${Math.floor(Math.random() * 9000000) + 1000000}`,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    appointmentsToday: Math.floor(Math.random() * 10),
    rating: (Math.random() * 2 + 3).toFixed(1),
  }));
};

// Mock API methods with simulated delay
export const mockApi = {
  patients: {
    getAll: async (params = {}) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const patients = generateMockPatients(50);
      
      // Simulate search
      if (params.search) {
        const searchLower = params.search.toLowerCase();
        return patients.filter(p => 
          p.name.toLowerCase().includes(searchLower) ||
          p.email.toLowerCase().includes(searchLower)
        );
      }
      
      // Simulate pagination
      const page = params.page || 1;
      const limit = params.limit || 10;
      const start = (page - 1) * limit;
      const end = start + limit;
      
      return {
        data: patients.slice(start, end),
        total: patients.length,
        page,
        totalPages: Math.ceil(patients.length / limit),
      };
    },
    
    create: async (data) => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return { ...data, id: Date.now() };
    },
    
    update: async (id, data) => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return { id, ...data };
    },
    
    delete: async (id) => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return { success: true, id };
    },
  },
  
  appointments: {
    getAll: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return generateMockAppointments(20);
    },
    
    getToday: async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return generateMockAppointments(5);
    },
    
    create: async (data) => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return { ...data, id: Date.now() };
    },
  },
  
  doctors: {
    getAll: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return generateMockDoctors(8);
    },
    
    getOnDuty: async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      const doctors = generateMockDoctors(8);
      return doctors.filter(d => d.status === 'On Duty');
    },
  },
  
  dashboard: {
    getStats: async () => {
      await new Promise(resolve => setTimeout(resolve, 400));
      return {
        totalPatients: 1247,
        todayAppointments: 18,
        doctorsOnDuty: 4,
        revenue: 45280,
        monthlyGrowth: 12.5,
        pendingTasks: 7,
      };
    },
    
    getRecentActivity: async () => {
      await new Promise(resolve => setTimeout(resolve, 400));
      const activities = [
        { id: 1, type: 'appointment', description: 'New appointment scheduled with John Doe', time: '10 min ago' },
        { id: 2, type: 'patient', description: 'Patient Jane Smith updated medical records', time: '25 min ago' },
        { id: 3, type: 'payment', description: 'Payment received from Robert Johnson', time: '1 hour ago' },
        { id: 4, type: 'appointment', description: 'Appointment completed with Dr. Smith', time: '2 hours ago' },
      ];
      return activities;
    },
  },
};

export default api;