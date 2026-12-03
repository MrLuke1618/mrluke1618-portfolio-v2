import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import {
  Gamepad2,
  Video,
  Cpu,
  GraduationCap,
  Workflow,
  Settings,
  Sparkles,
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  AudioLines,
  Headphones,
} from 'lucide-react';
import { GameZoneId } from '../../types/game';
import { sound } from '../../constants/soundEffects';
import { lofiAudioEngine, LoFiMood, MOOD_CONFIGS } from '../../utils/lofiAudioEngine';

interface PortfolioMainMenuProps {
  activeZone: GameZoneId;
  onSelectZone: (zone: GameZoneId, shouldEnter?: boolean) => void;
  onOpenAIDrawer: () => void;
  ecosystemXp: number;
  language: 'en' | 'vi';
  onSetLanguage: (lang: 'en' | 'vi') => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isVoiceEnabled: boolean;
  onToggleVoice: () => void;
  isModalOpen: boolean;
}

interface PrimaryMenuItem {
  id: GameZoneId;
  titleEn: string;
  titleVi: string;
  badgeEn: string;
  badgeVi: string;
  accentDay: string;
  accentDark: string;
  icon: React.ReactNode;
}

interface SecondaryMenuItem {
  id: GameZoneId | 'settings' | 'ask-ai';
  labelEn: string;
  labelVi: string;
  accent: string;
  icon: React.ReactNode;
}

const PRIMARY_ITEMS: PrimaryMenuItem[] = [
  {
    id: 'arcade',
    titleEn: 'AI GAMES ARENA',
    titleVi: 'ĐẤU TRƯỜNG GAME AI',
    badgeEn: 'PLAYABLE · 01',
    badgeVi: 'CHƠI NGAY · 01',
    accentDay: '#C2410C',
    accentDark: '#E0483E',
    icon: <Gamepad2 className="h-4 w-4" />,
  },
  {
    id: 'vault',
    titleEn: 'YOUTUBE CINEMA & VIDEO VAULT',
    titleVi: 'RẠP YOUTUBE & KHO VIDEO',
    badgeEn: '72K + HYPERFRAMES · 02',
    badgeVi: '72K + HYPERFRAMES · 02',
    accentDay: '#B45309',
    accentDark: '#D97706',
    icon: <Video className="h-4 w-4" />,
  },
  {
    id: 'projects',
    titleEn: 'AI PROJECTS & LAB',
    titleVi: 'PHÒNG THÍ NGHIỆM AI',
    badgeEn: 'LIVE TOOLS · 03',
    badgeVi: 'CÔNG CỤ AI · 03',
    accentDay: '#0E7490',
    accentDark: '#0891B2',
    icon: <Cpu className="h-4 w-4" />,
  },
];

const SECONDARY_ITEMS: SecondaryMenuItem[] = [
  {
    id: 'academy',
    labelEn: 'Career & Certs',
    labelVi: 'Sự nghiệp',
    accent: '#059669',
    icon: <GraduationCap className="h-3.5 w-3.5" />,
  },
  {
    id: 'shipyard',
    labelEn: 'AI Workflows',
    labelVi: 'Quy trình AI',
    accent: '#0284C7',
    icon: <Workflow className="h-3.5 w-3.5" />,
  },
  {
    id: 'settings',
    labelEn: 'Settings',
    labelVi: 'Cài đặt',
    accent: '#B45309',
    icon: <Settings className="h-3.5 w-3.5" />,
  },
  {
    id: 'ask-ai',
    labelEn: 'Ask AI',
    labelVi: 'Hỏi AI',
    accent: '#7C3AED',
    icon: <Sparkles className="h-3.5 w-3.5" />,
  },
];

const REMOTION_SPRING = { type: 'spring' as const, stiffness: 160, damping: 20, mass: 0.9 };

