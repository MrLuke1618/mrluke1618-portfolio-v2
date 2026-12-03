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
  Volume2,
  VolumeX,
  AudioLines,
  Sparkles,
} from 'lucide-react';
import { GAME_ZONES } from '../../constants/gameData';
import { GameZoneId } from '../../types/game';
import { sound } from '../../constants/soundEffects';
import { lofiAudioEngine, LoFiMood } from '../../utils/lofiAudioEngine';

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

// Lightweight 2D Sprite Preview Canvas inside the active Carousel Card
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

    const drawLoop = (now: number) => {
      const t = (now - start) / 1000;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Subtle dark stage gradient
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0B1221');
      bg.addColorStop(1, '#121B2E');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Ambient floor grid line
      ctx.strokeStyle = `${glowColor}33`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h - 18);
      ctx.lineTo(w, h - 18);
      ctx.stroke();

      if (zoneId === 'arcade') {
        // 2D Pixel Runner / Foxfire Sprite + Floating Coins
        const heroX = 36 + ((t * 42) % (w - 56));
        const bob = Math.abs(Math.sin(t * 7)) * 6;
        const hy = h - 22 - bob;

        // Pixel hero sprite (cap + tunic + boots)
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(heroX - 6, hy - 22, 12, 8); // Head
        ctx.fillStyle = '#E0483E';
        ctx.fillRect(heroX - 7, hy - 24, 14, 4); // Headband
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(heroX - 6, hy - 14, 12, 9); // Tunic
        ctx.fillStyle = '#FEF3C7';
        ctx.fillRect(heroX - 5 + Math.sin(t * 14) * 2, hy - 5, 4, 5); // Left leg
        ctx.fillRect(heroX + 1 - Math.sin(t * 14) * 2, hy - 5, 4, 5); // Right leg

        // Floating pixel coins
        for (let c = 0; c < 3; c++) {
          const cx = 48 + c * 54;
          const cy = 28 + Math.sin(t * 4 + c) * 4;
          ctx.fillStyle = '#FBBF24';
          ctx.fillRect(cx - 4, cy - 5, 8, 10);
          ctx.fillStyle = '#FEF3C7';
          ctx.fillRect(cx - 2, cy - 3, 2, 6);
        }
      } else if (zoneId === 'vault') {
        // 2D Cinema Film Strip + Animated Audio/Video EQ Sprites
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(14, 14, w - 28, h - 36);
        // Moving film sprocket holes
        const offset = (t * 28) % 16;
        ctx.fillStyle = '#090D16';
        for (let x = 18 - offset; x < w - 20; x += 16) {
          if (x > 14 && x < w - 22) {
            ctx.fillRect(x, 16, 6, 4);
            ctx.fillRect(x, h - 28, 6, 4);
          }
        }
        // Animated EQ bars
        for (let b = 0; b < 9; b++) {
          const bh = 8 + Math.abs(Math.sin(t * 5 + b * 0.7)) * 28;
          ctx.fillStyle = b % 2 === 0 ? '#F43F5E' : '#F59E0B';
          ctx.fillRect(30 + b * 16, h - 32 - bh, 10, bh);
        }
      } else if (zoneId === 'projects') {
        // 2D Holographic AI Core + Orbiting App Satellites
        const cx = w / 2;
        const cy = h / 2 - 4;
        const pulse = 1 + Math.sin(t * 3) * 0.1;
        ctx.fillStyle = '#0891B2';
        ctx.beginPath();
        ctx.arc(cx, cy, 16 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#67E8F9';
        ctx.fillRect(cx - 6, cy - 6, 12, 12);

        for (let s = 0; s < 4; s++) {
          const ang = t * 1.6 + (s * Math.PI) / 2;
          const sx = cx + Math.cos(ang) * 44;
          const sy = cy + Math.sin(ang) * 20;
          ctx.fillStyle = s % 2 === 0 ? '#22D3EE' : '#A855F7';
          ctx.fillRect(sx - 4, sy - 4, 8, 8);
        }
      } else if (zoneId === 'academy') {
        // 2D Career Trophy + Rising Achievement Stars
        const cx = w / 2;
        const bob = Math.sin(t * 2.5) * 3;
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(cx - 12, 30 + bob, 24, 18);
        ctx.fillRect(cx - 4, 48 + bob, 8, 12);
        ctx.fillRect(cx - 14, 60 + bob, 28, 6);
        for (let i = 0; i < 5; i++) {
          const sy = ((h - 24 - ((t * 24 + i * 20) % 64)) + 64) % 64 + 10;
          const sx = 28 + i * 34;
          ctx.fillStyle = '#10B981';
          ctx.fillRect(sx, sy, 5, 5);
        }
      } else if (zoneId === 'shipyard') {
        // 2D Automated Pipeline Nodes + Moving Data Packets
        const nodes = [32, w / 2, w - 32];
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(nodes[0], h / 2 - 4);
        ctx.lineTo(nodes[2], h / 2 - 4);
        ctx.stroke();

        nodes.forEach((nx, i) => {
          ctx.fillStyle = i === 1 ? '#0284C7' : '#1E293B';
          ctx.fillRect(nx - 10, h / 2 - 14, 20, 20);
          ctx.strokeStyle = '#38BDF8';
          ctx.strokeRect(nx - 10, h / 2 - 14, 20, 20);
        });
        const pktX = nodes[0] + ((t * 70) % (nodes[2] - nodes[0]));
        ctx.fillStyle = '#FDE68A';
        ctx.fillRect(pktX - 4, h / 2 - 8, 8, 8);
      } else {
        // 'lounge': 2D Spinning Vinyl Record + Floating Music Notes
        const cx = 56;
        const cy = h / 2 - 4;
        ctx.fillStyle = '#1E1B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#A855F7';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 14, t * 3, t * 3 + Math.PI);
        ctx.stroke();
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fill();

        for (let n = 0; n < 4; n++) {
          const ny = 60 - ((t * 22 + n * 16) % 48);
          const nx = 104 + n * 20 + Math.sin(t * 3 + n) * 4;
          ctx.fillStyle = n % 2 === 0 ? '#C084FC' : '#FDE68A';
          ctx.fillRect(nx, ny, 4, 8);
          ctx.fillRect(nx, ny, 7, 3);
        }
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
              {/* Music: Play/Pause + Lo-Fi / Elevator / Cyber */}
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

                {(['latenight', 'elevator', 'cyberpunk'] as LoFiMood[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      lofiAudioEngine.setMood(m);
                      sound.playBip(700, 0.04);
                    }}
                    className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-bold transition ${
                      musicMood === m
                        ? 'border-[#F59E0B] bg-[#F59E0B]/25 text-[#FDE68A]'
                        : 'border-[#D97706]/30 bg-[#23160E] text-[#E7E5E4] hover:border-[#F59E0B]/60'
                    }`}
                  >
                    {m === 'latenight' ? 'Lo-Fi' : m === 'elevator' ? 'Elevator' : 'Cyber'}
                  </button>
                ))}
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
