import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';

import { MaintenanceWindowsTable } from './components/MaintenanceWindowsTable';
import {
  listMaintenanceWindows,
  type MaintenanceWindow,
} from './services/maintenanceWindows';

// Root component. All styling goes in `sx` — MUI v6 dropped the shorthand props.
export function App() {
  const [rows, setRows] = useState<MaintenanceWindow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    listMaintenanceWindows()
      .then((r) => {
        if (!cancelled) setRows(r);
      })
      .catch((e: unknown) => {
        if (!cancelled) setError(e instanceof Error ? e.message : String(e));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const count = rows?.length ?? 0;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#fafafa',
        py: { xs: 4, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="overline"
            sx={{ color: 'text.secondary', letterSpacing: 1.2 }}
          >
            Operations
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
            Maintenance Windows
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
            {rows === null
              ? 'Loading…'
              : `${count} ${count === 1 ? 'window' : 'windows'}, sorted by start time`}
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
            Could not load maintenance windows: {error}
          </Alert>
        )}

        {rows === null ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <MaintenanceWindowsTable rows={rows} />
        )}
      </Container>
    </Box>
  );
}