export const PortfolioMainMenu: React.FC<PortfolioMainMenuProps> = ({
  activeZone,
  onSelectZone,
  onOpenAIDrawer,
  ecosystemXp,
  language,
  onSetLanguage,
  isMuted,
  onToggleMute,
  isVoiceEnabled,
  onToggleVoice,
  isModalOpen,
}) => {
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [focusRow, setFocusRow] = useState<'primary' | 'secondary'>('primary');
  const [primaryIdx, setPrimaryIdx] = useState<number>(0);
  const [secondaryIdx, setSecondaryIdx] = useState<number>(0);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(lofiAudioEngine.getIsPlaying());
  const [musicMood, setMusicMood] = useState<LoFiMood>(lofiAudioEngine.getMood());
  const [musicVolume, setMusicVolume] = useState<number>(lofiAudioEngine.getMasterVolume());

  useEffect(() => {
    return lofiAudioEngine.subscribe(() => {
      setIsMusicPlaying(lofiAudioEngine.getIsPlaying());
      setMusicMood(lofiAudioEngine.getMood());
      setMusicVolume(lofiAudioEngine.getMasterVolume());
    });
  }, []);

  const isDaylight = language === 'en';

  const currentHighlightedZone: GameZoneId =
    focusRow === 'primary'
      ? PRIMARY_ITEMS[primaryIdx].id
      : SECONDARY_ITEMS[secondaryIdx].id === 'ask-ai' || SECONDARY_ITEMS[secondaryIdx].id === 'settings'
        ? activeZone
        : (SECONDARY_ITEMS[secondaryIdx].id as GameZoneId);

  const triggerSelection = useCallback(
    (row: 'primary' | 'secondary', pIdx: number, sIdx: number) => {
      sound.playBip(780, 0.05);
      if (row === 'primary') {
        onSelectZone(PRIMARY_ITEMS[pIdx].id, true);
      } else {
        const item = SECONDARY_ITEMS[sIdx];
        if (item.id === 'ask-ai') {
          onOpenAIDrawer();
        } else if (item.id === 'settings') {
          setIsSettingsOpen(true);
        } else {
          onSelectZone(item.id, true);
        }
      }
    },
    [onOpenAIDrawer, onSelectZone],
  );

  // Full Keyboard Navigation (WASD / Arrows / Enter / Escape for Settings)
  useEffect(() => {
    if (isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isSettingsOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setIsSettingsOpen(false);
          sound.playBip(520, 0.04);
        }
        return;
      }

      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      const key = e.key.toLowerCase();

      if (key === 'w' || e.key === 'ArrowUp') {
        e.preventDefault();
        sound.playBip(620, 0.03);
        if (focusRow === 'secondary') {
          setFocusRow('primary');
          setPrimaryIdx(PRIMARY_ITEMS.length - 1);
          onSelectZone(PRIMARY_ITEMS[PRIMARY_ITEMS.length - 1].id, false);
        } else {
          const next = (primaryIdx - 1 + PRIMARY_ITEMS.length) % PRIMARY_ITEMS.length;
          setPrimaryIdx(next);
          onSelectZone(PRIMARY_ITEMS[next].id, false);
        }
      } else if (key === 's' || e.key === 'ArrowDown') {
        e.preventDefault();
        sound.playBip(620, 0.03);
        if (focusRow === 'primary') {
          if (primaryIdx < PRIMARY_ITEMS.length - 1) {
            const next = primaryIdx + 1;
            setPrimaryIdx(next);
            onSelectZone(PRIMARY_ITEMS[next].id, false);
          } else {
            setFocusRow('secondary');
            const secItem = SECONDARY_ITEMS[secondaryIdx];
            if (secItem.id !== 'ask-ai' && secItem.id !== 'settings') onSelectZone(secItem.id, false);
          }
        } else {
          setFocusRow('primary');
          setPrimaryIdx(0);
          onSelectZone(PRIMARY_ITEMS[0].id, false);
        }
      } else if (key === 'a' || e.key === 'ArrowLeft') {
        e.preventDefault();
        sound.playBip(680, 0.03);
        setFocusRow('secondary');
        const next = (secondaryIdx - 1 + SECONDARY_ITEMS.length) % SECONDARY_ITEMS.length;
        setSecondaryIdx(next);
        const secItem = SECONDARY_ITEMS[next];
        if (secItem.id !== 'ask-ai' && secItem.id !== 'settings') onSelectZone(secItem.id, false);
      } else if (key === 'd' || e.key === 'ArrowRight') {
        e.preventDefault();
        sound.playBip(680, 0.03);
        setFocusRow('secondary');
        const next = (secondaryIdx + 1) % SECONDARY_ITEMS.length;
        setSecondaryIdx(next);
        const secItem = SECONDARY_ITEMS[next];
        if (secItem.id !== 'ask-ai' && secItem.id !== 'settings') onSelectZone(secItem.id, false);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerSelection(focusRow, primaryIdx, secondaryIdx);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusRow, primaryIdx, secondaryIdx, isModalOpen, isSettingsOpen, onSelectZone, triggerSelection]);

  const unlockedTier = ecosystemXp >= 200 ? 3 : ecosystemXp >= 50 ? 2 : 1;

  return (
    <div
      className="relative h-full w-full select-none overflow-hidden transition-colors duration-700"
      style={{
        background: isDaylight
          ? 'linear-gradient(180deg, #0284C7 0%, #38BDF8 28%, #BAE6FD 48%, #FEF3C7 56%, #0D9488 58%, #0F766E 100%)'
          : 'linear-gradient(180deg, #130F26 0%, #3E2045 28%, #9B4150 48%, #EA8C55 56%, #133B46 58%, #091420 100%)',
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setParallax({
          x: ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 24,
          y: ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 10,
        });
      }}
    >
      {/* HYPERFRAMES x REMOTION LAYER 1: Sun / Sunset Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: parallax.y * -0.4 }}
        transition={{ ...REMOTION_SPRING, delay: 0.05 }}
        className="pointer-events-none absolute right-[16%] top-[14%] h-44 w-44 sm:h-60 sm:w-60 rounded-full"
        style={{
          transform: `translate(${parallax.x * -0.35}px, 0)`,
          background: isDaylight
            ? 'radial-gradient(circle, #FFFBEB 0%, rgba(254,240,138,0.85) 28%, rgba(253,224,71,0.22) 60%, rgba(253,224,71,0) 75%)'
            : 'radial-gradient(circle, #FEF08A 0%, rgba(245,158,11,0.65) 32%, rgba(224,72,62,0.22) 62%, rgba(224,72,62,0) 78%)',
        }}
      />

      {/* HYPERFRAMES x REMOTION LAYER 2: Ha Long Limestone Karst Mountains SVG */}
      <motion.svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0, x: parallax.x * -0.25 }}
        transition={{ ...REMOTION_SPRING, delay: 0.1 }}
        className="pointer-events-none absolute inset-x-0 top-[35%] h-[23%] w-[106%] -left-[3%]"
      >
        <path
          d="M0,240 L0,145 Q65,65 130,135 Q195,40 265,125 Q335,85 400,150 Q480,75 560,155 L880,155 Q955,60 1030,140 Q1115,35 1200,120 Q1290,55 1370,130 L1440,115 L1440,240 Z"
          fill={isDaylight ? '#4B7B80' : '#2C1E3A'}
          opacity="0.72"
        />
        <path
          d="M0,240 L0,175 Q90,110 185,170 Q275,95 365,175 Q440,130 525,180 L920,180 Q1010,105 1105,170 Q1210,90 1315,165 L1440,145 L1440,240 Z"
          fill={isDaylight ? '#2D5A61' : '#1E152B'}
        />
      </motion.svg>

      {/* HYPERFRAMES x REMOTION LAYER 3: Shimmering Water Ripples & Courtyard Bridge */}
      <div className="pointer-events-none absolute inset-x-0 top-[56%] bottom-0 overflow-hidden">
        {/* Sun-path reflection on water */}
        <motion.div
          animate={{ opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[18%] top-2 h-36 w-28 blur-xl"
          style={{
            background: isDaylight
              ? 'linear-gradient(180deg, rgba(254,240,138,0.7) 0%, rgba(254,240,138,0) 100%)'
              : 'linear-gradient(180deg, rgba(245,158,11,0.55) 0%, rgba(224,72,62,0) 100%)',
          }}
        />
        {/* Perspective Stone Courtyard Terrace & Causeway */}
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="h-full w-full">
          <rect
            x="160"
            y="0"
            width="1120"
            height="22"
            fill={isDaylight ? '#E2D7C3' : '#2B3445'}
            stroke={isDaylight ? '#A8967A' : '#475569'}
            strokeWidth="2"
          />
          <polygon
            points="640,22 800,22 980,420 460,420"
            fill={isDaylight ? '#D6C7B0' : '#232B3A'}
            stroke={isDaylight ? '#A8967A' : '#334155'}
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* HYPERFRAMES x REMOTION LAYER 4: Central Vietnamese Pavilion + 4 Reactive Shrines */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[35%] flex items-end justify-center gap-4 sm:gap-10 px-4"
        style={{ transform: `translate(${parallax.x * -0.5}px, 0)` }}
      >
        {/* Prop 1: Video Cinema & Film Reel Shrine ('vault') */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{
            opacity: 1,
            y: currentHighlightedZone === 'vault' ? -8 : 0,
            scale: currentHighlightedZone === 'vault' ? 1.12 : 1,
          }}
          transition={REMOTION_SPRING}
          className="hidden sm:flex flex-col items-center"
          style={{
            filter:
              currentHighlightedZone === 'vault'
                ? 'drop-shadow(0 0 18px rgba(244,63,94,0.75))'
                : 'drop-shadow(0 6px 10px rgba(0,0,0,0.35))',
          }}
        >
          <svg width="76" height="86" viewBox="0 0 76 86">
            <rect x="12" y="64" width="52" height="22" rx="3" fill={isDaylight ? '#D6C7B0' : '#334155'} stroke="#78350F" strokeWidth="1.5" />
            <circle cx="26" cy="20" r="11" fill="#334155" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="50" cy="20" r="11" fill="#334155" stroke="#F59E0B" strokeWidth="2" />
            <rect x="14" y="28" width="48" height="36" rx="4" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
            <rect x="19" y="33" width="38" height="24" rx="2" fill="#0F172A" />
            <rect x="23" y="42" width="5" height="12" fill="#F43F5E" />
            <rect x="31" y="37" width="5" height="17" fill="#F59E0B" />
            <rect x="39" y="40" width="5" height="14" fill="#F43F5E" />
            <rect x="47" y="44" width="5" height="10" fill="#22D3EE" />
          </svg>
        </motion.div>

        {/* Prop 2: Pixel Arcade Cabinet ('arcade') */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{
            opacity: 1,
            y: currentHighlightedZone === 'arcade' ? -8 : 0,
            scale: currentHighlightedZone === 'arcade' ? 1.12 : 1,
          }}
          transition={{ ...REMOTION_SPRING, delay: 0.05 }}
          className="flex flex-col items-center"
          style={{
            filter:
              currentHighlightedZone === 'arcade'
                ? 'drop-shadow(0 0 18px rgba(224,72,62,0.8))'
                : 'drop-shadow(0 6px 10px rgba(0,0,0,0.35))',
          }}
        >
          <svg width="64" height="92" viewBox="0 0 64 92">
            <path d="M12,12 L52,12 L56,30 L56,90 L8,90 L8,30 Z" fill="#7F1D1D" stroke="#29170B" strokeWidth="2" />
            <rect x="13" y="14" width="38" height="10" rx="2" fill="#F59E0B" />
            <rect x="14" y="28" width="36" height="26" rx="2" fill="#090D16" stroke="#F59E0B" strokeWidth="1.5" />
            <polygon points="32,33 25,49 39,49" fill="#F59E0B" />
            <polygon points="32,39 28,49 36,49" fill="#FEF3C7" />
            <rect x="8" y="56" width="48" height="8" rx="2" fill="#1E293B" />
          </svg>
        </motion.div>

        {/* Center Landmark: Vietnamese Khue Van Cac Pavilion Gate */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...REMOTION_SPRING, delay: 0.12 }}
          className="flex flex-col items-center"
          style={{ filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.35))' }}
        >
          <svg width="210" height="136" viewBox="0 0 210 136">
            {/* Base Steps */}
            <rect x="20" y="122" width="170" height="12" rx="2" fill={isDaylight ? '#CBD5E1' : '#334155'} />
            <rect x="30" y="114" width="150" height="8" rx="2" fill={isDaylight ? '#E2E8F0' : '#475569'} />
            {/* Vermilion Pillars */}
            <rect x="44" y="64" width="10" height="50" fill="#B91C1C" />
            <rect x="74" y="64" width="10" height="50" fill="#B91C1C" />
            <rect x="126" y="64" width="10" height="50" fill="#B91C1C" />
            <rect x="156" y="64" width="10" height="50" fill="#B91C1C" />
            {/* Inner Circular Sun Window */}
            <circle cx="105" cy="84" r="16" fill="#29170B" stroke="#F59E0B" strokeWidth="2.5" />
            <circle cx="105" cy="84" r="10" fill="#FDE68A" opacity="0.88" />
            {/* Lower Curved Roof */}
            <path d="M16,64 Q105,46 194,64 L182,72 L28,72 Z" fill="#991B1B" stroke="#F59E0B" strokeWidth="2" />
            {/* Upper Pavilion Tier */}
            <rect x="64" y="34" width="82" height="22" fill="#7F1D1D" stroke="#F59E0B" strokeWidth="1.5" />
            <path d="M44,36 Q105,12 166,36 L154,44 L56,44 Z" fill="#B91C1C" stroke="#F59E0B" strokeWidth="2" />
            <polygon points="105,6 111,18 99,18" fill="#F59E0B" />
          </svg>
        </motion.div>

        {/* Prop 3: Holographic AI Core ('projects' / 'shipyard') */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{
            opacity: 1,
            y: currentHighlightedZone === 'projects' || currentHighlightedZone === 'shipyard' ? -8 : 0,
            scale: currentHighlightedZone === 'projects' || currentHighlightedZone === 'shipyard' ? 1.12 : 1,
          }}
          transition={{ ...REMOTION_SPRING, delay: 0.08 }}
          className="flex flex-col items-center"
          style={{
            filter:
              currentHighlightedZone === 'projects' || currentHighlightedZone === 'shipyard'
                ? 'drop-shadow(0 0 18px rgba(34,211,238,0.85))'
                : 'drop-shadow(0 6px 10px rgba(0,0,0,0.35))',
          }}
        >
          <svg width="72" height="90" viewBox="0 0 72 90">
            <rect x="14" y="68" width="44" height="22" rx="3" fill={isDaylight ? '#D6C7B0' : '#334155'} stroke="#78350F" strokeWidth="1.5" />
            <motion.g
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <polygon points="36,12 54,34 36,56 18,34" fill="#0891B2" stroke="#67E8F9" strokeWidth="2" />
              <text x="36" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">
                AI
              </text>
            </motion.g>
          </svg>
        </motion.div>

        {/* Prop 4: Career Trophy & Skill Crystals ('academy') */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{
            opacity: 1,
            y: currentHighlightedZone === 'academy' || currentHighlightedZone === 'lounge' ? -8 : 0,
            scale: currentHighlightedZone === 'academy' || currentHighlightedZone === 'lounge' ? 1.12 : 1,
          }}
          transition={{ ...REMOTION_SPRING, delay: 0.14 }}
          className="hidden sm:flex flex-col items-center"
          style={{
            filter:
              currentHighlightedZone === 'academy' || currentHighlightedZone === 'lounge'
                ? 'drop-shadow(0 0 18px rgba(16,185,129,0.8))'
                : 'drop-shadow(0 6px 10px rgba(0,0,0,0.35))',
          }}
        >
          <svg width="76" height="88" viewBox="0 0 76 88">
            <rect x="12" y="66" width="52" height="22" rx="3" fill={isDaylight ? '#D6C7B0' : '#334155'} stroke="#78350F" strokeWidth="1.5" />
            <path d="M24,30 L52,30 L47,52 L29,52 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
            <rect x="34" y="52" width="8" height="10" fill="#B45309" />
            <rect x="27" y="60" width="22" height="6" rx="1" fill="#92400E" />
            {[0, 1, 2].map((c) => (
              <polygon
                key={c}
                points={`${22 + c * 16},12 ${26 + c * 16},20 ${22 + c * 16},26 ${18 + c * 16},20`}
                fill={c < unlockedTier ? '#10B981' : '#64748B'}
              />
            ))}
          </svg>
        </motion.div>
      </div>

      {/* HYPERFRAMES x REMOTION LAYER 5: Hoa Phuong Do Corner Branches & Hoa Sen Lotuses */}
      <motion.svg
        viewBox="0 0 220 140"
        animate={{ rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-0 top-0 w-40 sm:w-64 origin-top-left"
      >
        <path d="M-10,12 Q70,28 165,16" stroke="#3B1E14" strokeWidth="7" fill="none" />
        <path d="M40,22 Q85,55 125,68" stroke="#3B1E14" strokeWidth="4" fill="none" />
        {[
          [38, 22, 16, '#DC2626'],
          [75, 28, 18, '#EA580C'],
          [116, 18, 15, '#DC2626'],
          [155, 20, 13, '#F59E0B'],
          [92, 56, 14, '#B91C1C'],
          [124, 66, 11, '#EA580C'],
        ].map(([cx, cy, r, fill], idx) => (
          <circle key={idx} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} opacity="0.92" />
        ))}
      </motion.svg>

      <motion.svg
        viewBox="0 0 220 140"
        animate={{ rotate: [1.5, -1.5, 1.5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-0 top-0 w-40 sm:w-64 origin-top-right -scale-x-100"
      >
        <path d="M-10,12 Q70,28 165,16" stroke="#3B1E14" strokeWidth="7" fill="none" />
        <path d="M40,22 Q85,55 125,68" stroke="#3B1E14" strokeWidth="4" fill="none" />
        {[
          [38, 22, 16, '#DC2626'],
          [75, 28, 18, '#EA580C'],
          [116, 18, 15, '#DC2626'],
          [155, 20, 13, '#F59E0B'],
          [92, 56, 14, '#B91C1C'],
          [124, 66, 11, '#EA580C'],
        ].map(([cx, cy, r, fill], idx) => (
          <circle key={idx} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} opacity="0.92" />
        ))}
      </motion.svg>

      {/* Foreground Hoa Sen Lotus Pads */}
      {[
        { pos: 'left-[8%] bottom-[12%]', delay: 0 },
        { pos: 'right-[8%] bottom-[14%]', delay: 0.8 },
      ].map((lotus, i) => (
        <motion.svg
          key={i}
          width="88"
          height="54"
          viewBox="0 0 88 54"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.2, delay: lotus.delay, repeat: Infinity, ease: 'easeInOut' }}
          className={`pointer-events-none absolute ${lotus.pos} hidden sm:block`}
        >
          <ellipse cx="44" cy="42" rx="34" ry="8" fill="#065F46" />
          <path d="M44,10 Q56,24 52,38 L36,38 Q32,24 44,10 Z" fill="#F472B6" />
          <path d="M32,18 Q40,28 40,38 L24,38 Q22,26 32,18 Z" fill="#F9A8D4" />
          <path d="M56,18 Q66,26 64,38 L48,38 Q48,28 56,18 Z" fill="#F9A8D4" />
        </motion.svg>
      ))}

      {/* Tier 1: Display Hero Title Block — Single Unified Color */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...REMOTION_SPRING, delay: 0.15 }}
        className="pointer-events-none relative z-10 flex flex-col items-center pt-6 sm:pt-9 text-center px-4"
      >
        <h1
          className="font-serif text-4xl sm:text-5xl font-black tracking-[0.08em] uppercase text-[#FFFBEB]"
          style={{
            textShadow: isDaylight
              ? '0 3px 0 #29170B, 0 5px 18px rgba(41,23,11,0.45)'
              : '0 3px 0 #16112B, 0 6px 24px rgba(0,0,0,0.9)',
          }}
        >
          {language === 'vi' ? 'CAO MINH HOÀNG' : 'HOANG CAO MINH'}
        </h1>
        <p
          className={`mt-1.5 text-xs sm:text-sm font-bold tracking-wide ${
            isDaylight ? 'text-[#29170B]' : 'text-[#FDE68A]'
          }`}
          style={{
            textShadow: isDaylight ? '0 1px 6px rgba(255,255,255,0.85)' : '0 2px 8px rgba(0,0,0,0.9)',
          }}
        >
          {language === 'en'
            ? 'AI Game Director · Multimedia Strategist · Creative Technologist'
            : 'Đạo diễn Game AI · Chiến lược gia Đa phương tiện · Kỹ sư Sáng tạo'}
        </p>
        <p
          className={`mt-1 font-mono text-[11px] font-semibold ${
            isDaylight ? 'text-[#451A03]' : 'text-[#E2E8F0]/90'
          }`}
        >
          @2026 Developed by MrLuke1618.
        </p>
      </motion.div>

      {/* Bottom-Center Foxfire '95 x HyperFrames Command Menu Box */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...REMOTION_SPRING, delay: 0.28 }}
        className="absolute inset-x-0 bottom-7 sm:bottom-9 z-20 flex justify-center px-4"
      >
        <div
          className={`w-full max-w-[560px] rounded-xl border-2 p-3 backdrop-blur-md transition-colors duration-300 ${
            isDaylight
              ? 'border-[#92400E] bg-[#FDF8EE]/95 shadow-[0_18px_40px_rgba(41,23,11,0.28),4px_4px_0_#78350F]'
              : 'border-[#F59E0B]/80 bg-[#0B101B]/92 shadow-[0_18px_48px_rgba(0,0,0,0.85),4px_4px_0_rgba(2,6,23,0.95)]'
          }`}
        >
          {/* Tier 2: Primary Menu Rows */}
          <div className="space-y-1.5">
            {PRIMARY_ITEMS.map((item, idx) => {
              const isSelected = focusRow === 'primary' && primaryIdx === idx;
              const activeBg = isDaylight ? item.accentDay : item.accentDark;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => {
                    setFocusRow('primary');
                    setPrimaryIdx(idx);
                    onSelectZone(item.id, false);
                  }}
                  onClick={() => triggerSelection('primary', idx, secondaryIdx)}
                  className="flex w-full items-center justify-between rounded-md border px-3.5 py-2.5 text-left transition-all duration-150"
                  style={
                    isSelected
                      ? {
                          backgroundColor: activeBg,
                          borderColor: '#FEF3C7',
                          color: '#FFFFFF',
                          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.28)',
                        }
                      : isDaylight
                        ? {
                            backgroundColor: '#24160E',
                            borderColor: '#451A03',
                            color: '#FEF3C7',
                          }
                        : {
                            backgroundColor: '#111827',
                            borderColor: '#1E293B',
                            color: '#F8FAFC',
                          }
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 font-mono text-xs font-black">
                      {isSelected ? '▸' : '·'}
                    </span>
                    <span className={isSelected ? 'text-white' : 'text-[#F59E0B]'}>
                      {item.icon}
                    </span>
                    <span className="font-sans text-xs sm:text-sm font-extrabold tracking-wide">
                      {language === 'en' ? item.titleEn : item.titleVi}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[10px] font-bold tracking-wider ${
                      isSelected ? 'text-[#FEF3C7]' : 'text-[#D6D3D1]'
                    }`}
                  >
                    {language === 'en' ? item.badgeEn : item.badgeVi}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Secondary 4-Button Sub-Row */}
          <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {SECONDARY_ITEMS.map((item, idx) => {
              const isSelected = focusRow === 'secondary' && secondaryIdx === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => {
                    setFocusRow('secondary');
                    setSecondaryIdx(idx);
                    if (item.id !== 'ask-ai' && item.id !== 'settings') onSelectZone(item.id, false);
                  }}
                  onClick={() => triggerSelection('secondary', primaryIdx, idx)}
                  className="flex items-center justify-center gap-1.5 rounded-md border px-2 py-2 text-[11px] font-bold transition-all"
                  style={
                    isSelected
                      ? {
                          borderColor: item.accent,
                          backgroundColor: isDaylight ? '#FDE68A' : `${item.accent}28`,
                          color: isDaylight ? '#29170B' : '#FFFFFF',
                          boxShadow: `inset 0 -2px 0 ${item.accent}`,
                        }
                      : isDaylight
                        ? {
                            borderColor: '#D97706',
                            backgroundColor: '#FAF2E1',
                            color: '#29170B',
                          }
                        : {
                            borderColor: '#1E293B',
                            backgroundColor: '#0F172A',
                            color: '#CBD5E1',
                          }
                  }
                >
                  <span style={{ color: item.accent }}>{item.icon}</span>
                  <span>{language === 'en' ? item.labelEn : item.labelVi}</span>
                </button>
              );
            })}
          </div>

          {/* Tier 3: Monospace Keycap Strip + Direct EN / VI Theme Toggle */}
          <div
            className={`mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-md px-2.5 py-1.5 font-mono text-[10px] font-bold ${
              isDaylight
                ? 'bg-[#24160E] text-[#FDE68A]'
                : 'border-t border-[#1E293B] bg-[#090D16] text-[#94A3B8]'
            }`}
          >
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{language === 'en' ? '[W/S] Move' : '[W/S] Di chuyển'}</span>
              <span>•</span>
              <span>{language === 'en' ? '[A/D] Switch' : '[A/D] Chuyển mục'}</span>
              <span>•</span>
              <span>{language === 'en' ? '[ENTER] Select' : '[ENTER] Chọn'}</span>
            </div>

            {/* Direct EN (Daylight) / VI (Dark) Toggle inside Menu Selection */}
            <div className="flex items-center rounded border border-[#F59E0B]/40 bg-black/30 p-0.5">
              <button
                type="button"
                onClick={() => {
                  onSetLanguage('en');
                  sound.playBip(720, 0.04);
                }}
                className={`rounded px-2 py-0.5 text-[10px] font-extrabold transition ${
                  language === 'en'
                    ? 'bg-[#C2410C] text-white'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
                title="English (Bright Daylight Mode)"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => {
                  onSetLanguage('vi');
                  sound.playBip(720, 0.04);
                }}
                className={`rounded px-2 py-0.5 text-[10px] font-extrabold transition ${
                  language === 'vi'
                    ? 'bg-[#F59E0B] text-[#090D16]'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
                title="Tiếng Việt (Sunset Dark Mode)"
              >
                VI
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Settings & Audio Modal */}
      {isSettingsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsSettingsOpen(false);
          }}
        >
          <div
            className={`w-full max-w-md rounded-xl border-2 p-5 shadow-2xl ${
              isDaylight
                ? 'border-[#92400E] bg-[#FDF8EE] text-[#29170B]'
                : 'border-[#F59E0B] bg-[#0B101B] text-[#F8FAFC]'
            }`}
          >
            <div className="flex items-center justify-between border-b border-current/15 pb-3">
              <div className="flex items-center gap-2">
                <Settings className="h-4 w-4 text-[#D97706]" />
                <h2 className="font-serif text-lg font-extrabold tracking-wide">
                  {language === 'en' ? 'SETTINGS & AUDIO' : 'CÀI ĐẶT & ÂM THANH'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="rounded-lg border border-current/20 p-1.5 hover:bg-current/10"
                aria-label="Close settings"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {/* Background Music Controls */}
              <div className="rounded-lg border border-current/15 p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider">
                      {language === 'en' ? 'Background Music' : 'Nhạc nền'}
                    </div>
                    <div className="font-mono text-[11px] opacity-75">
                      {language === 'en' ? MOOD_CONFIGS[musicMood]?.nameEn : MOOD_CONFIGS[musicMood]?.nameVi}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (isMusicPlaying) lofiAudioEngine.pause();
                      else lofiAudioEngine.play().catch(() => {});
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D97706] px-3 py-1.5 font-mono text-xs font-bold text-white hover:bg-[#B45309]"
                  >
                    {isMusicPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isMusicPlaying ? (language === 'en' ? 'Pause' : 'Tạm dừng') : (language === 'en' ? 'Play' : 'Phát')}</span>
                  </button>
                </div>
                <div className="mt-2.5 flex items-center gap-1.5">
                  {(['latenight', 'elevator', 'cyberpunk'] as LoFiMood[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => lofiAudioEngine.setMood(m)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                        musicMood === m
                          ? 'border-[#D97706] bg-[#D97706] text-white'
                          : 'border-current/20 opacity-80 hover:opacity-100'
                      }`}
                    >
                      {m === 'latenight' ? 'Lo-Fi' : m === 'elevator' ? 'Elevator' : 'Cyber'}
                    </button>
                  ))}
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={musicVolume}
                    onChange={(e) => lofiAudioEngine.setMasterVolume(parseFloat(e.target.value))}
                    className="ml-auto w-24 accent-[#D97706]"
                    aria-label="Music volume"
                  />
                </div>
              </div>

              {/* Voice & SFX Toggles */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onToggleVoice}
                  className="flex items-center justify-center gap-2 rounded-lg border border-current/20 px-3 py-2 text-xs font-bold hover:bg-current/5"
                >
                  <AudioLines className="h-4 w-4 text-[#D97706]" />
                  <span>
                    {language === 'en'
                      ? `Voice: ${isVoiceEnabled ? 'ON' : 'OFF'}`
                      : `Giọng đọc: ${isVoiceEnabled ? 'BẬT' : 'TẮT'}`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onToggleMute}
                  className="flex items-center justify-center gap-2 rounded-lg border border-current/20 px-3 py-2 text-xs font-bold hover:bg-current/5"
                >
                  {isMuted ? <VolumeX className="h-4 w-4 text-[#DC2626]" /> : <Volume2 className="h-4 w-4 text-[#059669]" />}
                  <span>
                    {language === 'en' ? `SFX: ${isMuted ? 'MUTED' : 'ON'}` : `Âm hiệu: ${isMuted ? 'TẮT' : 'BẬT'}`}
                  </span>
                </button>
              </div>

              {/* Lo-Fi Lounge Shortcut + Skill XP */}
              <div className="flex items-center justify-between border-t border-current/15 pt-3">
                <span className="font-mono text-xs font-bold opacity-80">
                  {language === 'en' ? 'Ecosystem XP:' : 'Điểm XP:'} {ecosystemXp}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsSettingsOpen(false);
                    onSelectZone('lounge', true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-current/25 px-3 py-1.5 text-xs font-bold hover:bg-current/10"
                >
                  <Headphones className="h-3.5 w-3.5 text-[#7C3AED]" />
                  <span>{language === 'en' ? 'Open Lo-Fi & Contact' : 'Mở Lo-Fi & Liên hệ'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
