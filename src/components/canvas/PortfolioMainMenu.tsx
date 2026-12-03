import React, { useEffect, useRef, useState, useCallback } from 'react';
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

const easeOutCubic = (x: number): number => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);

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
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const smoothMouseRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });

  const [focusRow, setFocusRow] = useState<'primary' | 'secondary'>('primary');
  const [primaryIdx, setPrimaryIdx] = useState<number>(0);
  const [secondaryIdx, setSecondaryIdx] = useState<number>(0);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Audio state synced for Settings modal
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

  const highlightedZoneRef = useRef<GameZoneId>(currentHighlightedZone);
  highlightedZoneRef.current = currentHighlightedZone;

  const isDaylightRef = useRef<boolean>(isDaylight);
  isDaylightRef.current = isDaylight;

  const xpRef = useRef<number>(ecosystemXp);
  xpRef.current = ecosystemXp;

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

  // Smooth 2D Layered Courtyard Scene
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const startTime = performance.now();

    const propFocus = { vault: 0, arcade: 1, ai: 0, career: 0 };

    const particles = Array.from({ length: 40 }, (_, i) => ({
      x: ((i * 137) % 1000) / 1000,
      y: ((i * 73) % 1000) / 1000,
      speedX: 0.014 + (i % 4) * 0.005,
      speedY: 0.02 + (i % 5) * 0.006,
      phase: i * 0.7,
      size: 2.5 + (i % 3),
      isPetal: i % 2 === 0,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(parent.clientWidth * dpr);
      canvas.height = Math.floor(parent.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawRect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    const drawHoiAnLantern = (
      cx: number,
      cy: number,
      scale: number,
      color: string,
      glowColor: string,
      t: number,
      phase: number,
      alpha: number,
    ) => {
      if (alpha <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      const sway = Math.sin(t * 1.3 + phase) * 3.5 * scale;
      const lx = cx + sway;
      const ly = cy + Math.cos(t * 1.1 + phase) * 2.5 * scale;

      const rad = ctx.createRadialGradient(lx, ly, 2, lx, ly, 36 * scale);
      rad.addColorStop(0, glowColor);
      rad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rad;
      ctx.beginPath();
      ctx.arc(lx, ly, 36 * scale, 0, Math.PI * 2);
      ctx.fill();

      drawRect(lx - 1 * scale, ly - 16 * scale, 2 * scale, 5 * scale, '#29170B');
      drawRect(lx - 5 * scale, ly - 11 * scale, 10 * scale, 3 * scale, '#D97706');
      drawRect(lx - 8 * scale, ly - 8 * scale, 16 * scale, 16 * scale, color);
      drawRect(lx - 10 * scale, ly - 5 * scale, 20 * scale, 10 * scale, color);
      drawRect(lx - 4 * scale, ly - 4 * scale, 8 * scale, 8 * scale, '#FEF3C7');
      drawRect(lx - 5 * scale, ly + 8 * scale, 10 * scale, 3 * scale, '#D97706');
      drawRect(lx - 1.5 * scale, ly + 11 * scale, 3 * scale, 7 * scale, '#EF4444');
      ctx.restore();
    };

    const drawVietnamesePavilion = (cx: number, horizonY: number, scale: number, daylight: boolean, build: number) => {
      if (build <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = build;
      const dropY = (1 - build) * 20 * scale;
      const baseY = horizonY + dropY;
      const w = 174 * scale;

      // Stone terrace balustrade behind props
      drawRect(cx - w * 2.6, baseY - 4 * scale, w * 5.2, 6 * scale, daylight ? '#CBD5E1' : '#334155');
      drawRect(cx - w * 2.6, baseY - 12 * scale, w * 5.2, 3 * scale, daylight ? '#94A3B8' : '#475569');

      // Pavilion stone platform
      drawRect(cx - w * 0.65, baseY - 12 * scale, w * 1.3, 12 * scale, daylight ? '#94A3B8' : '#334155');
      drawRect(cx - w * 0.58, baseY - 18 * scale, w * 1.16, 6 * scale, daylight ? '#CBD5E1' : '#475569');

      // Four vermilion pillars
      [-0.42, -0.18, 0.14, 0.38].forEach((px) => {
        drawRect(cx + w * px, baseY - 66 * scale, 8 * scale, 48 * scale, '#B91C1C');
        drawRect(cx + w * px + 2 * scale, baseY - 66 * scale, 2.5 * scale, 48 * scale, '#EF4444');
      });

      // Warm glowing interior
      drawRect(cx - 28 * scale, baseY - 62 * scale, 56 * scale, 40 * scale, daylight ? '#451A1A' : '#1E1B2E');
      const winGlow = ctx.createRadialGradient(cx, baseY - 42 * scale, 2, cx, baseY - 42 * scale, 26 * scale);
      winGlow.addColorStop(0, 'rgba(253, 230, 138, 0.95)');
      winGlow.addColorStop(0.65, 'rgba(245, 158, 11, 0.35)');
      winGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = winGlow;
      ctx.beginPath();
      ctx.arc(cx, baseY - 42 * scale, 26 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Lower curved Vietnamese roof tier
      drawRect(cx - w * 0.6, baseY - 70 * scale, w * 1.2, 8 * scale, '#7F1D1D');
      drawRect(cx - w * 0.67, baseY - 74 * scale, 18 * scale, 5 * scale, '#D97706');
      drawRect(cx + w * 0.56, baseY - 74 * scale, 18 * scale, 5 * scale, '#D97706');

      // Upper tier & finial
      drawRect(cx - w * 0.36, baseY - 90 * scale, w * 0.72, 16 * scale, daylight ? '#475569' : '#1F2937');
      drawRect(cx - w * 0.44, baseY - 96 * scale, w * 0.88, 7 * scale, '#991B1B');
      drawRect(cx - w * 0.52, baseY - 100 * scale, 16 * scale, 5 * scale, '#F59E0B');
      drawRect(cx + w * 0.42, baseY - 100 * scale, 16 * scale, 5 * scale, '#F59E0B');
      drawRect(cx - 3 * scale, baseY - 110 * scale, 6 * scale, 12 * scale, '#F59E0B');
      ctx.restore();
    };

    // Detailed Pixel-Clustered Hoa Phuong Do Branches (No crude 4 circles)
    const drawFlamboyantCanopy = (isLeft: boolean, w: number, scale: number, t: number, build: number) => {
      if (build <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = build;
      const sway = Math.sin(t * 1.1 + (isLeft ? 0 : 1.5)) * 3 * scale;
      const slideIn = (1 - build) * 32 * scale * (isLeft ? -1 : 1);
      const baseX = (isLeft ? 0 : w) + slideIn;
      const dir = isLeft ? 1 : -1;

      // Dark organic branch segments
      drawRect(baseX + dir * (isLeft ? 0 : 165 * scale), 18 * scale, 165 * scale, 7 * scale, '#3B1E14');
      drawRect(baseX + dir * (isLeft ? 45 * scale : 120 * scale), 25 * scale, 75 * scale, 5 * scale, '#3B1E14');

      // Layered pixel blossom dithered clusters
      const palette = ['#991B1B', '#DC2626', '#EA580C', '#F59E0B'];
      for (let i = 0; i < 24; i++) {
        const bx = baseX + dir * ((14 + (i * 19) % 155) * scale) + sway;
        const by = (10 + ((i * 23) % 62)) * scale;
        const bw = (10 + (i % 4) * 4) * scale;
        const bh = (8 + (i % 3) * 3) * scale;
        drawRect(bx - bw * 0.5, by, bw, bh, palette[i % palette.length]);
      }
      // Subtle green leaves mixed in
      for (let i = 0; i < 10; i++) {
        const lx = baseX + dir * ((20 + (i * 29) % 140) * scale) + sway;
        const ly = (14 + ((i * 17) % 52)) * scale;
        drawRect(lx, ly, 7 * scale, 4 * scale, '#15803D');
      }
      ctx.restore();
    };

    const render = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const daylight = isDaylightRef.current;

      smoothMouseRef.current.x += (mouseRef.current.x - smoothMouseRef.current.x) * 0.06;
      smoothMouseRef.current.y += (mouseRef.current.y - smoothMouseRef.current.y) * 0.06;

      const hz = highlightedZoneRef.current;
      propFocus.vault += ((hz === 'vault' ? 1 : 0) - propFocus.vault) * 0.09;
      propFocus.arcade += ((hz === 'arcade' ? 1 : 0) - propFocus.arcade) * 0.09;
      propFocus.ai += (((hz === 'projects' || hz === 'shipyard') ? 1 : 0) - propFocus.ai) * 0.09;
      propFocus.career += (((hz === 'academy' || hz === 'lounge') ? 1 : 0) - propFocus.career) * 0.09;

      const skyBuild = easeOutCubic(elapsed / 0.45);
      const karstBuild = easeOutCubic((elapsed - 0.1) / 0.55);
      const pavilionBuild = easeOutCubic((elapsed - 0.25) / 0.65);
      const propsBuild = easeOutCubic((elapsed - 0.4) / 0.7);
      const foliageBuild = easeOutCubic((elapsed - 0.5) / 0.65);

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) {
        animId = requestAnimationFrame(render);
        return;
      }

      const px = (smoothMouseRef.current.x - 0.5) * 20;
      const py = (smoothMouseRef.current.y - 0.5) * 8;
      const horizonY = h * 0.53;
      const scale = Math.max(0.72, Math.min(1.25, w / 1280));

      // 1. Sky Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      if (daylight) {
        skyGrad.addColorStop(0, '#0284C7');
        skyGrad.addColorStop(0.45, '#5EEAD4');
        skyGrad.addColorStop(0.75, '#BAE6FD');
        skyGrad.addColorStop(1, '#FEF3C7');
      } else {
        skyGrad.addColorStop(0, '#141026');
        skyGrad.addColorStop(0.45, '#4A2449');
        skyGrad.addColorStop(0.78, '#9D4452');
        skyGrad.addColorStop(1, '#EA8C55');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, horizonY);

      // 2. Sun / Sunset Orb
      const sunX = w * (daylight ? 0.76 : 0.72) - px * 0.28;
      const sunY = h * (daylight ? 0.2 : 0.34) - py * 0.28 + (1 - skyBuild) * 20;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 10 * scale, sunX, sunY, 120 * scale);
      if (daylight) {
        sunGlow.addColorStop(0, 'rgba(255, 251, 235, 0.98)');
        sunGlow.addColorStop(0.35, 'rgba(253, 224, 71, 0.42)');
        sunGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
      } else {
        sunGlow.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
        sunGlow.addColorStop(0.4, 'rgba(245, 158, 11, 0.4)');
        sunGlow.addColorStop(1, 'rgba(224, 72, 62, 0)');
      }
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 120 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = daylight ? '#FFFBEB' : '#FEF08A';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 26 * scale, 0, Math.PI * 2);
      ctx.fill();

      // 3. Layered Limestone Karst Mountains
      ctx.save();
      ctx.globalAlpha = karstBuild;
      ctx.fillStyle = daylight ? '#476A73' : '#261C33';
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      const karstOffset = (1 - karstBuild) * 22 * scale;
      for (let x = 0; x <= w + 40; x += 36) {
        const ridge = Math.sin(x * 0.0055 + 0.8) * 38 + Math.cos(x * 0.013) * 18;
        ctx.lineTo(x, horizonY - 34 * scale - ridge * scale + karstOffset);
      }
      ctx.lineTo(w, horizonY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 4. Reflective Summer Water
      const waterGrad = ctx.createLinearGradient(0, horizonY, 0, h);
      if (daylight) {
        waterGrad.addColorStop(0, '#14B8A6');
        waterGrad.addColorStop(0.45, '#0D9488');
        waterGrad.addColorStop(1, '#0F766E');
      } else {
        waterGrad.addColorStop(0, '#133B46');
        waterGrad.addColorStop(0.45, '#0D2936');
        waterGrad.addColorStop(1, '#091420');
      }
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, horizonY, w, h - horizonY);

      for (let y = horizonY + 8; y < h; y += 13) {
        const waveW = 36 + ((y * 7) % 45);
        const waveX = (w * 0.5 + Math.sin(elapsed * 0.9 + y * 0.12) * 32 + y * 13) % (w - waveW);
        ctx.fillStyle = daylight ? 'rgba(255, 255, 255, 0.25)' : 'rgba(253, 230, 138, 0.12)';
        ctx.fillRect(waveX, y, waveW, 2);
      }

      // 5. Stone Courtyard Causeway
      ctx.fillStyle = daylight ? '#94A3B8' : '#2A3342';
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - 64 * scale - px * 0.45, horizonY);
      ctx.lineTo(w * 0.5 + 64 * scale - px * 0.45, horizonY);
      ctx.lineTo(w * 0.5 + 220 * scale - px * 0.75, h);
      ctx.lineTo(w * 0.5 - 220 * scale - px * 0.75, h);
      ctx.closePath();
      ctx.fill();

      // 6. Central Pavilion & Stone Balustrade
      drawVietnamesePavilion(w * 0.5 - px * 0.45, horizonY + 4 * scale, scale, daylight, pavilionBuild);

      // 7. Smooth Reactive 2D Hero Props on Stone Pedestals
      const drawReactiveProp = (
        x: number,
        baseY: number,
        focus: number,
        glowColor: string,
        drawFn: (s: number) => void,
      ) => {
        if (propsBuild <= 0.01) return;
        ctx.save();
        ctx.globalAlpha = propsBuild;
        const s = scale * (1 + focus * 0.12) * (0.75 + 0.25 * propsBuild);
        const liftY = baseY - focus * 5 * scale + (1 - propsBuild) * 16 * scale;

        if (focus > 0.04) {
          const g = ctx.createRadialGradient(x, liftY - 22 * s, 4, x, liftY - 22 * s, 70 * s);
          g.addColorStop(0, `${glowColor}${Math.round(focus * 85).toString(16).padStart(2, '0')}`);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, liftY - 22 * s, 70 * s, 0, Math.PI * 2);
          ctx.fill();
        }

        // Stone pedestal base
        drawRect(x - 22 * s, liftY - 14 * s, 44 * s, 14 * s, daylight ? '#CBD5E1' : '#334155');
        drawRect(x - 25 * s, liftY - 17 * s, 50 * s, 4 * s, daylight ? '#94A3B8' : '#475569');

        ctx.translate(x, liftY - 17 * s);
        drawFn(s);
        ctx.restore();
      };

      const propY = horizonY + 12 * scale;

      // 7A. Video Editing CRT & Film Reels ('vault')
      drawReactiveProp(w * 0.18 - px * 0.7, propY, propFocus.vault, '#F43F5E', (s) => {
        drawRect(-22 * s, -34 * s, 44 * s, 32 * s, '#1E293B');
        drawRect(-18 * s, -30 * s, 36 * s, 22 * s, '#0F172A');
        for (let b = 0; b < 5; b++) {
          const bh = (6 + Math.abs(Math.sin(elapsed * 4 + b * 0.9)) * 12) * s;
          drawRect(-14 * s + b * 6 * s, -10 * s - bh, 3.5 * s, bh, b % 2 === 0 ? '#F43F5E' : '#F59E0B');
        }
        drawRect(-14 * s, -44 * s, 10 * s, 10 * s, '#64748B');
        drawRect(4 * s, -44 * s, 10 * s, 10 * s, '#64748B');
      });

      // 7B. Pixel Arcade Cabinet ('arcade')
      drawReactiveProp(w * 0.33 - px * 0.6, propY, propFocus.arcade, '#E0483E', (s) => {
        drawRect(-18 * s, -52 * s, 36 * s, 52 * s, '#7F1D1D');
        drawRect(-15 * s, -48 * s, 30 * s, 7 * s, '#F59E0B');
        drawRect(-14 * s, -37 * s, 28 * s, 20 * s, '#090D16');
        const flameH = (9 + Math.sin(elapsed * 6) * 3) * s;
        drawRect(-4 * s, -19 * s - flameH, 8 * s, flameH, '#F59E0B');
        drawRect(-2 * s, -19 * s - flameH * 0.6, 4 * s, flameH * 0.6, '#FEF3C7');
        drawRect(-20 * s, -17 * s, 40 * s, 5 * s, '#1E293B');
      });

      // 7C. Holographic AI Core ('projects' / 'shipyard')
      drawReactiveProp(w * 0.67 - px * 0.6, propY, propFocus.ai, '#22D3EE', (s) => {
        const floatY = Math.sin(elapsed * 2.2) * 4 * s;
        drawRect(-10 * s, -34 * s + floatY, 20 * s, 20 * s, '#0891B2');
        drawRect(-5 * s, -29 * s + floatY, 10 * s, 10 * s, '#67E8F9');
        for (let n = 0; n < 3; n++) {
          const ang = elapsed * 1.8 + (n * Math.PI * 2) / 3;
          const nx = Math.cos(ang) * 20 * s;
          const ny = -24 * s + floatY + Math.sin(ang) * 7 * s;
          drawRect(nx - 2 * s, ny - 2 * s, 4 * s, 4 * s, n === 0 ? '#A855F7' : '#22D3EE');
        }
      });

      // 7D. Career Trophy & Dynamic Skill Crystals ('academy')
      drawReactiveProp(w * 0.82 - px * 0.7, propY, propFocus.career, '#10B981', (s) => {
        drawRect(-8 * s, -24 * s, 16 * s, 18 * s, '#F59E0B');
        drawRect(-5 * s, -21 * s, 10 * s, 12 * s, '#FEF3C7');
        drawRect(-3 * s, -6 * s, 6 * s, 6 * s, '#B45309');
        const unlockedTier = xpRef.current >= 200 ? 3 : xpRef.current >= 50 ? 2 : 1;
        for (let c = 0; c < 3; c++) {
          const sx = -12 * s + c * 12 * s;
          drawRect(sx - 2.5 * s, -36 * s, 5 * s, 7 * s, c < unlockedTier ? '#10B981' : '#475569');
        }
      });

      // 8. Detailed Pixel Hoa Phuong Do Branches & Lanterns
      drawFlamboyantCanopy(true, w, scale, elapsed, foliageBuild);
      drawFlamboyantCanopy(false, w, scale, elapsed, foliageBuild);

      if (!daylight) {
        drawHoiAnLantern(w * 0.11 - px * 0.9, h * 0.25, scale * 1.1, '#E0483E', 'rgba(224,72,62,0.35)', elapsed, 0.2, foliageBuild);
        drawHoiAnLantern(w * 0.89 - px * 0.9, h * 0.27, scale * 1.1, '#F59E0B', 'rgba(245,158,11,0.35)', elapsed, 1.9, foliageBuild);
        drawHoiAnLantern(w * 0.13 - px, h * 0.74, scale * 0.95, '#F59E0B', 'rgba(245,158,11,0.28)', elapsed, 3.1, foliageBuild);
        drawHoiAnLantern(w * 0.87 - px, h * 0.74, scale * 0.95, '#22D3EE', 'rgba(34,211,238,0.28)', elapsed, 4.4, foliageBuild);
      }

      // 9. Stylized Vietnamese Lotus Pads (Hoa Sen)
      ctx.save();
      ctx.globalAlpha = foliageBuild;
      [
        [w * 0.19 - px, h * 0.72],
        [w * 0.81 - px, h * 0.73],
      ].forEach(([lx, ly], idx) => {
        const bob = Math.sin(elapsed * 1.4 + idx) * 2.5;
        drawRect(lx - 20 * scale, ly + bob, 40 * scale, 7 * scale, '#065F46');
        drawRect(lx - 9 * scale, ly - 7 * scale + bob, 18 * scale, 8 * scale, '#F472B6');
        drawRect(lx - 4 * scale, ly - 12 * scale + bob, 8 * scale, 6 * scale, '#FBCFE8');
      });
      ctx.restore();

      // 10. Drifting Summer Petals & Fireflies
      particles.forEach((p) => {
        if (p.isPetal) {
          const pyPos = ((p.y + elapsed * p.speedY * 0.35) % 1 + 1) % 1;
          const pxPos = ((p.x + elapsed * p.speedX * 0.35 + Math.sin(elapsed + p.phase) * 0.02) % 1 + 1) % 1;
          ctx.fillStyle = '#FB7185';
          ctx.globalAlpha = 0.78 * foliageBuild;
          ctx.fillRect(pxPos * w, pyPos * h, p.size + 1, p.size - 1);
        } else if (!daylight) {
          const pyPos = ((p.y - elapsed * p.speedY * 0.45) % 1 + 1) % 1;
          const pxPos = (p.x + Math.sin(elapsed * 0.9 + p.phase) * 0.02 + 1) % 1;
          ctx.fillStyle = '#FDE68A';
          ctx.globalAlpha = (0.5 + 0.4 * Math.sin(elapsed * 3 + p.phase)) * foliageBuild;
          ctx.fillRect(pxPos * w, pyPos * h, p.size, p.size);
        }
      });
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="relative h-full w-full select-none overflow-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current = {
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: (e.clientY - rect.top) / Math.max(1, rect.height),
        };
      }}
    >
      {/* Pure 2D Smooth-Animating Courtyard Canvas — Zero Corner HUD Clutter */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Tier 1: Display Hero Title Block */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center pt-6 sm:pt-9 text-center px-4">
        <h1
          className="font-serif text-4xl sm:text-5xl font-black tracking-[0.08em] uppercase"
          style={{
            textShadow: isDaylight
              ? '0 2px 0 #29170B, 0 4px 16px rgba(41,23,11,0.35)'
              : '0 3px 0 #16112B, 0 6px 24px rgba(0,0,0,0.85)',
          }}
        >
          {language === 'vi' ? (
            <>
              <span className="text-[#FFFBEB]">CAO MINH </span>
              <span className="text-[#F59E0B]">HOÀNG</span>
            </>
          ) : (
            <>
              <span className="text-[#FFFBEB]">HOANG </span>
              <span className="text-[#FDE68A]">CAO MINH</span>
            </>
          )}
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
      </div>

      {/* Bottom-Center Foxfire '95 Game-Maker Command Menu Box */}
      <div className="absolute inset-x-0 bottom-8 sm:bottom-10 z-20 flex justify-center px-4">
        <div
          className={`w-full max-w-[540px] rounded-xl border-2 p-3 backdrop-blur-md transition-colors duration-300 ${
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

          {/* Secondary 4-Button Sub-Row (Career | AI Workflows | Settings | Ask AI) */}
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

          {/* Tier 3: Monospace Keycap Strip */}
          <div
            className={`mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-md px-2 py-1.5 font-mono text-[10px] font-bold ${
              isDaylight
                ? 'bg-[#24160E] text-[#FDE68A]'
                : 'border-t border-[#1E293B] pt-2 text-[#94A3B8]'
            }`}
          >
            <span>{language === 'en' ? '[W/S] Move' : '[W/S] Di chuyển'}</span>
            <span>•</span>
            <span>{language === 'en' ? '[A/D] Switch' : '[A/D] Chuyển mục'}</span>
            <span>•</span>
            <span>{language === 'en' ? '[ENTER] Select' : '[ENTER] Chọn'}</span>
            <span>•</span>
            <span>{language === 'en' ? 'Mouse Click' : 'Nhấp chuột'}</span>
          </div>
        </div>
      </div>

      {/* Settings & Audio Modal (Holds Language/Theme, Music, Voice, Mute & XP) */}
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
              {/* Language & Theme Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider">
                    {language === 'en' ? 'Language & Theme' : 'Ngôn ngữ & Giao diện'}
                  </div>
                  <div className="text-[11px] opacity-75">
                    {language === 'en' ? 'EN = Bright Daylight · VI = Sunset Dark' : 'EN = Ban ngày · VI = Hoàng hôn Tối'}
                  </div>
                </div>
                <div className="flex rounded-lg border border-current/25 p-0.5 font-mono text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      onSetLanguage('en');
                      sound.playBip(720, 0.04);
                    }}
                    className={`rounded-md px-3 py-1 transition ${
                      language === 'en' ? 'bg-[#C2410C] text-white' : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSetLanguage('vi');
                      sound.playBip(720, 0.04);
                    }}
                    className={`rounded-md px-3 py-1 transition ${
                      language === 'vi' ? 'bg-[#F59E0B] text-[#090D16]' : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    VI
                  </button>
                </div>
              </div>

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
