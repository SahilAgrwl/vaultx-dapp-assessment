// Shared asset helpers for the investor-facing Asset Detail Drawer.
// The Gallery grid (GalleryItems `DATA`) and the Hero showcase (`showcaseAssets`)
// store per-asset data in two slightly different shapes. `normalizeAsset` maps
// either shape into one canonical investor object so the drawer and its
// sub-components can stay source-agnostic. Frontend-only — no backend/contract.

export const RISK_META = {
  Low: {
    label: 'Low',
    color: 'var(--green-2)',
    note: 'Stabilized asset with durable occupancy and contracted cash flow.',
  },
  Moderate: {
    label: 'Moderate',
    color: 'var(--gold-2)',
    note: 'Balanced profile with some lease-up, tenant, or market sensitivity.',
  },
  High: {
    label: 'Elevated',
    color: 'var(--red)',
    note: 'Higher target yield offset by greater market or execution risk.',
  },
};

// Resolve risk metadata, defaulting to Moderate for unknown/absent levels.
export function getRiskMeta(level) {
  return RISK_META[level] || RISK_META.Moderate;
}

// Accepts a number (76) or a percent string ('72%') and returns a clamped number.
export function parseFunding(value) {
  if (typeof value === 'number') return clampPercent(value);
  const parsed = parseFloat(String(value ?? '').replace('%', ''));
  return Number.isFinite(parsed) ? clampPercent(parsed) : 0;
}

function clampPercent(n) {
  return Math.max(0, Math.min(100, n));
}

// Map a raw asset object (either dataset shape) to the canonical investor shape.
export function normalizeAsset(raw) {
  if (!raw) return null;
  const specs = raw.specs || {};
  return {
    id: raw.id || '',
    name: raw.name || 'Untitled asset',
    type: raw.type || (Array.isArray(raw.tags) ? raw.tags[0] : '') || '—',
    location: raw.location || '—',
    apy: raw.apy || specs.yield || '—',
    occupancy: raw.occupancy || specs.occupancy || '—',
    funding: parseFunding(raw.funded ?? raw.raise),
    min: raw.min || '—',
    status: raw.status || 'Open',
    risk: raw.risk || 'Moderate',
    memo: raw.memo || '',
    img: raw.img || '',
  };
}
