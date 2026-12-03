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
    accent: '#F59E0B',
    icon: <Video className="h-4 w-4" />,
  },
  {
    id: 'projects',
    titleEn: 'AI PROJECTS & LAB',
    titleVi: 'PHÒNG THÍ NGHIỆM AI',
    badgeEn: 'LIVE TOOLS · 03',
    badgeVi: 'CÔNG CỤ AI · 03',
    accent: '#22D3EE',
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
    accent: '#38BDF8',
    icon: <Workflow className="h-3.5 w-3.5" />,
  },
  {
    id: 'lounge',
    labelEn: 'Lo-Fi Lounge',
    labelVi: 'Lo-Fi',
    accent: '#A855F7',
    icon: <Headphones className="h-3.5 w-3.5" />,
  },
  {
    id: 'ask-ai',
    labelEn: 'Ask AI',
    labelVi: 'Hỏi AI',
    accent: '#F59E0B',
    icon: <Sparkles className="h-3.5 w-3.5" />,
  },
];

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

  // Focus state: 'primary' (rows 0..2) or 'secondary' (cols 0..3)
  const [focusRow, setFocusRow] = useState<'primary' | 'secondary'>('primary');
  const [primaryIdx, setPrimaryIdx] = useState<number>(0);
  const [secondaryIdx, setSecondaryIdx] = useState<number>(0);

  // Sync activeZone highlight with canvas spotlight
  const currentHighlightedZone: GameZoneId =
    focusRow === 'primary'
      ? PRIMARY_ITEMS[primaryIdx].id
      : SECONDARY_ITEMS[secondaryIdx].id === 'ask-ai'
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
        } else {
          onSelectZone(item.id, true);
        }
      }
    },
    [onOpenAIDrawer, onSelectZone],
  );

  // Keyboard navigation (WASD + Arrows + Enter/Space) matching Foxfire '95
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

  // Animated Foxfire '95-inspired Vietnamese + Gaming + Video + AI Courtyard Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const startTime = performance.now();

    const particles = Array.from({ length: 48 }, (_, i) => ({
      x: (i * 97) % 1000 / 1000,
      y: (i * 53) % 1000 / 1000,
      speedY: 0.012 + (i % 5) * 0.004,
      drift: (i % 7) * 0.8,
      size: i % 3 === 0 ? 3 : 2,
      color: i % 4 === 0 ? '#E0483E' : i % 4 === 1 ? '#F59E0B' : i % 4 === 2 ? '#22D3EE' : '#FDE68A',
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

    const drawPixelRect = (x: number, y: number, w: number, h: number, fill: string) => {
      ctx.fillStyle = fill;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    // Vietnamese Hoi An Paper Lantern
    const drawHoiAnLantern = (cx: number, cy: number, scale: number, color: string, glow: string, t: number, phase: number) => {
      const sway = Math.sin(t * 1.4 + phase) * 3 * scale;
      const lx = cx + sway;
      const ly = cy + Math.cos(t * 1.1 + phase) * 2 * scale;

      const rad = ctx.createRadialGradient(lx, ly, 2, lx, ly, 36 * scale);
      rad.addColorStop(0, glow);
      rad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rad;
      ctx.beginPath();
      ctx.arc(lx, ly, 36 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Hanging cord & cap
      drawPixelRect(lx - 1 * scale, ly - 16 * scale, 2 * scale, 5 * scale, '#1E293B');
      drawPixelRect(lx - 5 * scale, ly - 11 * scale, 10 * scale, 3 * scale, '#D97706');
      // Body
      drawPixelRect(lx - 8 * scale, ly - 8 * scale, 16 * scale, 16 * scale, color);
      drawPixelRect(lx - 10 * scale, ly - 5 * scale, 20 * scale, 10 * scale, color);
      // Warm inner core
      drawPixelRect(lx - 4 * scale, ly - 4 * scale, 8 * scale, 8 * scale, '#FEF3C7');
      // Bottom cap & tassel
      drawPixelRect(lx - 5 * scale, ly + 8 * scale, 10 * scale, 3 * scale, '#D97706');
      drawPixelRect(lx - 1.5 * scale, ly + 11 * scale, 3 * scale, 7 * scale, '#EF4444');
    };

    // Vietnamese Stylized Pavilion (Khue Van Cac / Curved Eave Shrine Gate)
    const drawVietnamesePavilion = (cx: number, horizonY: number, scale: number) => {
      const w = 160 * scale;
      const baseY = horizonY;

      // Stone base platform
      drawPixelRect(cx - w * 0.62, baseY - 12 * scale, w * 1.24, 12 * scale, '#334155');
      drawPixelRect(cx - w * 0.56, baseY - 18 * scale, w * 1.12, 6 * scale, '#475569');

      // Four vermilion pillars
      const pillarXs = [-0.42, -0.18, 0.14, 0.38];
      pillarXs.forEach((px) => {
        drawPixelRect(cx + w * px, baseY - 64 * scale, 7 * scale, 46 * scale, '#B91C1C');
        drawPixelRect(cx + w * px + 2 * scale, baseY - 64 * scale, 2 * scale, 46 * scale, '#EF4444');
      });

      // Warm glowing interior window (Khue Van Cac circular motif)
      drawPixelRect(cx - 26 * scale, baseY - 62 * scale, 52 * scale, 40 * scale, '#1E1B2E');
      const winGlow = ctx.createRadialGradient(cx, baseY - 42 * scale, 2, cx, baseY - 42 * scale, 26 * scale);
      winGlow.addColorStop(0, 'rgba(251, 191, 36, 0.95)');
      winGlow.addColorStop(0.6, 'rgba(245, 158, 11, 0.35)');
      winGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = winGlow;
      ctx.beginPath();
      ctx.arc(cx, baseY - 42 * scale, 26 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Lower curved Vietnamese roof tier
      drawPixelRect(cx - w * 0.58, baseY - 68 * scale, w * 1.16, 8 * scale, '#7F1D1D');
      drawPixelRect(cx - w * 0.65, baseY - 72 * scale, 16 * scale, 5 * scale, '#D97706');
      drawPixelRect(cx + w * 0.55, baseY - 72 * scale, 16 * scale, 5 * scale, '#D97706');

      // Upper tier & finial
      drawPixelRect(cx - w * 0.36, baseY - 88 * scale, w * 0.72, 16 * scale, '#1F2937');
      drawPixelRect(cx - w * 0.44, baseY - 94 * scale, w * 0.88, 7 * scale, '#991B1B');
      drawPixelRect(cx - w * 0.5, baseY - 98 * scale, 14 * scale, 5 * scale, '#F59E0B');
      drawPixelRect(cx + w * 0.41, baseY - 98 * scale, 14 * scale, 5 * scale, '#F59E0B');
      drawPixelRect(cx - 3 * scale, baseY - 108 * scale, 6 * scale, 12 * scale, '#F59E0B');
    };

    const render = (now: number) => {
      const t = (now - startTime) / 1000;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) {
        animId = requestAnimationFrame(render);
        return;
      }

      const px = (mouseRef.current.x - 0.5) * 18;
      const py = (mouseRef.current.y - 0.5) * 10;
      const horizonY = h * 0.52;
      const scale = Math.max(0.72, Math.min(1.25, w / 1280));

      // 1. Twilight Sky Gradient (Foxfire '95 warmth meets cyber-indigo)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, '#090D16');
      skyGrad.addColorStop(0.55, '#172036');
      skyGrad.addColorStop(1, '#2D3A4B');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, horizonY);

      // 2. Dithered / Pixel-Glow Sun (top-right, echoing Foxfire '95)
      const sunX = w * 0.72 - px * 0.35;
      const sunY = h * 0.2 - py * 0.35;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 12 * scale, sunX, sunY, 110 * scale);
      sunGlow.addColorStop(0, 'rgba(254, 243, 199, 0.95)');
      sunGlow.addColorStop(0.35, 'rgba(245, 158, 11, 0.38)');
      sunGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 110 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 26 * scale, 0, Math.PI * 2);
      ctx.fill();

      // 3. Distant Limestone/Mountain Silhouettes (Ha Long / Ninh Binh vibes)
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      for (let x = 0; x <= w + 40; x += 40) {
        const ridge = Math.sin(x * 0.0055 + 0.8) * 32 + Math.cos(x * 0.013) * 16;
        ctx.lineTo(x, horizonY - 36 * scale - ridge * scale);
      }
      ctx.lineTo(w, horizonY);
      ctx.closePath();
      ctx.fill();

      // 4. Reflective Jade-Teal Water Courtyard Floor (Foxfire '95 signature)
      const waterGrad = ctx.createLinearGradient(0, horizonY, 0, h);
      waterGrad.addColorStop(0, '#1C3B3E');
      waterGrad.addColorStop(0.45, '#132B34');
      waterGrad.addColorStop(1, '#090D16');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, horizonY, w, h - horizonY);

      // Subtle animated water ripples
      for (let y = horizonY + 8; y < h; y += 14) {
        const waveW = 36 + ((y * 7) % 45);
        const waveX = ((w * 0.5 + Math.sin(t * 0.9 + y * 0.12) * 30 + y * 13) % (w - waveW));
        ctx.fillStyle = 'rgba(148, 226, 213, 0.08)';
        ctx.fillRect(waveX, y, waveW, 2);
      }

      // 5. Perspective Stone Courtyard Walkway down the center
      ctx.fillStyle = '#2A3342';
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - 64 * scale - px * 0.5, horizonY);
      ctx.lineTo(w * 0.5 + 64 * scale - px * 0.5, horizonY);
      ctx.lineTo(w * 0.5 + 220 * scale - px * 0.8, h);
      ctx.lineTo(w * 0.5 - 220 * scale - px * 0.8, h);
      ctx.closePath();
      ctx.fill();

      // Stone tile grid lines
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
      ctx.lineWidth = 2;
      for (let i = 1; i <= 7; i++) {
        const frac = i / 7;
        const y = horizonY + (h - horizonY) * (frac * frac);
        const halfW = (64 + (220 - 64) * (frac * frac)) * scale;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - halfW - px * (0.5 + frac * 0.3), y);
        ctx.lineTo(w * 0.5 + halfW - px * (0.5 + frac * 0.3), y);
        ctx.stroke();
      }

      // 6. Central Vietnamese Pavilion Gate
      drawVietnamesePavilion(w * 0.5 - px * 0.45, horizonY + 4 * scale, scale);

      // 7. Flanking Creative Tech & Skill Props (Video, Gaming, AI, Career/Skills)
      const propY = horizonY + 14 * scale;

      // Helper: spotlight glow when zone is highlighted
      const drawSpotlight = (x: number, y: number, color: string, active: boolean) => {
        if (!active) return;
        const g = ctx.createRadialGradient(x, y - 20 * scale, 4, x, y - 20 * scale, 80 * scale);
        g.addColorStop(0, `${color}55`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y - 20 * scale, 80 * scale, 0, Math.PI * 2);
        ctx.fill();
      };

      // Prop 1 (Left-Outer): Video Editing CRT & Timeline Suite ('vault')
      const vX = w * 0.18 - px * 0.7;
      drawSpotlight(vX, propY, '#F43F5E', currentHighlightedZone === 'vault');
      drawPixelRect(vX - 28 * scale, propY - 46 * scale, 56 * scale, 40 * scale, '#0F172A');
      drawPixelRect(vX - 24 * scale, propY - 42 * scale, 48 * scale, 30 * scale, '#1E293B');
      // Animated timeline EQ bars inside CRT
      for (let b = 0; b < 6; b++) {
        const bh = (8 + Math.abs(Math.sin(t * 4 + b * 0.9)) * 16) * scale;
        drawPixelRect(vX - 19 * scale + b * 7 * scale, propY - 14 * scale - bh, 4 * scale, bh, b % 2 === 0 ? '#F43F5E' : '#F59E0B');
      }
      drawPixelRect(vX - 10 * scale, propY - 6 * scale, 20 * scale, 6 * scale, '#475569');

      // Prop 2 (Left-Inner): Pixel Arcade Cabinet ('arcade')
      const gX = w * 0.33 - px * 0.6;
      drawSpotlight(gX, propY, '#E0483E', currentHighlightedZone === 'arcade');
      drawPixelRect(gX - 20 * scale, propY - 58 * scale, 40 * scale, 58 * scale, '#7F1D1D');
      drawPixelRect(gX - 16 * scale, propY - 54 * scale, 32 * scale, 8 * scale, '#F59E0B'); // Marquee
      drawPixelRect(gX - 15 * scale, propY - 42 * scale, 30 * scale, 22 * scale, '#090D16'); // Screen
      // Animated pixel flame on arcade screen
      const flameH = (10 + Math.sin(t * 6) * 3) * scale;
      drawPixelRect(gX - 5 * scale, propY - 22 * scale - flameH, 10 * scale, flameH, '#F59E0B');
      drawPixelRect(gX - 2 * scale, propY - 22 * scale - flameH * 0.6, 4 * scale, flameH * 0.6, '#FEF3C7');
      drawPixelRect(gX - 22 * scale, propY - 20 * scale, 44 * scale, 6 * scale, '#1E293B'); // Controls

      // Prop 3 (Right-Inner): Holographic AI Neural Core ('projects' / 'shipyard')
      const aX = w * 0.67 - px * 0.6;
      const aiActive = currentHighlightedZone === 'projects' || currentHighlightedZone === 'shipyard';
      drawSpotlight(aX, propY, '#22D3EE', aiActive);
      drawPixelRect(aX - 16 * scale, propY - 12 * scale, 32 * scale, 12 * scale, '#1E293B');
      const floatY = Math.sin(t * 2.2) * 5 * scale;
      drawPixelRect(aX - 11 * scale, propY - 44 * scale + floatY, 22 * scale, 22 * scale, '#0891B2');
      drawPixelRect(aX - 6 * scale, propY - 39 * scale + floatY, 12 * scale, 12 * scale, '#67E8F9');
      // Orbiting AI skill nodes
      for (let n = 0; n < 3; n++) {
        const ang = t * 1.8 + (n * Math.PI * 2) / 3;
        const nx = aX + Math.cos(ang) * 24 * scale;
        const ny = propY - 33 * scale + floatY + Math.sin(ang) * 9 * scale;
        drawPixelRect(nx - 2.5 * scale, ny - 2.5 * scale, 5 * scale, 5 * scale, n === 0 ? '#A855F7' : '#22D3EE');
      }

      // Prop 4 (Right-Outer): Career Trophy & Expandable Skill Pedestal ('academy' / 'lounge')
      const cX = w * 0.82 - px * 0.7;
      const cActive = currentHighlightedZone === 'academy' || currentHighlightedZone === 'lounge';
      drawSpotlight(cX, propY, '#10B981', cActive);
      drawPixelRect(cX - 20 * scale, propY - 16 * scale, 40 * scale, 16 * scale, '#1E293B');
      // Golden scroll/trophy
      drawPixelRect(cX - 8 * scale, propY - 38 * scale, 16 * scale, 18 * scale, '#F59E0B');
      drawPixelRect(cX - 5 * scale, propY - 35 * scale, 10 * scale, 12 * scale, '#FEF3C7');
      // Dynamic Skill Slot Crystals (light up as XP/skills unlock)
      const unlockedTier = ecosystemXp >= 200 ? 3 : ecosystemXp >= 50 ? 2 : 1;
      for (let s = 0; s < 3; s++) {
        const sx = cX - 14 * scale + s * 14 * scale;
        const lit = s < unlockedTier;
        drawPixelRect(sx - 3 * scale, propY - 50 * scale, 6 * scale, 8 * scale, lit ? '#10B981' : '#334155');
      }

      // 8. Floating Vietnamese Hoi An Paper Lanterns (Foreground + Water)
      drawHoiAnLantern(w * 0.11 - px * 0.9, h * 0.25, scale * 1.15, '#E0483E', 'rgba(224, 72, 62, 0.35)', t, 0.2);
      drawHoiAnLantern(w * 0.89 - px * 0.9, h * 0.27, scale * 1.15, '#F59E0B', 'rgba(245, 158, 11, 0.35)', t, 1.9);
      drawHoiAnLantern(w * 0.13 - px, h * 0.74, scale * 0.95, '#F59E0B', 'rgba(245, 158, 11, 0.28)', t, 3.1);
      drawHoiAnLantern(w * 0.87 - px, h * 0.74, scale * 0.95, '#22D3EE', 'rgba(34, 211, 238, 0.28)', t, 4.4);

      // 9. Stylized Vietnamese Lotus Pads on Water
      const lotusSpots = [
        [w * 0.24, h * 0.67],
        [w * 0.76, h * 0.68],
      ];
      lotusSpots.forEach(([lx, ly], idx) => {
        const bob = Math.sin(t * 1.3 + idx) * 2;
        drawPixelRect(lx - 14 * scale, ly + bob, 28 * scale, 6 * scale, '#065F46');
        drawPixelRect(lx - 6 * scale, ly - 5 * scale + bob, 12 * scale, 6 * scale, '#F472B6');
        drawPixelRect(lx - 3 * scale, ly - 8 * scale + bob, 6 * scale, 4 * scale, '#FBCFE8');
      });

      // 10. Rising Ember & Firefly Particles
      particles.forEach((p) => {
        const pyPos = ((p.y - t * p.speedY) % 1 + 1) % 1;
        const pxPos = (p.x + Math.sin(t * 0.8 + p.drift) * 0.015 + 1) % 1;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.55 + 0.35 * Math.sin(t * 2.5 + p.drift);
        ctx.fillRect(pxPos * w, pyPos * h, p.size, p.size);
      });
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [currentHighlightedZone, ecosystemXp]);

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
      {/* Animated 2.5D Vietnamese + Tech Courtyard Backdrop */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle Vignette for Crisp UI Contrast */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(4,7,14,0.65)_100%)]" />

      {/* Top-Center Hero Title Block (Foxfire '95 Main Menu Framing) */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center pt-5 sm:pt-8 text-center px-4">
        <h1
          className="font-serif text-3xl sm:text-5xl font-black tracking-[0.08em] text-[#FEF3C7] uppercase"
          style={{
            textShadow: '0 3px 0 #090D16, 0 6px 24px rgba(0,0,0,0.85)',
          }}
        >
          <span className="text-[#F8FAFC]">HOANG </span>
          <span className="text-[#F59E0B]">CAO MINH</span>
        </h1>
        <p
          className="mt-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#E2E8F0]"
          style={{ textShadow: '0 2px 6px rgba(0,0,0,0.9)' }}
        >
          {language === 'en'
            ? 'AI Game Director · Multimedia Strategist · Creative Technologist'
            : 'Đạo diễn Game AI · Chiến lược gia Đa phương tiện · Kỹ sư Sáng tạo'}
        </p>
        <p
          className="mt-1 font-mono text-[11px] font-medium text-[#CBD5E1]/90"
          style={{ textShadow: '0 1px 4px rgba(0,0,0,0.9)' }}
        >
          @2026 Developed by MrLuke1618.
        </p>
      </div>

      {/* Bottom-Center Foxfire '95 Dynamic Command Menu Box */}
      <div className="absolute inset-x-0 bottom-16 sm:bottom-10 z-20 flex justify-center px-4">
        <div className="w-full max-w-[540px] rounded-xl border-2 border-[#D97706]/70 bg-[#0B101B]/92 p-3 shadow-[0_18px_48px_rgba(0,0,0,0.85),4px_4px_0_rgba(2,6,23,0.95)] backdrop-blur-md">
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
                          borderColor: '#FEF3C7',
                          color: '#FFFFFF',
                          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.25)',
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
                    <span className="font-mono text-xs sm:text-sm font-extrabold tracking-wider">
                      {language === 'en' ? item.titleEn : item.titleVi}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[10px] font-bold tracking-wider ${
                      isSelected ? 'text-[#FEF3C7]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {language === 'en' ? item.badgeEn : item.badgeVi}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Secondary 4-Button Sub-Row (Codex | Guide | Settings | Audio equivalent) */}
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
                          backgroundColor: `${item.accent}28`,
                          color: '#FFFFFF',
                          boxShadow: `inset 0 -2px 0 ${item.accent}`,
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
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-[#1E293B] pt-2 font-mono text-[10px] text-[#94A3B8]">
            <span className="font-bold text-[#F59E0B]">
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
