/**
 * Maintenance windows service.
 *
 * Reads go through `dataSource.resolve()` so the Preview tab shows realistic
 * demo data until the backend answers `/api/health`, then auto-switches to
 * live data with no reload.
 */

import { api } from './api';
import { resolve } from './dataSource';
import { mockData } from './mockData';

export type MaintenanceWindow = {
  id: number;
  title: string;
  site: string;
  starts_at: string;
  status: string;
};

export async function listMaintenanceWindows(): Promise<MaintenanceWindow[]> {
  return resolve(
    () => api.get<MaintenanceWindow[]>('/api/maintenance-windows').then((r) => r.data),
    mockData.endpoints['GET /api/maintenance-windows'] as unknown as MaintenanceWindow[],
  );
}
