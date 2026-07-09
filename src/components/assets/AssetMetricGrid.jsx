import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

// Investor metric tiles for the Asset Detail Drawer. Mirrors the stat-tile
// pattern used on the gallery cards (GalleryItems.jsx) so it reads as native UI.
function MetricTile({ label, value }) {
  return (
    <Box sx={{ p: 1.8, borderRadius: '14px', background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.08)', height: '100%' }}>
      <Typography sx={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', lineHeight: 1.2 }}>{value}</Typography>
      <Typography sx={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '8px', color: 'var(--dim)', letterSpacing: '0.12em', textTransform: 'uppercase', mt: 0.6 }}>
        {label}
      </Typography>
    </Box>
  );
}

export default function AssetMetricGrid({ asset }) {
  if (!asset) return null;

  const tiles = [
    ['Target APY', asset.apy],
    ['Occupancy', asset.occupancy],
    ['Minimum', asset.min],
    ['Asset type', asset.type],
    ['Status', asset.status],
    ['Funding', `${asset.funding}%`],
  ];

  return (
    <Box>
      <Grid container spacing={1.2}>
        {tiles.map(([label, value]) => (
          <Grid item xs={6} key={label}>
            <MetricTile label={label} value={value} />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 2.4 }}>
        <Typography sx={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px', color: 'var(--dim)', letterSpacing: '0.12em', textTransform: 'uppercase', mb: 1 }}>
          Funding progress
        </Typography>
        <LinearProgress variant="determinate" value={asset.funding} />
        <Typography sx={{ mt: 1, fontSize: '13px', color: 'var(--muted)' }}>
          {asset.funding}% of allocation completed
        </Typography>
      </Box>
    </Box>
  );
}
