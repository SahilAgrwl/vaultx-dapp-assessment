import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { getRiskMeta } from 'helpers/assets';

// Risk level indicator + short investor memo for the Asset Detail Drawer.
export default function AssetRiskSummary({ asset }) {
  if (!asset) return null;

  const risk = getRiskMeta(asset.risk);

  return (
    <Box className="vx-panel" sx={{ p: 2.4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5 }}>
        <Typography className="mono" sx={{ fontSize: '9px', color: 'var(--dim)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Risk level
        </Typography>
        <Chip
          label={risk.label}
          size="small"
          sx={{ height: 26, fontSize: '11px', color: '#0a1411', background: risk.color, fontWeight: 800 }}
        />
      </Box>

      <Typography sx={{ mt: 1.2, fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6 }}>
        {risk.note}
      </Typography>

      {asset.memo ? (
        <>
          <Typography className="mono" sx={{ mt: 2.2, fontSize: '9px', color: 'var(--dim)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Asset memo
          </Typography>
          <Typography sx={{ mt: 1, fontSize: '14px', color: 'var(--text)', lineHeight: 1.7 }}>
            {asset.memo}
          </Typography>
        </>
      ) : null}
    </Box>
  );
}
