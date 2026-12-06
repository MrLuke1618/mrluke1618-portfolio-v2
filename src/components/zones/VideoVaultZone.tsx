import React, { useState } from 'react';
import { TradingCardItem } from '../../types/game';
import { TRADING_CARDS } from '../../constants/gameData';
import { sound } from '../../constants/soundEffects';
import { Film, Terminal, ChevronLeft, ChevronRight, ExternalLink, Sparkles } from 'lucide-react';
import { LiveDioramaCard } from '../common/LiveDioramaCard';
import { KineticTypographyLab } from '../video/KineticTypographyLab';
import { AutomatedWorkflowVisualizer } from '../video/AutomatedWorkflowVisualizer';
import { VideoPipelineSimulator } from '../video/VideoPipelineSimulator';

import { formatReadTime } from '../../utils/readingTime';
import { getAiMenuButtonClass } from '../../utils/hudTokens';

interface VideoVaultZoneProps {
  onOpenCard: (card: TradingCardItem) => void;
  onOpenEasterEgg: (snippetId: string) => void;
  language: 'en' | 'vi';
}

interface ReelShowcaseEntry {
  id: string;
  sceneId: string;
  title: string;
  badge: string;
  categoryEn: string;
  categoryVi: string;
  duration: string;
  descriptionEn: string;
  descriptionVi: string;
  url: string;
  tags: string[];
  card?: TradingCardItem;
}

