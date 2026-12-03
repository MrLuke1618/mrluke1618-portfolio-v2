import React, { useEffect, useState } from 'react';
import {
  Video,
  Gamepad2,
  GraduationCap,
  Headphones,
  Cpu,
  Orbit,
  Compass,
  ArrowUpRight,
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
      return <Video className="h-5 w-5" />;
    case 'Gamepad2':
      return <Gamepad2 className="h-5 w-5" />;
    case 'GraduationCap':
      return <GraduationCap className="h-5 w-5" />;
    case 'Headphones':
      return <Headphones className="h-5 w-5" />;
    case 'Cpu':
      return <Cpu className="h-5 w-5" />;
    case 'Orbit':
      return <Orbit className="h-5 w-5" />;
    default:
      return <Compass className="h-5 w-5" />;
  }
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

  // Simple Keyboard Navigation: 1-6, Arrows/WASD, Enter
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
      if (e.key === 'ArrowRight' || key === 'd' || e.key === 'ArrowDown' || key === 's') {
        e.preventDefault();
        sound.playBip(640, 0.03);
        const next = (selectedIdx + 1) % GAME_ZONES.length;
        setSelectedIdx(next);
        onSelectZone(GAME_ZONES[next].id, false);
      } else if (e.key === 'ArrowLeft' || key === 'a' || e.key === 'ArrowUp' || key === 'w') {
        e.preventDefault();
        sound.playBip(640, 0.03);
        const next = (selectedIdx - 1 + GAME_ZONES.length) % GAME_ZONES.length;
        setSelectedIdx(next);
        onSelectZone(GAME_ZONES[next].id, false);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        sound.playBip(800, 0.05);
        onSelectZone(GAME_ZONES[selectedIdx].id, true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, onSelectZone, selectedIdx]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Full-Bleed HD-2D Vietnamese Courtyard Background */}
      <img
        src="/bg/vietnam-courtyard-daylight.png"
        alt="Vietnamese Summer Courtyard Backdrop"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Balanced Scrim for Crisp Text Contrast Over Bright Scene */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090D16]/45 via-[#090D16]/35 to-[#090D16]/75" />

      {/* Scrollable Menu Content (Works cleanly on 9:16 mobile & 16:9 desktop) */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-start sm:justify-center overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
        <div className="w-full max-w-5xl">
          {/* Clean Intro Header — Single-Color Name */}
          <div className="mb-5 sm:mb-7 text-center">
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

          {/* 6 Main Section Cards (1-col 9:16 mobile, 2-col tablet, 3-col 16:9 desktop) */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
            {GAME_ZONES.map((zone, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onMouseEnter={() => {
                    setSelectedIdx(idx);
                    onSelectZone(zone.id, false);
                  }}
                  onClick={() => {
                    sound.playBip(760, 0.05);
                    onSelectZone(zone.id, true);
                  }}
                  className="group flex flex-col justify-between rounded-2xl border bg-[#0B101B]/82 p-4 sm:p-5 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
                  style={{
                    borderColor: isSelected ? zone.glowColor : 'rgba(245, 158, 11, 0.28)',
                    boxShadow: isSelected
                      ? `0 0 26px ${zone.glowColor}35, inset 0 0 0 1px ${zone.glowColor}55`
                      : '0 10px 28px rgba(0, 0, 0, 0.45)',
                  }}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl border"
                        style={{
                          borderColor: `${zone.glowColor}60`,
                          backgroundColor: `${zone.glowColor}22`,
                          color: zone.glowColor,
                        }}
                      >
                        {getZoneIcon(zone.iconName)}
                      </div>
                      <span className="font-mono text-[11px] font-bold text-[#FDE68A]/80">
                        0{idx + 1}
                      </span>
                    </div>

                    <h2 className="text-base font-bold text-white">
                      {language === 'en' ? zone.titleEn : zone.titleVi}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                      {language === 'en' ? zone.subtitleEn : zone.subtitleVi}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-semibold">
                    <span style={{ color: zone.glowColor }}>
                      {language === 'en' ? 'Open Section' : 'Mở mục'}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: zone.glowColor }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Unified Controls Bar Below Main Options (Music, Voice, EN/VI, Mute, Ask AI) */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#F59E0B]/35 bg-[#0B101B]/88 px-3.5 py-2.5 backdrop-blur-md shadow-xl">
            {/* Music Controls: Play/Pause + Lo-Fi / Elevator / Cyber */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (isMusicPlaying) lofiAudioEngine.pause();
                  else lofiAudioEngine.play().catch(() => {});
                  sound.playTerminalClick();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F59E0B] px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#090D16] transition hover:bg-[#FBBF24]"
              >
                {isMusicPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                <span>{isMusicPlaying ? (language === 'en' ? 'Pause' : 'Tạm dừng') : (language === 'en' ? 'Play' : 'Phát')}</span>
              </button>

              {(['latenight', 'elevator', 'cyberpunk'] as LoFiMood[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    lofiAudioEngine.setMood(m);
                    sound.playBip(700, 0.04);
                  }}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                    musicMood === m
                      ? 'border-[#F59E0B] bg-[#F59E0B]/20 text-[#FDE68A]'
                      : 'border-white/15 bg-white/5 text-[#CBD5E1] hover:border-white/30'
                  }`}
                >
                  {m === 'latenight' ? 'Lo-Fi' : m === 'elevator' ? 'Elevator' : 'Cyber'}
                </button>
              ))}
            </div>

            {/* Right Controls: Voice, EN|VI, Mute, Ask AI */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleVoice}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  isVoiceEnabled
                    ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/20 text-white'
                    : 'border-white/15 bg-white/5 text-[#CBD5E1] hover:border-white/30'
                }`}
              >
                <AudioLines className={`h-3.5 w-3.5 ${isVoiceSpeaking ? 'text-emerald-400 animate-pulse' : 'text-[#A78BFA]'}`} />
                <span>{language === 'en' ? 'Voice' : 'Giọng đọc'}</span>
              </button>

              <div className="flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5 font-mono text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => {
                    onSetLanguage('en');
                    sound.playBip(650, 0.04);
                  }}
                  className={`rounded-md px-2 py-1 transition ${
                    language === 'en' ? 'bg-[#8B5CF6] text-white' : 'text-[#CBD5E1] hover:text-white'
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
                    language === 'vi' ? 'bg-[#8B5CF6] text-white' : 'text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  VI
                </button>
              </div>

              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute SFX' : 'Mute SFX'}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-[#CBD5E1] transition hover:border-white/30 hover:text-white"
              >
                {isMuted ? <VolumeX className="h-3.5 w-3.5 text-rose-400" /> : <Volume2 className="h-3.5 w-3.5 text-emerald-400" />}
                <span>{language === 'en' ? (isMuted ? 'Muted' : 'Mute') : (isMuted ? 'Đã tắt' : 'Âm')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playTerminalClick();
                  onOpenAIDrawer();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#8B5CF6]/50 bg-[#8B5CF6]/20 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#8B5CF6]/35"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#C4B5FD]" />
                <span>{language === 'en' ? 'Ask AI' : 'Hỏi AI'}</span>
              </button>
            </div>
          </div>

          {/* Subtle Footer */}
          <div className="mt-3 text-center font-mono text-[11px] text-[#FEF3C7]/85" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.9)' }}>
            <span>
              {language === 'en'
                ? 'Tap any card or press [1–6] / [Enter] to explore · @2026 Developed by MrLuke1618.'
                : 'Chạm thẻ bất kỳ hoặc nhấn [1–6] / [Enter] để khám phá · @2026 Developed by MrLuke1618.'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
