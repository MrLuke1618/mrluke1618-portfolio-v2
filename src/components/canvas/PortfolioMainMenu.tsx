import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Gamepad2,
  Video,
  Cpu,
  GraduationCap,
  Workflow,
  Headphones,
  Sparkles,
} from 'lucide-react';
import { GameZoneId } from '../../types/game';
import { sound } from '../../constants/soundEffects';

interface PortfolioMainMenuProps {
  activeZone: GameZoneId;
  onSelectZone: (zone: GameZoneId, shouldEnter?: boolean) => void;
  onOpenAIDrawer: () => void;
  ecosystemXp: number;
  language: 'en' | 'vi';
  isModalOpen: boolean;
}

interface PrimaryMenuItem {
  id: GameZoneId;
  titleEn: string;
  titleVi: string;
  badgeEn: string;
  badgeVi: string;
  accent: string;
  icon: React.ReactNode;
}

interface SecondaryMenuItem {
  id: GameZoneId | 'ask-ai';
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
    accent: '#E0483E',
    icon: <Gamepad2 className="h-4 w-4" />,
  },
  {
    id: 'vault',
    titleEn: 'YOUTUBE CINEMA & VIDEO VAULT',
    titleVi: 'RẠP YOUTUBE & KHO VIDEO',
    badgeEn: '72K + HYPERFRAMES · 02',
    badgeVi: '72K + HYPERFRAMES · 02',
    accent: '#D97706',
    icon: <Video className="h-4 w-4" />,
  },
  {
    id: 'projects',
    titleEn: 'AI PROJECTS & LAB',
    titleVi: 'PHÒNG THÍ NGHIỆM AI',
    badgeEn: 'LIVE TOOLS · 03',
    badgeVi: 'CÔNG CỤ AI · 03',
    accent: '#0891B2',
    icon: <Cpu className="h-4 w-4" />,
  },
];

