import Chip from '@mui/material/Chip';

/**
 * Coloured status pill. Known statuses get their own colour; anything else
 * renders neutral (the plan lets status be a free-text string).
 */

type PillSpec = {
  label: string;
  bg: string;
  fg: string;
};

const PILLS: Record<string, PillSpec> = {
  scheduled: { label: 'Scheduled', bg: '#e3f2fd', fg: '#0d47a1' },
  in_progress: { label: 'In progress', bg: '#fff3e0', fg: '#8a4b00' },
  completed: { label: 'Completed', bg: '#eceff1', fg: '#37474f' },
  cancelled: { label: 'Cancelled', bg: '#fdecea', fg: '#8a1c13' },
};

function humanise(raw: string): string {
  return raw
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase())
    .join(' ');
}

export function StatusPill({ status }: { status: string }) {
  const key = status.toLowerCase();
  const spec = PILLS[key] ?? { label: humanise(status), bg: '#f4f4f5', fg: '#3f3f46' };
  return (
    <Chip
      label={spec.label}
      size="small"
      sx={{
        bgcolor: spec.bg,
        color: spec.fg,
        fontWeight: 600,
        letterSpacing: 0.2,
        borderRadius: 1,
        height: 24,
        px: 0.5,
      }}
    />
  );
}
