import React, { useEffect, useRef, useState } from 'react';
import {
  Video,
  Gamepad2,
  GraduationCap,
  Headphones,
  Cpu,
  Orbit,
  Compass,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  AudioLines,
  Sparkles,
} from 'lucide-react';
import { GAME_ZONES } from '../../constants/gameData';
import { GameZoneId } from '../../types/game';
import { sound } from '../../constants/soundEffects';
import { lofiAudioEngine, LoFiMood, MOOD_CONFIGS, MOOD_ORDER } from '../../utils/lofiAudioEngine';

interface SimpleMainMenuProps {
  activeZone: GameZoneId;
  onSelectZone: (zone: GameZoneId, shouldEnter?: boolean) => void;
  onOpenAIDrawer: () => void;
  language: 'en' | 'vi';
  onSetLanguage: (lang: 'en' | 'vi') => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isVoiceEnabled: boolean;
  isVoiceSpeaking: boolean;
  onToggleVoice: () => void;
  isModalOpen: boolean;
}

const getZoneIcon = (iconName: string) => {
  switch (iconName) {
    case 'Video':
      return <Video className="h-4 w-4" />;
    case 'Gamepad2':
      return <Gamepad2 className="h-4 w-4" />;
    case 'GraduationCap':
      return <GraduationCap className="h-4 w-4" />;
    case 'Headphones':
      return <Headphones className="h-4 w-4" />;
    case 'Cpu':
      return <Cpu className="h-4 w-4" />;
    case 'Orbit':
      return <Orbit className="h-4 w-4" />;
    default:
      return <Compass className="h-4 w-4" />;
  }
};

