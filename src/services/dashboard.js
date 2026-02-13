import { mockApi } from './api';

export const dashboardService = {
  getStats: () => mockApi.dashboard.getStats(),
  getRecentActivity: () => mockApi.dashboard.getRecentActivity(),
};

export default dashboardService;
