import { useState, useEffect } from 'react';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { normalizeAsset } from 'helpers/assets';
import AssetMetricGrid from './AssetMetricGrid';
import AssetRiskSummary from './AssetRiskSummary';
import AssetActionPanel from './AssetActionPanel';

// Standalone investor-focused asset detail drawer. Slides in from the right when
// an RWA asset card is clicked (Gallery grid + Hero showcase). Frontend-only:
// consumes the existing asset data (normalized) — no backend/contract calls.
// Mirrors the app's Drawer precedent (layout/Header/SideDrawer.jsx).
export default function AssetDetailDrawer({ asset, open, onClose }) {
  // Retain the last asset so content stays visible during the close animation
  // (parents clear the asset on close).
  const [cached, setCached] = useState(null);
  useEffect(() => {
    if (asset) setCached(asset);
  }, [asset]);
  const data = normalizeAsset(asset || cached);

  return (
    <Drawer
      anchor="right"
      variant="temporary"
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        zIndex: 10000,
        '& .MuiDrawer-paper': {
          width: { xs: '100%', sm: 440, md: 480 },
          maxWidth: '100%',
          background: 'linear-gradient(180deg, rgba(8,19,17,.98), rgba(10,24,21,.98))',
          borderLeft: '1px solid rgba(215,181,109,.1)',
          boxShadow: '-16px 0 80px rgba(0,0,0,.7)',
          overflowX: 'hidden',
        },
      }}
      BackdropProps={{ style: { backgroundColor: 'rgba(4,10,9,.75)', backdropFilter: 'none' } }}
    >
      {data ? (
        <Box role="dialog" aria-label={`${data.name} details`}>
          {/* Top accent bar (matches the account dialogs) */}
          <Box sx={{ height: 2, background: 'linear-gradient(90deg,transparent,var(--gold),var(--green),transparent)' }} />

          {/* Header: cover image, id/name/location, type + status chips, close */}
          <Box sx={{ position: 'relative', height: 220 }}>
            {data.img ? (
              <Box component="img" src={data.img} alt={data.name} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : null}
            <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,19,17,.9), rgba(8,19,17,.1) 60%, rgba(8,19,17,.35))' }} />

            <IconButton
              onClick={onClose}
              aria-label="Close asset details"
              sx={{
                position: 'absolute', top: 14, right: 14,
                color: 'var(--muted)', background: 'rgba(8,19,17,.55)',
                border: '1px solid rgba(255,255,255,.08)', borderRadius: '10px', width: 34, height: 34,
                '&:hover': { color: 'var(--text)', borderColor: 'rgba(215,181,109,.24)' },
              }}
            >
              <CloseIcon sx={{ fontSize: 16 }} />
            </IconButton>

            <Stack direction="row" spacing={1} sx={{ position: 'absolute', top: 16, left: 16 }}>
              <Chip label={data.type} sx={{ height: 28, color: 'var(--gold-2)', background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)' }} />
              <Chip label={data.status} sx={{ height: 28, color: '#0a1411', background: 'linear-gradient(135deg, var(--gold-2), var(--gold))' }} />
            </Stack>

            <Box sx={{ position: 'absolute', left: 20, bottom: 18, right: 20 }}>
              <Typography className="mono" sx={{ fontSize: '10px', color: 'var(--gold-2)', letterSpacing: '0.16em', textTransform: 'uppercase', mb: 0.8 }}>
                {data.id}
              </Typography>
              <Typography sx={{ fontFamily: 'Manrope, sans-serif', fontSize: '24px', fontWeight: 800, color: 'var(--text)', lineHeight: 1.08, letterSpacing: '-.04em' }}>
                {data.name}
              </Typography>
              <Typography sx={{ fontSize: '14px', color: 'var(--muted)', mt: 0.8 }}>{data.location}</Typography>
            </Box>
          </Box>

          {/* Body */}
          <Stack spacing={2.6} sx={{ p: 3 }}>
            <AssetMetricGrid asset={data} />
            <AssetRiskSummary asset={data} />
            <AssetActionPanel key={data.id} asset={data} onClose={onClose} />
          </Stack>
        </Box>
      ) : null}
    </Drawer>
  );
}
