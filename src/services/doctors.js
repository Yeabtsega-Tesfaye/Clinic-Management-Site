import { mockApi } from './api';

export const doctorService = {
  getAll: () => mockApi.doctors.getAll(),
  getOnDuty: () => mockApi.doctors.getOnDuty(),
};