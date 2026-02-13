import { mockApi } from './api';

export const patientService = {
  getAll: (params) => mockApi.patients.getAll(params),
  create: (data) => mockApi.patients.create(data),
  update: (id, data) => mockApi.patients.update(id, data),
  delete: (id) => mockApi.patients.delete(id),
};