import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import type { MaintenanceWindow } from '../services/maintenanceWindows';
import { StatusPill } from './StatusPill';

/** Format the ISO datetime for the viewer's local timezone. */
function formatLocal(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function MaintenanceWindowsTable({ rows }: { rows: MaintenanceWindow[] }) {
  if (rows.length === 0) {
    return (
      <Paper
        variant="outlined"
        sx={{
          p: 6,
          textAlign: 'center',
          borderStyle: 'dashed',
          bgcolor: 'transparent',
        }}
      >
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          No maintenance windows scheduled.
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="medium">
        <TableHead>
          <TableRow sx={{ '& th': { fontWeight: 700, color: 'text.secondary' } }}>
            <TableCell>Title</TableCell>
            <TableCell>Site</TableCell>
            <TableCell>Starts at</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              hover
              sx={{ '&:last-of-type td': { borderBottom: 0 } }}
            >
              <TableCell sx={{ fontWeight: 500 }}>{row.title}</TableCell>
              <TableCell>
                <Box
                  component="span"
                  sx={{
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    fontSize: '0.85rem',
                    color: 'text.secondary',
                  }}
                >
                  {row.site}
                </Box>
              </TableCell>
              <TableCell>{formatLocal(row.starts_at)}</TableCell>
              <TableCell>
                <StatusPill status={row.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
