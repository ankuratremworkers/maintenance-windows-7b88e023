/**
 * Preview-tab demo data.
 *
 * Hand-written so the values match the real schema:
 *   - `status` uses the actual enum values (scheduled/in_progress/completed/cancelled)
 *   - `starts_at` is ISO-8601, anchored to "now" so the demo always spans
 *     past / current / future no matter when the sandbox opens the page.
 *
 * The auto-generator produced status="active" and unformatted starts_at values,
 * which would render as "Invalid Date" pills — replaced accordingly.
 */

type MaintenanceWindow = {
  id: number;
  title: string;
  site: string;
  starts_at: string;
  status: string;
};

function isoOffset(days: number, hours = 0): string {
  const d = new Date();
  d.setUTCMilliseconds(0);
  d.setUTCSeconds(0);
  d.setTime(d.getTime() + days * 86_400_000 + hours * 3_600_000);
  return d.toISOString().replace(/\.\d{3}Z$/, '');
}

const windows: MaintenanceWindow[] = [
  {
    id: 1,
    title: 'Storage array firmware upgrade',
    site: 'London DC',
    starts_at: isoOffset(-7, -3),
    status: 'completed',
  },
  {
    id: 2,
    title: 'Core switch replacement',
    site: 'Frankfurt DC',
    starts_at: isoOffset(-2),
    status: 'completed',
  },
  {
    id: 3,
    title: 'Kubernetes control-plane patching',
    site: 'eu-west-1',
    starts_at: isoOffset(0, -1),
    status: 'in_progress',
  },
  {
    id: 4,
    title: 'Postgres primary failover drill',
    site: 'us-east-1',
    starts_at: isoOffset(1, 4),
    status: 'scheduled',
  },
  {
    id: 5,
    title: 'Edge CDN certificate rotation',
    site: 'global-edge',
    starts_at: isoOffset(3),
    status: 'scheduled',
  },
  {
    id: 6,
    title: 'Legacy VPN decommission window',
    site: 'Singapore DC',
    starts_at: isoOffset(10),
    status: 'cancelled',
  },
];

export const mockData = {
  models: {
    MaintenanceWindow: windows,
  },
  endpoints: {
    'GET /api/maintenance-windows': windows,
    'GET /api/health': { status: 'ok' },
  },
} as const;

export type MockData = typeof mockData;
