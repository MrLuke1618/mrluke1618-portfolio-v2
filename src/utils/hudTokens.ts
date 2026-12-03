/**
 * Futuristic AI HUD & Menu Tokens for MrLuke1618 Portfolio v2
 * Structural grammar adapted from Foxfire '95 (`game/uiTokens.ts`):
 * - Idle controls stay on deep obsidian surfaces with crisp tactile borders/shadows.
 * - ONLY the active/selected or hovered control receives the vibrant semantic accent + inset indicator.
 * - Tabular numerals (`tabular-nums`) for all counters, XP, and timers.
 */

export const AI_HUD_TOKENS = {
  surface: {
    canvas: '#050811',
    panel: '#0B101B',
    card: '#111827',
    border: '#1E293B',
    borderHover: '#334155',
    inkPrimary: '#F8FAFC',
    inkMuted: '#94A3B8',
  },
  semantic: {
    cyan: '#22D3EE',     // Primary CTA, active focus, hardware keycaps
    violet: '#8B5CF6',   // AI Intelligence, Web Apps, Skill Tree
    emerald: '#34D399',  // Live/Verified status, Random Boot, XP
    amber: '#F59E0B',    // AI Games Arena, Flagship badges
    rose: '#F43F5E',     // Video Theater & YouTube Cinema
  },
} as const;

export const HUD_KEYCAP_CLASS =
  'inline-flex items-center rounded border border-[#1E293B] bg-[#050811] px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wide text-[#22D3EE]';

export type HudAccent = 'cyan' | 'amber' | 'violet' | 'emerald' | 'rose';

const ACCENT_ACTIVE_CLASSES: Record<HudAccent, string> = {
  cyan: 'border-[#22D3EE] bg-[#0F2438] text-white shadow-[inset_0_-2px_0_#22D3EE,2px_2px_0_rgba(2,6,23,0.9)]',
  amber: 'border-[#F59E0B] bg-[#261B0A] text-[#FDE68A] shadow-[inset_0_-2px_0_#F59E0B,2px_2px_0_rgba(2,6,23,0.9)]',
  violet: 'border-[#8B5CF6] bg-[#1D1538] text-white shadow-[inset_0_-2px_0_#8B5CF6,2px_2px_0_rgba(2,6,23,0.9)]',
  emerald: 'border-[#34D399] bg-[#0A261E] text-[#A7F3D0] shadow-[inset_0_-2px_0_#34D399,2px_2px_0_rgba(2,6,23,0.9)]',
  rose: 'border-[#F43F5E] bg-[#2B0F1A] text-white shadow-[inset_0_-2px_0_#F43F5E,2px_2px_0_rgba(2,6,23,0.9)]',
};

const ACCENT_HOVER_CLASSES: Record<HudAccent, string> = {
  cyan: 'hover:border-[#22D3EE] hover:bg-[#0E1E30] hover:text-white hover:shadow-[inset_3px_0_0_#22D3EE,2px_2px_0_rgba(2,6,23,0.9)]',
  amber: 'hover:border-[#F59E0B] hover:bg-[#1E170B] hover:text-[#FDE68A] hover:shadow-[inset_3px_0_0_#F59E0B,2px_2px_0_rgba(2,6,23,0.9)]',
  violet: 'hover:border-[#8B5CF6] hover:bg-[#17122B] hover:text-white hover:shadow-[inset_3px_0_0_#8B5CF6,2px_2px_0_rgba(2,6,23,0.9)]',
  emerald: 'hover:border-[#34D399] hover:bg-[#0B201A] hover:text-[#A7F3D0] hover:shadow-[inset_3px_0_0_#34D399,2px_2px_0_rgba(2,6,23,0.9)]',
  rose: 'hover:border-[#F43F5E] hover:bg-[#220E16] hover:text-white hover:shadow-[inset_3px_0_0_#F43F5E,2px_2px_0_rgba(2,6,23,0.9)]',
};

export function getAiMenuButtonClass(selected: boolean, accent: HudAccent = 'cyan'): string {
  const base =
    'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold tracking-tight transition-all duration-150 focus:outline-none';
  if (selected) {
    return `${base} ${ACCENT_ACTIVE_CLASSES[accent]}`;
  }
  return `${base} border-[#1E293B] bg-[#0B101B] text-[#CBD5E1] shadow-[2px_2px_0_rgba(2,6,23,0.75)] ${ACCENT_HOVER_CLASSES[accent]}`;
}
