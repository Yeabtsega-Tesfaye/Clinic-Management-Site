import { mockApi } from './api';

export const appointmentService = {
  getAll: () => mockApi.appointments.getAll(),
  getToday: () => mockApi.appointments.getToday(),
  create: (data) => mockApi.appointments.create(data),
};