const SECONDARY_ITEMS: SecondaryMenuItem[] = [
  {
    id: 'academy',
    labelEn: 'Career & Certs',
    labelVi: 'Sự nghiệp',
    accent: '#10B981',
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
    id: 'lounge',
    labelEn: 'Lo-Fi Lounge',
    labelVi: 'Lo-Fi',
    accent: '#8B5CF6',
    icon: <Headphones className="h-3.5 w-3.5" />,
  },
  {
    id: 'ask-ai',
    labelEn: 'Ask AI',
    labelVi: 'Hỏi AI',
    accent: '#D97706',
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
  isModalOpen,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const smoothMouseRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });

  const [focusRow, setFocusRow] = useState<'primary' | 'secondary'>('primary');
  const [primaryIdx, setPrimaryIdx] = useState<number>(0);
  const [secondaryIdx, setSecondaryIdx] = useState<number>(0);

  const isDaylight = language === 'en';

  const currentHighlightedZone: GameZoneId =
    focusRow === 'primary'
      ? PRIMARY_ITEMS[primaryIdx].id
      : SECONDARY_ITEMS[secondaryIdx].id === 'ask-ai'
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
        } else {
          onSelectZone(item.id, true);
        }
      }
    },
    [onOpenAIDrawer, onSelectZone],
  );

  // Full Keyboard Navigation (WASD / Arrows / Enter)
  useEffect(() => {
    if (isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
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
            if (secItem.id !== 'ask-ai') onSelectZone(secItem.id, false);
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
        if (secItem.id !== 'ask-ai') onSelectZone(secItem.id, false);
      } else if (key === 'd' || e.key === 'ArrowRight') {
        e.preventDefault();
        sound.playBip(680, 0.03);
        setFocusRow('secondary');
        const next = (secondaryIdx + 1) % SECONDARY_ITEMS.length;
        setSecondaryIdx(next);
        const secItem = SECONDARY_ITEMS[next];
        if (secItem.id !== 'ask-ai') onSelectZone(secItem.id, false);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerSelection(focusRow, primaryIdx, secondaryIdx);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusRow, primaryIdx, secondaryIdx, isModalOpen, onSelectZone, triggerSelection]);

  // Smooth 2D Layered Scene Build-Up & Reactive Props Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const startTime = performance.now();

    // Smooth per-prop focus interpolation (0 -> 1)
    const propFocus = {
      vault: 0,
      arcade: 1,
      ai: 0,
      career: 0,
    };

    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 137) % 1000) / 1000,
      y: ((i * 73) % 1000) / 1000,
      speedX: 0.014 + (i % 4) * 0.005,
      speedY: 0.022 + (i % 5) * 0.006,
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

      drawRect(lx - 1 * scale, ly - 16 * scale, 2 * scale, 5 * scale, '#1E293B');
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
      const dropY = (1 - build) * 24 * scale;
      const baseY = horizonY + dropY;
      const w = 166 * scale;

      // Stone platform
      drawRect(cx - w * 0.62, baseY - 12 * scale, w * 1.24, 12 * scale, daylight ? '#64748B' : '#334155');
      drawRect(cx - w * 0.56, baseY - 18 * scale, w * 1.12, 6 * scale, daylight ? '#94A3B8' : '#475569');

      // Four vermilion pillars
      [-0.42, -0.18, 0.14, 0.38].forEach((px) => {
        drawRect(cx + w * px, baseY - 64 * scale, 7 * scale, 46 * scale, '#B91C1C');
        drawRect(cx + w * px + 2 * scale, baseY - 64 * scale, 2 * scale, 46 * scale, '#EF4444');
      });

      // Warm glowing interior Khue Van Cac circular motif
      drawRect(cx - 26 * scale, baseY - 62 * scale, 52 * scale, 40 * scale, daylight ? '#3F1D2B' : '#1E1B2E');
      const winGlow = ctx.createRadialGradient(cx, baseY - 42 * scale, 2, cx, baseY - 42 * scale, 26 * scale);
      winGlow.addColorStop(0, 'rgba(253, 230, 138, 0.95)');
      winGlow.addColorStop(0.65, 'rgba(245, 158, 11, 0.35)');
      winGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = winGlow;
      ctx.beginPath();
      ctx.arc(cx, baseY - 42 * scale, 26 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Lower curved Vietnamese roof tier
      drawRect(cx - w * 0.58, baseY - 68 * scale, w * 1.16, 8 * scale, '#7F1D1D');
      drawRect(cx - w * 0.65, baseY - 72 * scale, 16 * scale, 5 * scale, '#D97706');
      drawRect(cx + w * 0.55, baseY - 72 * scale, 16 * scale, 5 * scale, '#D97706');

      // Upper tier & finial
      drawRect(cx - w * 0.36, baseY - 88 * scale, w * 0.72, 16 * scale, daylight ? '#334155' : '#1F2937');
      drawRect(cx - w * 0.44, baseY - 94 * scale, w * 0.88, 7 * scale, '#991B1B');
      drawRect(cx - w * 0.5, baseY - 98 * scale, 14 * scale, 5 * scale, '#F59E0B');
      drawRect(cx + w * 0.41, baseY - 98 * scale, 14 * scale, 5 * scale, '#F59E0B');
      drawRect(cx - 3 * scale, baseY - 108 * scale, 6 * scale, 12 * scale, '#F59E0B');
      ctx.restore();
    };

    const drawFlamboyantCorner = (isLeft: boolean, w: number, scale: number, t: number, build: number) => {
      if (build <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = build;
      const sway = Math.sin(t * 1.1 + (isLeft ? 0 : 1.5)) * 4;
      const slideIn = (1 - build) * 40 * scale * (isLeft ? -1 : 1);
      const baseX = (isLeft ? 0 : w) + slideIn;
      const dir = isLeft ? 1 : -1;

      drawRect(baseX + dir * (isLeft ? 0 : 140 * scale), 28 * scale, 140 * scale, 12 * scale, '#2B161B');
      const clusters = [
        { ox: 36, oy: 24, r: 34, c: '#DC2626' },
        { ox: 88, oy: 42, r: 28, c: '#EA580C' },
        { ox: 132, oy: 18, r: 24, c: '#F59E0B' },
        { ox: 56, oy: 64, r: 22, c: '#B91C1C' },
      ];
      clusters.forEach((cl) => {
        ctx.fillStyle = cl.c;
        ctx.beginPath();
        ctx.arc(baseX + dir * cl.ox * scale + sway, cl.oy * scale, cl.r * scale, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    };

    const render = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const daylight = isDaylightRef.current;

      // Smooth mouse interpolation
      smoothMouseRef.current.x += (mouseRef.current.x - smoothMouseRef.current.x) * 0.06;
      smoothMouseRef.current.y += (mouseRef.current.y - smoothMouseRef.current.y) * 0.06;

      // Smooth per-prop focus interpolation
      const hz = highlightedZoneRef.current;
      propFocus.vault += ((hz === 'vault' ? 1 : 0) - propFocus.vault) * 0.09;
      propFocus.arcade += ((hz === 'arcade' ? 1 : 0) - propFocus.arcade) * 0.09;
      propFocus.ai += (((hz === 'projects' || hz === 'shipyard') ? 1 : 0) - propFocus.ai) * 0.09;
      propFocus.career += (((hz === 'academy' || hz === 'lounge') ? 1 : 0) - propFocus.career) * 0.09;

      // Progressive scene build-up curves (0..1.4s)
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

      const px = (smoothMouseRef.current.x - 0.5) * 22;
      const py = (smoothMouseRef.current.y - 0.5) * 10;
      const horizonY = h * 0.53;
      const scale = Math.max(0.72, Math.min(1.25, w / 1280));

      // 1. Sky Gradient (EN = Bright Cool Summer Daylight, VI = Cool Summer Sunset Dark Mode)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      if (daylight) {
        skyGrad.addColorStop(0, '#0284C7');
        skyGrad.addColorStop(0.5, '#7DD3FC');
        skyGrad.addColorStop(0.85, '#BAE6FD');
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

      // 3. Distant Limestone Karst Mountains (Ha Long / Ninh Binh)
      ctx.save();
      ctx.globalAlpha = karstBuild;
      ctx.fillStyle = daylight ? '#475569' : '#261C33';
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      const karstOffset = (1 - karstBuild) * 24 * scale;
      for (let x = 0; x <= w + 40; x += 40) {
        const ridge = Math.sin(x * 0.0055 + 0.8) * 34 + Math.cos(x * 0.013) * 16;
        ctx.lineTo(x, horizonY - 34 * scale - ridge * scale + karstOffset);
      }
      ctx.lineTo(w, horizonY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 4. Reflective Summer Water Courtyard Floor
      const waterGrad = ctx.createLinearGradient(0, horizonY, 0, h);
      if (daylight) {
        waterGrad.addColorStop(0, '#0D9488');
        waterGrad.addColorStop(0.45, '#0F766E');
        waterGrad.addColorStop(1, '#115E59');
      } else {
        waterGrad.addColorStop(0, '#133B46');
        waterGrad.addColorStop(0.45, '#0D2936');
        waterGrad.addColorStop(1, '#091420');
      }
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, horizonY, w, h - horizonY);

      // Animated water shimmer ripples
      for (let y = horizonY + 8; y < h; y += 13) {
        const waveW = 36 + ((y * 7) % 45);
        const waveX = (w * 0.5 + Math.sin(elapsed * 0.9 + y * 0.12) * 32 + y * 13) % (w - waveW);
        ctx.fillStyle = daylight ? 'rgba(255, 255, 255, 0.22)' : 'rgba(253, 230, 138, 0.12)';
        ctx.fillRect(waveX, y, waveW, 2);
      }

      // 5. Perspective Stone Courtyard Walkway
      ctx.fillStyle = daylight ? '#64748B' : '#2A3342';
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - 64 * scale - px * 0.45, horizonY);
      ctx.lineTo(w * 0.5 + 64 * scale - px * 0.45, horizonY);
      ctx.lineTo(w * 0.5 + 220 * scale - px * 0.75, h);
      ctx.lineTo(w * 0.5 - 220 * scale - px * 0.75, h);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = daylight ? 'rgba(255, 255, 255, 0.25)' : 'rgba(15, 23, 42, 0.55)';
      ctx.lineWidth = 2;
      for (let i = 1; i <= 7; i++) {
        const frac = i / 7;
        const y = horizonY + (h - horizonY) * (frac * frac);
        const halfW = (64 + (220 - 64) * (frac * frac)) * scale;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - halfW - px * (0.45 + frac * 0.3), y);
        ctx.lineTo(w * 0.5 + halfW - px * (0.45 + frac * 0.3), y);
        ctx.stroke();
      }

      // 6. Central Vietnamese Pavilion Gate
      drawVietnamesePavilion(w * 0.5 - px * 0.45, horizonY + 4 * scale, scale, daylight, pavilionBuild);

      // 7. Smooth Reactive 2D Hero Props (Building up & scaling smoothly on focus)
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
        const liftY = baseY - focus * 6 * scale + (1 - propsBuild) * 18 * scale;

        if (focus > 0.04) {
          const g = ctx.createRadialGradient(x, liftY - 22 * s, 4, x, liftY - 22 * s, 72 * s);
          g.addColorStop(0, `${glowColor}${Math.round(focus * 90).toString(16).padStart(2, '0')}`);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, liftY - 22 * s, 72 * s, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.translate(x, liftY);
        drawFn(s);
        ctx.restore();
      };

      const propY = horizonY + 14 * scale;

      // 7A. Video Editing CRT & Waveform ('vault')
      drawReactiveProp(w * 0.18 - px * 0.7, propY, propFocus.vault, '#F43F5E', (s) => {
        drawRect(-28 * s, -46 * s, 56 * s, 40 * s, '#0F172A');
        drawRect(-24 * s, -42 * s, 48 * s, 30 * s, '#1E293B');
        for (let b = 0; b < 6; b++) {
          const bh = (8 + Math.abs(Math.sin(elapsed * 4 + b * 0.9)) * 16) * s;
          drawRect(-19 * s + b * 7 * s, -14 * s - bh, 4 * s, bh, b % 2 === 0 ? '#F43F5E' : '#F59E0B');
        }
        drawRect(-10 * s, -6 * s, 20 * s, 6 * s, '#475569');
      });

      // 7B. Pixel Arcade Cabinet ('arcade')
      drawReactiveProp(w * 0.33 - px * 0.6, propY, propFocus.arcade, '#E0483E', (s) => {
        drawRect(-20 * s, -58 * s, 40 * s, 58 * s, '#7F1D1D');
        drawRect(-16 * s, -54 * s, 32 * s, 8 * s, '#F59E0B');
        drawRect(-15 * s, -42 * s, 30 * s, 22 * s, '#090D16');
        const flameH = (10 + Math.sin(elapsed * 6) * 3) * s;
        drawRect(-5 * s, -22 * s - flameH, 10 * s, flameH, '#F59E0B');
        drawRect(-2 * s, -22 * s - flameH * 0.6, 4 * s, flameH * 0.6, '#FEF3C7');
        drawRect(-22 * s, -20 * s, 44 * s, 6 * s, '#1E293B');
      });

      // 7C. Holographic AI Core ('projects' / 'shipyard')
      drawReactiveProp(w * 0.67 - px * 0.6, propY, propFocus.ai, '#22D3EE', (s) => {
        drawRect(-16 * s, -12 * s, 32 * s, 12 * s, '#1E293B');
        const floatY = Math.sin(elapsed * 2.2) * 5 * s;
        drawRect(-11 * s, -44 * s + floatY, 22 * s, 22 * s, '#0891B2');
        drawRect(-6 * s, -39 * s + floatY, 12 * s, 12 * s, '#67E8F9');
        for (let n = 0; n < 3; n++) {
          const ang = elapsed * 1.8 + (n * Math.PI * 2) / 3;
          const nx = Math.cos(ang) * 24 * s;
          const ny = -33 * s + floatY + Math.sin(ang) * 9 * s;
          drawRect(nx - 2.5 * s, ny - 2.5 * s, 5 * s, 5 * s, n === 0 ? '#A855F7' : '#22D3EE');
        }
      });

      // 7D. Career Trophy & Dynamic Skill Crystals ('academy' / 'lounge')
      drawReactiveProp(w * 0.82 - px * 0.7, propY, propFocus.career, '#10B981', (s) => {
        drawRect(-20 * s, -16 * s, 40 * s, 16 * s, '#1E293B');
        drawRect(-8 * s, -38 * s, 16 * s, 18 * s, '#F59E0B');
        drawRect(-5 * s, -35 * s, 10 * s, 12 * s, '#FEF3C7');
        const unlockedTier = xpRef.current >= 200 ? 3 : xpRef.current >= 50 ? 2 : 1;
        for (let c = 0; c < 3; c++) {
          const sx = -14 * s + c * 14 * s;
          drawRect(sx - 3 * s, -50 * s, 6 * s, 8 * s, c < unlockedTier ? '#10B981' : '#334155');
        }
      });

      // 8. 2D Vietnamese Flamboyant Branches (Hoa Phuong Do) & Hoi An Lanterns
      drawFlamboyantCorner(true, w, scale, elapsed, foliageBuild);
      drawFlamboyantCorner(false, w, scale, elapsed, foliageBuild);

      drawHoiAnLantern(w * 0.11 - px * 0.9, h * 0.25, scale * 1.1, '#E0483E', 'rgba(224,72,62,0.35)', elapsed, 0.2, foliageBuild);
      drawHoiAnLantern(w * 0.89 - px * 0.9, h * 0.27, scale * 1.1, '#F59E0B', 'rgba(245,158,11,0.35)', elapsed, 1.9, foliageBuild);
      drawHoiAnLantern(w * 0.13 - px, h * 0.74, scale * 0.95, '#F59E0B', 'rgba(245,158,11,0.28)', elapsed, 3.1, foliageBuild);
      drawHoiAnLantern(w * 0.87 - px, h * 0.74, scale * 0.95, '#22D3EE', 'rgba(34,211,238,0.28)', elapsed, 4.4, foliageBuild);

      // 9. Stylized Vietnamese Lotus Pads (Hoa Sen) on Water
      ctx.save();
      ctx.globalAlpha = foliageBuild;
      [
        [w * 0.23 - px, h * 0.68],
        [w * 0.77 - px, h * 0.69],
      ].forEach(([lx, ly], idx) => {
        const bob = Math.sin(elapsed * 1.4 + idx) * 2.5;
        drawRect(lx - 18 * scale, ly + bob, 36 * scale, 7 * scale, '#065F46');
        drawRect(lx - 8 * scale, ly - 6 * scale + bob, 16 * scale, 7 * scale, '#F472B6');
        drawRect(lx - 4 * scale, ly - 10 * scale + bob, 8 * scale, 5 * scale, '#FBCFE8');
      });
      ctx.restore();

      // 10. Drifting Summer Petals & Fireflies
      particles.forEach((p) => {
        if (p.isPetal) {
          const pyPos = ((p.y + elapsed * p.speedY * 0.35) % 1 + 1) % 1;
          const pxPos = ((p.x + elapsed * p.speedX * 0.35 + Math.sin(elapsed + p.phase) * 0.02) % 1 + 1) % 1;
          ctx.fillStyle = '#FB7185';
          ctx.globalAlpha = 0.75 * foliageBuild;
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
      {/* Pure 2D Smooth-Animating Courtyard Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Top-Center Hero Title Block */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center pt-5 sm:pt-7 text-center px-4">
        <h1
          className="font-serif text-3xl sm:text-5xl font-black tracking-[0.08em] uppercase"
          style={{
            textShadow: isDaylight
              ? '0 2px 0 rgba(255,255,255,0.85), 0 4px 16px rgba(15,23,42,0.22)'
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
              <span className="text-[#0F172A]">HOANG </span>
              <span className="text-[#B45309]">CAO MINH</span>
            </>
          )}
        </h1>
        <p
          className={`mt-1.5 text-xs sm:text-sm font-semibold tracking-wide ${
            isDaylight ? 'text-[#1E293B]' : 'text-[#FDE68A]'
          }`}
          style={{
            textShadow: isDaylight ? '0 1px 4px rgba(255,255,255,0.8)' : '0 2px 8px rgba(0,0,0,0.9)',
          }}
        >
          {language === 'en'
            ? 'AI Game Director · Multimedia Strategist · Creative Technologist'
            : 'Đạo diễn Game AI · Chiến lược gia Đa phương tiện · Kỹ sư Sáng tạo'}
        </p>
        <p
          className={`mt-1 font-mono text-[11px] font-medium ${
            isDaylight ? 'text-[#334155]' : 'text-[#E2E8F0]/90'
          }`}
        >
          @2026 Developed by MrLuke1618.
        </p>
      </div>

      {/* Bottom-Center Foxfire '95 Dynamic Command Menu Box */}
      <div className="absolute inset-x-0 bottom-16 sm:bottom-10 z-20 flex justify-center px-4">
        <div
          className={`w-full max-w-[540px] rounded-xl border-2 p-3 backdrop-blur-md transition-colors duration-300 ${
            isDaylight
              ? 'border-[#D97706]/80 bg-white/92 shadow-[0_18px_40px_rgba(15,23,42,0.18),4px_4px_0_rgba(217,119,6,0.25)]'
              : 'border-[#F59E0B]/70 bg-[#0B101B]/90 shadow-[0_18px_48px_rgba(0,0,0,0.85),4px_4px_0_rgba(2,6,23,0.95)]'
          }`}
        >
          {/* Primary Menu Rows */}
          <div className="space-y-1.5">
            {PRIMARY_ITEMS.map((item, idx) => {
              const isSelected = focusRow === 'primary' && primaryIdx === idx;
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
                          backgroundColor: item.accent,
                          borderColor: isDaylight ? '#0F172A' : '#FEF3C7',
                          color: '#FFFFFF',
                          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.25)',
                        }
                      : isDaylight
                        ? {
                            backgroundColor: '#F8FAFC',
                            borderColor: '#CBD5E1',
                            color: '#0F172A',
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
                    <span style={{ color: isSelected ? '#FFFFFF' : item.accent }}>
                      {item.icon}
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-extrabold tracking-wider">
                      {language === 'en' ? item.titleEn : item.titleVi}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[10px] font-bold tracking-wider ${
                      isSelected ? 'text-[#FEF3C7]' : isDaylight ? 'text-[#475569]' : 'text-[#94A3B8]'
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
                    if (item.id !== 'ask-ai') onSelectZone(item.id, false);
                  }}
                  onClick={() => triggerSelection('secondary', primaryIdx, idx)}
                  className="flex items-center justify-center gap-1.5 rounded-md border px-2 py-2 text-[11px] font-bold transition-all"
                  style={
                    isSelected
                      ? {
                          borderColor: item.accent,
                          backgroundColor: `${item.accent}24`,
                          color: isDaylight ? '#0F172A' : '#FFFFFF',
                          boxShadow: `inset 0 -2px 0 ${item.accent}`,
                        }
                      : isDaylight
                        ? {
                            borderColor: '#CBD5E1',
                            backgroundColor: '#F1F5F9',
                            color: '#334155',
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

          {/* Bottom Foxfire '95 Keyboard & Skill Status Strip */}
          <div
            className={`mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t pt-2 font-mono text-[10px] ${
              isDaylight ? 'border-[#CBD5E1] text-[#475569]' : 'border-[#1E293B] text-[#94A3B8]'
            }`}
          >
            <span className={`font-bold ${isDaylight ? 'text-[#B45309]' : 'text-[#F59E0B]'}`}>
              {language === 'en' ? 'SKILL XP:' : 'ĐIỂM KỸ NĂNG:'} {ecosystemXp}
            </span>
            <span>•</span>
            <span>{language === 'en' ? '[W/S] Move' : '[W/S] Di chuyển'}</span>
            <span>•</span>
            <span>{language === 'en' ? '[A/D] Switch' : '[A/D] Chuyển mục'}</span>
            <span>•</span>
            <span>{language === 'en' ? '[ENTER] Select' : '[ENTER] Chọn'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
