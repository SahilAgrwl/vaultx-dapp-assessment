import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWeb3React } from '@web3-react/core';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Account from 'components/account';

// Investor action panel for the Asset Detail Drawer.
// "Request access" and "Go to presale" are wallet-gated: disabled until a wallet
// is connected, with a "Connect Wallet required" message + inline connect button.
// No backend — "Request access" shows an inline confirmation only.
export default function AssetActionPanel({ asset, onClose }) {
  const navigate = useNavigate();
  const { account, library } = useWeb3React();
  const isConnected = Boolean(account && library);
  const [requested, setRequested] = useState(false);

  const goToPresale = () => {
    navigate('/presale');
    if (onClose) onClose();
  };

  return (
    <Box>
      <Typography className="mono" sx={{ fontSize: '9px', color: 'var(--dim)', letterSpacing: '0.12em', textTransform: 'uppercase', mb: 1.4 }}>
        Investor actions
      </Typography>

      <Stack spacing={1.5}>
        <Button
          variant="contained"
          fullWidth
          disabled={!isConnected}
          onClick={() => setRequested(true)}
        >
          Request access
        </Button>

        <Button
          variant="outlined"
          fullWidth
          disabled={!isConnected}
          onClick={goToPresale}
          sx={{
            borderRadius: '999px',
            borderColor: 'rgba(228,211,169,.18)',
            color: 'var(--text)',
            textTransform: 'none',
            '&:hover': { borderColor: 'rgba(215,181,109,.34)', background: 'rgba(255,255,255,.03)' },
          }}
        >
          Go to presale
        </Button>
      </Stack>

      {isConnected && requested ? (
        <Box sx={{ mt: 1.8, p: 1.6, borderRadius: '14px', background: 'rgba(112,181,139,.08)', border: '1px solid rgba(151,217,176,.22)' }}>
          <Typography sx={{ fontSize: '13px', color: 'var(--green-2)', lineHeight: 1.6 }}>
            Access request registered for {asset?.id} — our team will reach out with allocation details.
          </Typography>
        </Box>
      ) : null}

      {!isConnected ? (
        <Box sx={{ mt: 1.8, p: 2, borderRadius: '14px', background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.08)' }}>
          <Typography className="mono" sx={{ fontSize: '9px', color: 'var(--gold-2)', letterSpacing: '0.12em', textTransform: 'uppercase', mb: 1 }}>
            Connect Wallet required
          </Typography>
          <Typography sx={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.6, mb: 1.6 }}>
            Investor actions are disabled until you connect a wallet.
          </Typography>
          <Account />
        </Box>
      ) : null}
    </Box>
  );
}