// Lightweight 2.5D Stickfigure Animation Preview Canvas inside the active Carousel Card
const SectionSpritePreview: React.FC<{ zoneId: GameZoneId; glowColor: string }> = ({
  zoneId,
  glowColor,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const start = performance.now();

    const drawStickFigure25D = (
      x: number,
      y: number,
      t: number,
      accent: string,
      pose: 'run' | 'direct' | 'celebrate' | 'vibe' | 'code' | 'research',
    ) => {
      // 2.5D isometric ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
      ctx.beginPath();
      ctx.ellipse(x, y + 2, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      const bounce =
        pose === 'run'
          ? Math.abs(Math.sin(t * 7)) * 5
          : pose === 'vibe'
            ? Math.sin(t * 4) * 2.5
            : Math.sin(t * 3) * 1.5;
      const hipY = y - 22 - bounce;
      const shoulderY = hipY - 22;
      const headY = shoulderY - 11;

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Legs (articulated 2.5D stride)
      const stride = pose === 'run' ? Math.sin(t * 7) * 10 : Math.sin(t * 2) * 2;
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(x - 2, hipY);
      ctx.lineTo(x - 5 + stride, y - 2);
      ctx.moveTo(x + 2, hipY);
      ctx.lineTo(x + 5 - stride, y - 2);
      ctx.stroke();

      // Torso
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(x, shoulderY);
      ctx.lineTo(x, hipY);
      ctx.stroke();

      // Arms per action pose
      ctx.strokeStyle = '#F8FAFC';
      ctx.lineWidth = 3;
      ctx.beginPath();
      if (pose === 'celebrate') {
        const wave = Math.sin(t * 5) * 4;
        ctx.moveTo(x, shoulderY + 3);
        ctx.lineTo(x - 13, shoulderY - 10 + wave);
        ctx.moveTo(x, shoulderY + 3);
        ctx.lineTo(x + 13, shoulderY - 12 - wave);
      } else if (pose === 'direct' || pose === 'research') {
        const point = Math.sin(t * 3.5) * 3;
        ctx.moveTo(x, shoulderY + 3);
        ctx.lineTo(x - 10, shoulderY + 12);
        ctx.moveTo(x, shoulderY + 3);
        ctx.lineTo(x + 16, shoulderY - 4 + point);
      } else if (pose === 'vibe') {
        const nod = Math.sin(t * 4) * 3;
        ctx.moveTo(x, shoulderY + 3);
        ctx.lineTo(x - 11, shoulderY + 9 + nod);
        ctx.moveTo(x, shoulderY + 3);
        ctx.lineTo(x + 12, shoulderY + 6 - nod);
      } else {
        const swing = pose === 'run' ? Math.cos(t * 7) * 9 : Math.sin(t * 4) * 4;
        ctx.moveTo(x, shoulderY + 3);
        ctx.lineTo(x - 10 - swing, shoulderY + 12);
        ctx.moveTo(x, shoulderY + 3);
        ctx.lineTo(x + 10 + swing, shoulderY + 12);
      }
      ctx.stroke();

      // Head + glowing accent visor/headband
      ctx.fillStyle = '#0B101B';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(x, headY, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Accent visor/headband matching section color
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(x - 6, headY - 2);
      ctx.lineTo(x + 7, headY - 2);
      ctx.stroke();
    };

    const drawLoop = (now: number) => {
      const t = (now - start) / 1000;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Deep stage background
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#070B14');
      bg.addColorStop(1, '#111827');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 2.5D Isometric Floor Grid
      ctx.strokeStyle = `${glowColor}2B`;
      ctx.lineWidth = 1;
      const floorY = h - 38;
      for (let i = -4; i <= 6; i++) {
        const sx = i * 36 + ((t * 16) % 36);
        ctx.beginPath();
        ctx.moveTo(sx, floorY);
        ctx.lineTo(sx - 44, h);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, floorY);
      ctx.lineTo(w, floorY);
      ctx.stroke();

      if (zoneId === 'vault') {
        // Stickfigure Director + Animated Cinema Timeline Screen
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(w - 134, 22, 112, 68);
        ctx.fillStyle = '#090D16';
        ctx.fillRect(w - 128, 28, 100, 56);
        for (let b = 0; b < 7; b++) {
          const bh = 10 + Math.abs(Math.sin(t * 4.5 + b * 0.7)) * 32;
          ctx.fillStyle = b % 2 === 0 ? '#F43F5E' : '#F59E0B';
          ctx.fillRect(w - 122 + b * 13, 80 - bh, 8, bh);
        }
        drawStickFigure25D(68, h - 18, t, glowColor, 'direct');
      } else if (zoneId === 'arcade') {
        // Stickfigure Runner + Floating Coins & Pixel Arcade
        const runnerX = 48 + ((t * 46) % (w - 96));
        for (let c = 0; c < 3; c++) {
          const cx = 64 + c * 62;
          const cy = 34 + Math.sin(t * 4 + c) * 5;
          ctx.fillStyle = '#FBBF24';
          ctx.beginPath();
          ctx.arc(cx, cy, 6, 0, Math.PI * 2);
          ctx.fill();
        }
        drawStickFigure25D(runnerX, h - 18, t, glowColor, 'run');
      } else if (zoneId === 'academy') {
        // Stickfigure Graduate + Floating Trophy & Rising Stars
        const cx = w - 74;
        const bob = Math.sin(t * 2.5) * 3;
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(cx - 12, 42 + bob, 24, 18);
        ctx.fillRect(cx - 4, 60 + bob, 8, 12);
        ctx.fillRect(cx - 14, 72 + bob, 28, 6);
        for (let i = 0; i < 5; i++) {
          const sy = ((h - 24 - ((t * 24 + i * 20) % 72)) + 72) % 72 + 12;
          ctx.fillStyle = '#10B981';
          ctx.fillRect(36 + i * 44, sy, 5, 5);
        }
        drawStickFigure25D(76, h - 18, t, glowColor, 'celebrate');
      } else if (zoneId === 'lounge') {
        // Stickfigure Vibing beside Spinning Vinyl + Notes
        const vx = w - 72;
        const vy = 62;
        ctx.fillStyle = '#1E1B4B';
        ctx.beginPath();
        ctx.arc(vx, vy, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#A855F7';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(vx, vy, 15, t * 3, t * 3 + Math.PI);
        ctx.stroke();
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(vx, vy, 5, 0, Math.PI * 2);
        ctx.fill();
        drawStickFigure25D(74, h - 18, t, glowColor, 'vibe');
      } else if (zoneId === 'shipyard') {
        // Stickfigure Engineer + Pipeline Nodes & Data Packet
        const yMid = 48;
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(118, yMid);
        ctx.lineTo(w - 28, yMid);
        ctx.stroke();
        [118, 176, w - 28].forEach((nx) => {
          ctx.fillStyle = '#0F172A';
          ctx.fillRect(nx - 9, yMid - 9, 18, 18);
          ctx.strokeRect(nx - 9, yMid - 9, 18, 18);
        });
        const pktX = 118 + ((t * 58) % (w - 146));
        ctx.fillStyle = '#FDE68A';
        ctx.fillRect(pktX - 4, yMid - 4, 8, 8);
        drawStickFigure25D(62, h - 18, t, glowColor, 'code');
      } else {
        // 'projects': Stickfigure Researcher + Holographic AI Core
        const cx = w - 76;
        const cy = 54 + Math.sin(t * 2.5) * 4;
        ctx.fillStyle = '#0891B2';
        ctx.beginPath();
        ctx.arc(cx, cy, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#67E8F9';
        ctx.fillRect(cx - 6, cy - 6, 12, 12);
        for (let s = 0; s < 3; s++) {
          const ang = t * 1.8 + (s * Math.PI * 2) / 3;
          ctx.fillStyle = s === 0 ? '#A855F7' : '#22D3EE';
          ctx.fillRect(cx + Math.cos(ang) * 30 - 3, cy + Math.sin(ang) * 14 - 3, 6, 6);
        }
        drawStickFigure25D(72, h - 18, t, glowColor, 'research');
      }

      animId = requestAnimationFrame(drawLoop);
    };

    animId = requestAnimationFrame(drawLoop);
    return () => cancelAnimationFrame(animId);
  }, [zoneId, glowColor]);

  return (
    <canvas
      ref={canvasRef}
      width={260}
      height={144}
      className="h-32 w-full sm:h-36 sm:w-64 shrink-0 rounded-xl border-2 border-[#D97706]/50 bg-[#0D0907] shadow-inner"
    />
  );
};

export const SimpleMainMenu: React.FC<SimpleMainMenuProps> = ({
  activeZone,
  onSelectZone,
  onOpenAIDrawer,
  language,
  onSetLanguage,
  isMuted,
  onToggleMute,
  isVoiceEnabled,
  isVoiceSpeaking,
  onToggleVoice,
  isModalOpen,
}) => {
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number>(() => {
    const idx = GAME_ZONES.findIndex((z) => z.id === activeZone);
    return idx >= 0 ? idx : 0;
  });

  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(lofiAudioEngine.getIsPlaying());
  const [musicMood, setMusicMood] = useState<LoFiMood>(lofiAudioEngine.getMood());

  useEffect(() => {
    return lofiAudioEngine.subscribe(() => {
      setIsMusicPlaying(lofiAudioEngine.getIsPlaying());
      setMusicMood(lofiAudioEngine.getMood());
    });
  }, []);

  useEffect(() => {
    const idx = GAME_ZONES.findIndex((z) => z.id === activeZone);
    if (idx >= 0) setSelectedIdx(idx);
  }, [activeZone]);

  // Lightweight Ambient Wind, Petals & Sun-Motes Canvas (Tiny RAM footprint: 26 particles)
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const start = performance.now();
    const particles = Array.from({ length: 26 }, (_, i) => ({
      x: ((i * 151) % 1000) / 1000,
      y: ((i * 89) % 1000) / 1000,
      vx: 0.018 + (i % 4) * 0.006,
      vy: 0.012 + (i % 5) * 0.005,
      phase: i * 0.9,
      size: 2 + (i % 3),
      isPetal: i % 2 === 0,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p) => {
        if (p.isPetal) {
          // Wind-blown Hoa Phuong Do crimson petals
          const px = ((p.x + t * p.vx + Math.sin(t * 1.4 + p.phase) * 0.018) % 1 + 1) % 1;
          const py = ((p.y + t * p.vy) % 1 + 1) % 1;
          ctx.fillStyle = 'rgba(244, 63, 94, 0.72)';
          ctx.fillRect(px * w, py * h, p.size + 1.5, p.size);
        } else {
          // Gentle warm sunlit motes & water sparkles
          const px = ((p.x + Math.sin(t * 0.8 + p.phase) * 0.015) % 1 + 1) % 1;
          const py = ((p.y - t * p.vy * 0.45) % 1 + 1) % 1;
          const alpha = 0.35 + 0.45 * Math.sin(t * 2.6 + p.phase);
          ctx.fillStyle = `rgba(254, 243, 199, ${alpha.toFixed(2)})`;
          ctx.fillRect(px * w, py * h, p.size, p.size);
        }
      });

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handlePrev = () => {
    sound.playBip(620, 0.03);
    const next = (selectedIdx - 1 + GAME_ZONES.length) % GAME_ZONES.length;
    setSelectedIdx(next);
    onSelectZone(GAME_ZONES[next].id, false);
  };

  const handleNext = () => {
    sound.playBip(680, 0.03);
    const next = (selectedIdx + 1) % GAME_ZONES.length;
    setSelectedIdx(next);
    onSelectZone(GAME_ZONES[next].id, false);
  };

  // Keyboard Navigation: Arrows/WASD, 1-6, Enter
  useEffect(() => {
    if (isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= GAME_ZONES.length) {
        e.preventDefault();
        sound.playBip(740, 0.04);
        setSelectedIdx(num - 1);
        onSelectZone(GAME_ZONES[num - 1].id, true);
        return;
      }

      const key = e.key.toLowerCase();
      if (e.key === 'ArrowRight' || key === 'd') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || key === 'a') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        sound.playBip(800, 0.05);
        onSelectZone(GAME_ZONES[selectedIdx].id, true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const currentZone = GAME_ZONES[selectedIdx] || GAME_ZONES[0];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <style>{`
        @keyframes gentleBreezePan {
          0% { transform: scale(1.04) translate3d(0px, 0px, 0); }
          50% { transform: scale(1.06) translate3d(-10px, -4px, 0); }
          100% { transform: scale(1.04) translate3d(0px, 0px, 0); }
        }
        @keyframes sunRayPulse {
          0%, 100% { opacity: 0.22; transform: rotate(-12deg) scale(1); }
          50% { opacity: 0.42; transform: rotate(-10deg) scale(1.06); }
        }
        .animate-breeze-pan {
          animation: gentleBreezePan 18s ease-in-out infinite;
          will-change: transform;
        }
        .animate-sun-rays {
          animation: sunRayPulse 9s ease-in-out infinite;
          will-change: transform, opacity;
        }
      `}</style>

      {/* Layer 1: Subtle Motion Courtyard Backdrop */}
      <img
        src="/bg/vietnam-courtyard-daylight.png"
        alt="Vietnamese Summer Courtyard Backdrop"
        className="animate-breeze-pan pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Layer 2: GPU-only Sunlit God-Ray Lighting */}
      <div
        className="animate-sun-rays pointer-events-none absolute -top-24 left-[18%] h-[130%] w-72 sm:w-[420px] blur-2xl"
        style={{
          background:
            'linear-gradient(180deg, rgba(254,249,195,0.55) 0%, rgba(253,224,71,0.18) 55%, rgba(253,224,71,0) 100%)',
        }}
      />

      {/* Layer 3: Lightweight Wind Petals & Sun-Motes Canvas */}
      <canvas ref={particleCanvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* Subtle Top/Bottom Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090D16]/40 via-transparent to-[#090D16]/65" />

      {/* UI Layout: Centered in the Middle for 9:16 & 16:9 */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-5 sm:gap-7 overflow-y-auto px-4 py-6 sm:px-8">
        {/* Centered Hero Title — Single Color */}
        <div className="text-center">
          <h1
            className="font-serif text-3xl sm:text-5xl font-black tracking-wide text-[#FFFBEB]"
            style={{ textShadow: '0 3px 0 #1C120B, 0 6px 24px rgba(0,0,0,0.75)' }}
          >
            {language === 'vi' ? 'CAO MINH HOÀNG' : 'HOANG CAO MINH'}
          </h1>
          <p
            className="mt-1.5 text-xs sm:text-sm font-semibold text-[#FEF3C7]"
            style={{ textShadow: '0 2px 8px rgba(0,0,0,0.85)' }}
          >
            {language === 'en'
              ? 'AI Content Creator · AI Video Automation Engineer · Multimedia Strategist'
              : 'Chuyên Viên Sáng Tạo Nội Dung AI · Kỹ Sư Tự Động Hóa Video AI · Chiến Lược Gia Đa Phương Tiện'}
          </p>
        </div>

        {/* Centered Single-Card Carousel + Unified Controls (Close-to-Black Background) */}
        <div className="mx-auto w-full max-w-[780px]">
          <div
            className="rounded-2xl border-2 p-4 sm:p-5 shadow-2xl transition-colors"
            style={{
              backgroundColor: 'rgba(7, 9, 15, 0.94)',
              borderColor: `${currentZone.glowColor}88`,
              boxShadow: `0 22px 54px rgba(0,0,0,0.88), 0 0 32px ${currentZone.glowColor}25`,
            }}
          >
            {/* Carousel Header: Counter + Prev/Dots/Next */}
            <div className="mb-3.5 flex items-center justify-between border-b border-[#D97706]/30 pb-3">
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-extrabold"
                  style={{
                    borderColor: `${currentZone.glowColor}88`,
                    backgroundColor: `${currentZone.glowColor}28`,
                    color: '#FFFBEB',
                  }}
                >
                  <span style={{ color: currentZone.glowColor }}>{getZoneIcon(currentZone.iconName)}</span>
                  <span>0{selectedIdx + 1} / 0{GAME_ZONES.length}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous section"
                  className="rounded-lg border border-[#D97706]/40 bg-[#2A1B12] p-2 text-[#FEF3C7] transition hover:border-[#F59E0B] hover:bg-[#3B2518]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-1.5 px-1">
                  {GAME_ZONES.map((z, idx) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => {
                        sound.playBip(660 + idx * 25, 0.03);
                        setSelectedIdx(idx);
                        onSelectZone(z.id, false);
                      }}
                      aria-label={z.titleEn}
                      className="h-2.5 rounded-full transition-all"
                      style={{
                        width: idx === selectedIdx ? '22px' : '9px',
                        backgroundColor: idx === selectedIdx ? z.glowColor : 'rgba(254, 243, 199, 0.28)',
                      }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next section"
                  className="rounded-lg border border-[#D97706]/40 bg-[#2A1B12] p-2 text-[#FEF3C7] transition hover:border-[#F59E0B] hover:bg-[#3B2518]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Single Active Card Body: Larger 2D Sprite Live Preview + Crisp Text + Open Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5">
              <SectionSpritePreview zoneId={currentZone.id} glowColor={currentZone.glowColor} />

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#FFFBEB]">
                    {language === 'en' ? currentZone.titleEn : currentZone.titleVi}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#E7E5E4]">
                    {language === 'en' ? currentZone.subtitleEn : currentZone.subtitleVi}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playBip(800, 0.05);
                      onSelectZone(currentZone.id, true);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#090D16] shadow-lg transition hover:brightness-110 active:scale-[0.98]"
                    style={{ backgroundColor: currentZone.glowColor }}
                  >
                    <span>{language === 'en' ? 'Open Section' : 'Mở mục này'}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <span className="hidden sm:inline font-mono text-[11px] font-semibold text-[#FDE68A]/80">
                    {language === 'en' ? '[A/D] Switch · [ENTER] Open' : '[A/D] Chuyển · [ENTER] Mở'}
                  </span>
                </div>
              </div>
            </div>

            {/* Unified Controls Bar Below Main Carousel Option */}
            <div
              className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 px-3 py-2.5"
              style={{ backgroundColor: '#04060A' }}
            >
              {/* Music: Play/Pause + Prev + Active Track (01/20) + Next */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (isMusicPlaying) lofiAudioEngine.pause();
                    else lofiAudioEngine.play().catch(() => {});
                    sound.playTerminalClick();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F59E0B] px-3 py-1.5 font-mono text-xs font-extrabold text-[#180F0A] transition hover:bg-[#FBBF24]"
                >
                  {isMusicPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                  <span>{isMusicPlaying ? (language === 'en' ? 'Pause' : 'Dừng') : (language === 'en' ? 'Play' : 'Phát')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    lofiAudioEngine.prevTrack();
                    if (!isMusicPlaying) lofiAudioEngine.play().catch(() => {});
                    sound.playBip(640, 0.04);
                  }}
                  aria-label="Previous song"
                  className="rounded-lg border border-white/15 bg-[#111827] p-1.5 text-[#E2E8F0] transition hover:border-[#F59E0B] hover:text-white"
                >
                  <SkipBack className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    lofiAudioEngine.nextTrack();
                    if (!isMusicPlaying) lofiAudioEngine.play().catch(() => {});
                    sound.playBip(720, 0.04);
                  }}
                  title={
                    language === 'en'
                      ? `${MOOD_CONFIGS[musicMood].instrumentLabelEn} — Click for next song`
                      : `${MOOD_CONFIGS[musicMood].instrumentLabelVi} — Nhấn để chuyển bài`
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#F59E0B]/40 bg-[#111827] px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#FDE68A] transition hover:border-[#F59E0B]"
                >
                  <span className="text-[#F59E0B]">
                    {String(MOOD_ORDER.indexOf(musicMood) + 1).padStart(2, '0')}/{MOOD_ORDER.length}
                  </span>
                  <span className="max-w-[140px] sm:max-w-[180px] truncate">
                    {language === 'en' ? MOOD_CONFIGS[musicMood].nameEn : MOOD_CONFIGS[musicMood].nameVi}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    lofiAudioEngine.nextTrack();
                    if (!isMusicPlaying) lofiAudioEngine.play().catch(() => {});
                    sound.playBip(720, 0.04);
                  }}
                  aria-label="Next song"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#111827] px-2 py-1.5 font-mono text-[11px] font-bold text-[#E2E8F0] transition hover:border-[#F59E0B] hover:text-white"
                >
                  <span className="hidden sm:inline">{language === 'en' ? 'Next' : 'Tiếp'}</span>
                  <SkipForward className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Voice, EN|VI, Mute, Ask AI */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={onToggleVoice}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                    isVoiceEnabled
                      ? 'border-[#F59E0B] bg-[#3B2518] text-[#FFFBEB]'
                      : 'border-[#D97706]/30 bg-[#23160E] text-[#E7E5E4] hover:border-[#F59E0B]/60'
                  }`}
                >
                  <AudioLines className={`h-3.5 w-3.5 ${isVoiceSpeaking ? 'text-emerald-400 animate-pulse' : 'text-[#F59E0B]'}`} />
                  <span>{language === 'en' ? 'Voice' : 'Giọng'}</span>
                </button>

                <div className="flex items-center rounded-lg border border-[#D97706]/40 bg-[#23160E] p-0.5 font-mono text-xs font-extrabold">
                  <button
                    type="button"
                    onClick={() => {
                      onSetLanguage('en');
                      sound.playBip(650, 0.04);
                    }}
                    className={`rounded-md px-2 py-1 transition ${
                      language === 'en' ? 'bg-[#C2410C] text-white' : 'text-[#E7E5E4] hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSetLanguage('vi');
                      sound.playBip(650, 0.04);
                    }}
                    className={`rounded-md px-2 py-1 transition ${
                      language === 'vi' ? 'bg-[#F59E0B] text-[#180F0A]' : 'text-[#E7E5E4] hover:text-white'
                    }`}
                  >
                    VI
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onToggleMute}
                  aria-label={isMuted ? 'Unmute SFX' : 'Mute SFX'}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#D97706]/30 bg-[#23160E] px-2.5 py-1.5 text-xs font-bold text-[#E7E5E4] transition hover:border-[#F59E0B]/60 hover:text-white"
                >
                  {isMuted ? <VolumeX className="h-3.5 w-3.5 text-rose-400" /> : <Volume2 className="h-3.5 w-3.5 text-emerald-400" />}
                  <span>{language === 'en' ? (isMuted ? 'Muted' : 'Mute') : (isMuted ? 'Tắt' : 'Âm')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sound.playTerminalClick();
                    onOpenAIDrawer();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#F59E0B]/60 bg-[#C2410C] px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#EA580C]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#FEF3C7]" />
                  <span>{language === 'en' ? 'Ask AI' : 'Hỏi AI'}</span>
                </button>
              </div>
            </div>
          </div>

          <div
            className="mt-3 text-center font-mono text-xs sm:text-sm font-semibold text-white"
            style={{ textShadow: '0 2px 6px rgba(0,0,0,0.95)' }}
          >
            @2026 Developed by MrLuke1618.
          </div>
        </div>
      </div>
    </div>
  );
};