export const VideoVaultZone: React.FC<VideoVaultZoneProps> = ({
  onOpenCard,
  onOpenEasterEgg,
  language
}) => {
  const [subTab, setSubTab] = useState<'reels' | 'kinetic' | 'hyperframes' | 'simulator'>('reels');
  const [activeReelIdx, setActiveReelIdx] = useState<number>(0);

  const videoCards = TRADING_CARDS.filter(
    (c) =>
      c.categoryEn.includes('Video') ||
      c.type === 'youtube' ||
      c.tags.includes('YouTube') ||
      c.tags.includes('VEO3')
  );

  const reelItems: ReelShowcaseEntry[] = [
    {
      id: 'vault-reel',
      sceneId: 'vault-reel',
      title: 'Video Showcase Reel',
      badge: 'DRIVE REEL',
      categoryEn: 'Master Showreel Archive',
      categoryVi: 'Kho Showreel Chính',
      duration: 'Showreel',
      descriptionEn:
        'Full 6+ year multimedia editing showreel covering commercial TVCs, YouTube retention pacing, motion graphics, color grading, and narrative storytelling.',
      descriptionVi:
        'Tổng hợp showreel hơn 6 năm dựng phim: TVC thương mại, kỹ thuật giữ chân người xem YouTube, motion graphics, chỉnh màu và kể chuyện điện ảnh.',
      url: 'https://drive.google.com/file/d/1MKrJ9lNwt3Y0gzC2UYbodEIYDmIc0iVa/view?usp=drive_link',
      tags: ['Premiere Pro', 'Color Grading', 'Sound Design', 'TVC'],
    },
    {
      id: 'vault-playlist',
      sceneId: 'vault-playlist',
      title: 'AI Video Playlist (Veo3 · Kling · Higgsfield)',
      badge: 'YOUTUBE',
      categoryEn: 'Generative AI Cinema',
      categoryVi: 'Điện Ảnh AI Tạo Sinh',
      duration: 'Playlist',
      descriptionEn:
        'Curated YouTube playlist showcasing multi-shot AI cinematography, Style-Lock character continuity, drone & orbit camera prompts across Veo3, Kling AI, and Higgsfield.',
      descriptionVi:
        'Playlist YouTube trưng bày kỹ thuật quay phim AI đa góc máy, đồng bộ nhân vật Style-Lock, flycam và orbit tracking trên Veo3, Kling AI và Higgsfield.',
      url: 'https://www.youtube.com/playlist?list=PL8l48rFpYhhaFUDxydFt2tTY55rpb9rWi',
      tags: ['Veo3', 'Kling AI', 'Higgsfield', 'Style-Lock'],
    },
    {
      id: 'vault-drive',
      sceneId: 'vault-drive',
      title: 'Chuyên Education Drive Archive',
      badge: 'DRIVE FOLDER',
      categoryEn: 'Multi-Brand AI Assets',
      categoryVi: 'Kho Tài Nguyên Đa Thương Hiệu',
      duration: 'Archive',
      descriptionEn:
        'Complete commercial AI video library, brand guidelines, voice-cloned lessons, and multi-brand campaign assets produced for Chuyên Education Center.',
      descriptionVi:
        'Thư viện video AI thương mại, bộ nhận diện đa thương hiệu và tài nguyên chiến dịch sản xuất cho Hệ thống Giáo dục Chuyên Education.',
      url: 'https://drive.google.com/drive/folders/1JLeemFDS4cda0RMqv8Wd-ko_uD3Y57_N',
      tags: ['AI Voice Clone', 'Brand System', 'Canva', 'CapCut'],
    },
    {
      id: 'vault-script',
      sceneId: 'vault-script',
      title: 'Stillness Before Storm',
      badge: 'SCRIPT',
      categoryEn: 'Film Script & Direction',
      categoryVi: 'Kịch Bản & Đạo Diễn Phim',
      duration: 'Screenplay',
      descriptionEn:
        'Original dramatic screenplay & directorial treatment exploring atmospheric pacing, visual subtext, and soundscape tension.',
      descriptionVi:
        'Kịch bản phim gốc và hồ sơ đạo diễn khai thác nhịp điệu không khí, ẩn dụ thị giác và thiết kế âm thanh điện ảnh.',
      url: 'https://drive.google.com/file/d/1Q2hUgetAZfBgNaouebMADcgBQ1yY1_wD/view?usp=sharing',
      tags: ['Screenwriting', 'Direction', 'Storyboarding'],
    },
    ...videoCards.map((c, i) => ({
      id: c.id,
      sceneId:
        c.id.includes('veo') || c.tags.includes('VEO3')
          ? 'vault-veo3'
          : i % 3 === 0
            ? 'vault-editing'
            : i % 3 === 1
              ? 'vault-playlist'
              : 'vault-script',
      title: c.title,
      badge: c.type.toUpperCase(),
      categoryEn: c.categoryEn,
      categoryVi: c.categoryVi,
      duration: formatReadTime(c.readTimeEstimate, language),
      descriptionEn: c.descriptionEn,
      descriptionVi: c.descriptionVi,
      url: c.url,
      tags: c.tags,
      card: c,
    })),
  ];

  const activeItem = reelItems[activeReelIdx] || reelItems[0];

  const handlePrev = () => {
    sound.playBip(620, 0.04);
    setActiveReelIdx((prev) => (prev - 1 + reelItems.length) % reelItems.length);
  };

  const handleNext = () => {
    sound.playBip(680, 0.04);
    setActiveReelIdx((prev) => (prev + 1) % reelItems.length);
  };

  const subTabs: Array<{ id: 'reels' | 'kinetic' | 'hyperframes' | 'simulator'; en: string; vi: string }> = [
    { id: 'reels', en: 'Reels & Drive', vi: 'Reel & Drive' },
    { id: 'kinetic', en: 'Kinetic Lab', vi: 'Kinetic Lab' },
    { id: 'hyperframes', en: 'Hyperframes', vi: 'Hyperframes' },
    { id: 'simulator', en: 'Simulator', vi: 'Mô phỏng' },
  ];

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      {/* Compact Header & 4-Tab Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] pb-2.5">
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-[#A78BFA]">
            <Film className="h-3 w-3" />
            {language === 'en' ? 'MOTION & VIDEO SUITE' : 'PHÒNG VIDEO & MOTION'}
          </div>
          <h2 className="text-lg font-extrabold text-white">
            {language === 'en' ? 'YouTube Cinema & Video Vault' : 'Rạp YouTube & Kho Video'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#1E293B] bg-[#06090F] p-1">
            {subTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSubTab(t.id);
                  sound.playBip(650, 0.04);
                }}
                className={getAiMenuButtonClass(
                  subTab === t.id,
                  t.id === 'hyperframes' ? 'violet' : t.id === 'reels' ? 'rose' : 'cyan'
                )}
              >
                {language === 'en' ? t.en : t.vi}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onOpenEasterEgg('python-hyperframes');
              sound.playTeleport();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B5CF6] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#7C3AED]"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>{language === 'en' ? 'Pipeline Code' : 'Mã Pipeline'}</span>
          </button>
        </div>
      </div>

      {/* Single-Item 16:9 Carousel Display (Zero Truncation, 1 HUD at a Time) */}
      {subTab === 'reels' && (
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left (7 cols): Live 2.5D Diorama Stage */}
          <div className="flex min-h-0 flex-col justify-center lg:col-span-7">
            <LiveDioramaCard
              key={activeItem.id}
              indexLabel={String(activeReelIdx + 1).padStart(2, '0')}
              title={activeItem.title}
              subtitle={language === 'en' ? activeItem.categoryEn : activeItem.categoryVi}
              sceneId={activeItem.sceneId}
              accent="#8B5CF6"
              badge={activeItem.badge}
              liveUrl={activeItem.url}
              heightClass="aspect-video w-full max-h-full"
              onClick={() => window.open(activeItem.url, '_blank', 'noopener,noreferrer')}
            />
          </div>

          {/* Right (5 cols): Full Untruncated Details & Carousel Switcher */}
          <div className="flex min-h-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#1E293B] bg-[#131B2E] p-4 lg:col-span-5">
            {/* Carousel Switcher Bar */}
            <div className="flex shrink-0 items-center gap-2 border-b border-[#1E293B] pb-3">
              <span className="shrink-0 font-mono text-xs font-bold text-[#A78BFA]">
                {String(activeReelIdx + 1).padStart(2, '0')} / {String(reelItems.length).padStart(2, '0')}
              </span>

              <div className="flex min-w-0 flex-1 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous item"
                  className="shrink-0 rounded-lg border border-[#1E293B] bg-[#090D16] p-1.5 text-[#94A3B8] transition hover:border-[#8B5CF6] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <select
                  aria-label={language === 'en' ? 'Select reel' : 'Chọn video'}
                  value={activeReelIdx}
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    setActiveReelIdx(idx);
                    sound.playBip(680 + idx * 30, 0.04);
                  }}
                  className="h-8 min-w-0 flex-1 cursor-pointer rounded-lg border border-[#334155] bg-[#090D16] px-2 text-xs font-semibold text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none"
                >
                  {reelItems.map((item, idx) => (
                    <option key={item.id} value={idx} className="bg-[#090D16] text-[#F8FAFC]">
                      {String(idx + 1).padStart(2, '0')}. {item.title}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next item"
                  className="shrink-0 rounded-lg border border-[#1E293B] bg-[#090D16] p-1.5 text-[#94A3B8] transition hover:border-[#8B5CF6] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Full Details (Zero Truncation) */}
            <div className="flex min-h-0 flex-1 flex-col justify-start gap-3 overflow-hidden py-3">
              <div>
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="rounded-md border border-violet-500/35 bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#C4B5FD]">
                    {language === 'en' ? activeItem.categoryEn : activeItem.categoryVi}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase text-[#94A3B8]">
                    {activeItem.duration}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold tracking-tight text-white">
                  {activeItem.title}
                </h3>
              </div>

              <div className="rounded-xl border border-violet-500/25 bg-[#0B101B]/90 p-3.5">
                <div className="mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#A78BFA]">
                  {language === 'en' ? 'OVERVIEW & PRODUCTION NOTES' : 'CHI TIẾT SẢN XUẤT'}
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#E2E8F0]">
                  {language === 'en' ? activeItem.descriptionEn : activeItem.descriptionVi}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#DDD6FE]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid shrink-0 grid-cols-1 sm:grid-cols-2 gap-2 border-t border-[#1E293B] pt-3">
              <a
                href={activeItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#8B5CF6] px-3 text-xs font-bold text-white transition hover:bg-[#7C3AED]"
              >
                <span>{language === 'en' ? 'Open Showcase' : 'Mở Trực Tiếp'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              {activeItem.card ? (
                <button
                  type="button"
                  onClick={() => {
                    onOpenCard(activeItem.card!);
                    sound.playBip(740, 0.05);
                  }}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#334155] bg-[#0B101B] px-3 text-xs font-bold text-[#F8FAFC] transition hover:border-[#8B5CF6]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" />
                  <span>{language === 'en' ? 'Preview Card' : 'Xem Chi Tiết'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSubTab('hyperframes')}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#334155] bg-[#0B101B] px-3 text-xs font-bold text-[#F8FAFC] transition hover:border-[#8B5CF6]"
                >
                  <Terminal className="h-3.5 w-3.5 text-[#A78BFA]" />
                  <span>{language === 'en' ? 'View Pipeline' : 'Xem Pipeline'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {subTab === 'kinetic' && (
        <div className="min-h-0 flex-1 overflow-hidden">
          <KineticTypographyLab language={language} />
        </div>
      )}

      {subTab === 'hyperframes' && (
        <div className="min-h-0 flex-1 overflow-hidden">
          <AutomatedWorkflowVisualizer language={language} onOpenEasterEgg={onOpenEasterEgg} />
        </div>
      )}

      {subTab === 'simulator' && (
        <div className="min-h-0 flex-1 overflow-hidden">
          <VideoPipelineSimulator language={language} onOpenEasterEgg={onOpenEasterEgg} />
        </div>
      )}
    </div>
  );
};
