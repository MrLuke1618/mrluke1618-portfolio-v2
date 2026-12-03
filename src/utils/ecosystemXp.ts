export const ECOSYSTEM_XP_STORAGE_KEY = 'mrluke_portfolio_ecosystem_xp';

export interface EcosystemXpMessage {
  type: 'MRLUKE_ECOSYSTEM_XP';
  appId: string;
  xpDelta: number;
  missionTitle: string;
  timestamp?: string;
}

export function isTrustedEcosystemOrigin(originOrUrl: string): boolean {
  if (!originOrUrl) return false;
  try {
    const parsed = new URL(originOrUrl);
    const { protocol, hostname } = parsed;
    if (protocol === 'https:') {
      if (hostname === 'mrluke1618.github.io') return true;
      if (hostname.endsWith('.pages.dev') && hostname.length > '.pages.dev'.length) return true;
      if (hostname.endsWith('.vercel.app') && hostname.length > '.vercel.app'.length) return true;
      return false;
    }
    if (protocol === 'http:') {
      return hostname === 'localhost' || hostname === '127.0.0.1';
    }
    return false;
  } catch {
    return false;
  }
}

export function parseEcosystemXpMessage(data: unknown): EcosystemXpMessage | null {
  if (!data || typeof data !== 'object') return null;
  const record = data as Record<string, unknown>;
  if (record.type !== 'MRLUKE_ECOSYSTEM_XP') return null;
  if (typeof record.appId !== 'string' || record.appId.trim().length === 0) return null;
  if (typeof record.xpDelta !== 'number' || !Number.isFinite(record.xpDelta)) return null;
  if (typeof record.missionTitle !== 'string') return null;

  const clampedDelta = Math.min(5000, Math.max(0, Math.round(record.xpDelta)));
  return {
    type: 'MRLUKE_ECOSYSTEM_XP',
    appId: record.appId.trim(),
    xpDelta: clampedDelta,
    missionTitle: record.missionTitle.trim(),
    timestamp: typeof record.timestamp === 'string' ? record.timestamp : undefined,
  };
}

export function loadStoredEcosystemXp(): number {
  try {
    const raw = window.localStorage.getItem(ECOSYSTEM_XP_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = Number(raw);
    if (!Number.isFinite(parsed) || parsed < 0) return 0;
    return Math.floor(parsed);
  } catch {
    return 0;
  }
}

export function saveStoredEcosystemXp(totalXp: number): void {
  try {
    const safeXp = Number.isFinite(totalXp) && totalXp >= 0 ? Math.floor(totalXp) : 0;
    window.localStorage.setItem(ECOSYSTEM_XP_STORAGE_KEY, String(safeXp));
  } catch {
    // Ignore storage quota/privacy-mode errors
  }
}
