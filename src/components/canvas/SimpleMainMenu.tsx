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
} from 'lucide-react';
import { GAME_ZONES } from '../../constants/gameData';
import { GameZoneId } from '../../types/game';
import { sound } from '../../constants/soundEffects';

interface SimpleMainMenuProps {
  activeZone: GameZoneId;
  onSelectZone: (zone: GameZoneId, shouldEnter?: boolean) => void;
  language: 'en' | 'vi';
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
  language,
  isModalOpen,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(() => {
    const idx = GAME_ZONES.findIndex((z) => z.id === activeZone);
    return idx >= 0 ? idx : 0;
  });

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
    <div className="relative flex h-full w-full flex-col items-center justify-start sm:justify-center overflow-y-auto px-4 pt-6 pb-24 sm:px-8 sm:py-8">
      <div className="w-full max-w-5xl">
        {/* Clean Intro Header */}
        <div className="mb-6 sm:mb-8 text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            {language === 'vi' ? 'CAO MINH HOÀNG' : 'HOANG CAO MINH'}
          </h1>
          <p className="mt-2 text-xs sm:text-sm font-medium text-[#CBD5E1]">
            {language === 'en'
              ? 'AI Content Creator · AI Video Automation Engineer · Multimedia Strategist'
              : 'Chuyên Viên Sáng Tạo Nội Dung AI · Kỹ Sư Tự Động Hóa Video AI · Chiến Lược Gia Đa Phương Tiện'}
          </p>
        </div>

        {/* Clean 6-Section Responsive Grid (1-col on 9:16 mobile, 2-col tablet, 3-col 16:9 desktop) */}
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
                className="group flex flex-col justify-between rounded-2xl border bg-[#0D1322]/90 p-4 sm:p-5 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
                style={{
                  borderColor: isSelected ? zone.glowColor : '#1E293B',
                  boxShadow: isSelected
                    ? `0 0 24px ${zone.glowColor}25, inset 0 0 0 1px ${zone.glowColor}40`
                    : '0 8px 24px rgba(0, 0, 0, 0.35)',
                }}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl border"
                      style={{
                        borderColor: `${zone.glowColor}50`,
                        backgroundColor: `${zone.glowColor}18`,
                        color: zone.glowColor,
                      }}
                    >
                      {getZoneIcon(zone.iconName)}
                    </div>
                    <span className="font-mono text-[11px] font-bold text-[#94A3B8]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-white transition-colors group-hover:text-white">
                    {language === 'en' ? zone.titleEn : zone.titleVi}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                    {language === 'en' ? zone.subtitleEn : zone.subtitleVi}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#1E293B] pt-3 text-xs font-semibold">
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

        {/* Subtle Footer */}
        <div className="mt-6 text-center font-mono text-[11px] text-[#64748B]">
          <span>
            {language === 'en'
              ? 'Tap any card or press [1–6] / [Enter] to explore · @2026 Developed by MrLuke1618.'
              : 'Chạm thẻ bất kỳ hoặc nhấn [1–6] / [Enter] để khám phá · @2026 Developed by MrLuke1618.'}
          </span>
        </div>
      </div>
    </div>
  );
};
