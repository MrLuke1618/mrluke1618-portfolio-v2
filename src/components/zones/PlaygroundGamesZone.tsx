import React, { useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, Gamepad2, GitBranch, Maximize2, Play, Shuffle, Youtube } from 'lucide-react';
import catalogRaw from '../../data/projects.json';
import { TradingCardItem } from '../../types/game';
import { sound } from '../../constants/soundEffects';
import { LiveDioramaCard } from '../common/LiveDioramaCard';
import { ArcadeProjectZone } from './ArcadeProjectZone';

interface PlaygroundGamesZoneProps {
  onOpenCard: (card: TradingCardItem) => void;
  language: 'en' | 'vi';
}

interface CatalogProject {
  id: string;
  wing: string;
  title: string;
  tagline: string;
  synopsis?: string;
  status: string;
  featured: boolean;
  tech: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl: string;
  previewImage?: string;
}

const ALL_GAMES = (catalogRaw.projects as CatalogProject[]).filter((p) => p.wing === 'ai-games');

interface PlaylistVideoItem {
  videoId: string;
  title: string;
  gameLabel: string;
}

const PLAYGROUND_PLAYLIST_ID = 'PLFGWt830Li18';
const PLAYGROUND_PLAYLIST_VIDEOS: PlaylistVideoItem[] = [
  {
    videoId: 'oB6XYcK7N6Y',
    title: 'I Built a 28-Ending Noir Train Game in Google Playground | Midnight Express Trans-Siberian',
    gameLabel: 'Midnight Express',
  },
  {
    videoId: 'uE4w3at_kN8',
    title: '34 Provinces, 34 Mini-Games & Spirit Wings - Echoes of Vietnam | Google Playground',
    gameLabel: 'Echoes of Vietnam',
  },
  {
    videoId: '-bvwHSLfl1g',
    title: 'I Built a 50-Worker Survival RPG With 80 Cutscenes in Google Playground | Last Shift Protocol',
    gameLabel: 'Last Shift Protocol',
  },
  {
    videoId: '-mc8ppKRK10',
    title: 'I Built a Stick Figure Football Game With 16 Modes in Google Playground | Football: Fantastic FCs',
    gameLabel: 'Football: Fantastic FCs',
  },
];

export const PlaygroundGamesZone: React.FC<PlaygroundGamesZoneProps> = ({ onOpenCard, language }) => {
  const [tab, setTab] = useState<'playground' | 'videos' | 'retro'>('playground');
  const [activeGameIdx, setActiveGameIdx] = useState<number>(0);
  const [activeVideoIdx, setActiveVideoIdx] = useState<number>(0);
  const [playingGame, setPlayingGame] = useState<CatalogProject | null>(null);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);

  const activeGame = ALL_GAMES[activeGameIdx] || ALL_GAMES[0];
  const activeVideo = PLAYGROUND_PLAYLIST_VIDEOS[activeVideoIdx] || PLAYGROUND_PLAYLIST_VIDEOS[0];

  const handleLaunchInline = (game: CatalogProject) => {
    if (!game.liveUrl) return;
    sound.playBip(820, 0.06);
    setPlayingGame(game);
  };

  const handleToggleFullscreen = () => {
    const el = stageContainerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  const handlePrevGame = () => {
    sound.playBip(640, 0.04);
    setActiveGameIdx((prev) => (prev - 1 + ALL_GAMES.length) % ALL_GAMES.length);
  };

  const handleNextGame = () => {
    sound.playBip(700, 0.04);
    setActiveGameIdx((prev) => (prev + 1) % ALL_GAMES.length);
  };

  const handleRandomBoot = () => {
    const playable = ALL_GAMES.map((g, idx) => ({ g, idx })).filter((item) => Boolean(item.g.liveUrl));
    if (playable.length === 0) return;
    const pool = playable.length > 1 ? playable.filter((item) => item.idx !== activeGameIdx) : playable;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    sound.playBip(880, 0.07);
    setActiveGameIdx(pick.idx);
    setPlayingGame(pick.g);
  };

  return (
    <div className="flex h-full min-h-0 flex-col gap-3 overflow-hidden">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] pb-2.5">
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-[#F59E0B]">
            <Gamepad2 className="h-3 w-3" />
            {language === 'en' ? 'AI GAMES ARENA' : 'ĐẤU TRƯỜNG GAME AI'}
          </div>
          <h2 className="text-lg font-extrabold text-white">
            {language === 'en'
              ? 'Google Playground AI Games & Retro Arcade'
              : 'Game AI Playground & Kho Game Retro'}
          </h2>
        </div>

        <div className="flex rounded-xl border border-[#1E293B] bg-[#090D16] p-1">
          <button
            type="button"
            onClick={() => {
              setTab('playground');
              setPlayingGame(null);
            }}
            className={`rounded-lg px-3 py-1 text-[11px] font-bold transition ${
              tab === 'playground' ? 'bg-[#F59E0B] text-[#090D16]' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            {language === 'en' ? 'Playground AI Games' : 'Game AI Playground'}
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('videos');
              setPlayingGame(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-[11px] font-bold transition ${
              tab === 'videos' ? 'bg-[#F43F5E] text-white' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            <Youtube className="h-3.5 w-3.5" />
            <span>{language === 'en' ? 'Gameplay Videos' : 'Video Gameplay'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('retro');
              setPlayingGame(null);
            }}
            className={`rounded-lg px-3 py-1 text-[11px] font-bold transition ${
              tab === 'retro' ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            {language === 'en' ? 'Web Apps' : 'Ứng dụng Web'}
          </button>
        </div>
      </div>

      {tab === 'playground' && playingGame && (
        <div
          ref={stageContainerRef}
          className="fixed inset-0 z-[80] flex flex-col bg-[#030508]"
        >
          <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-[#1E293B] bg-[#0B101B] px-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  sound.playBip(520, 0.04);
                  setPlayingGame(null);
                }}
                className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#131B2E] px-2.5 text-xs font-bold text-[#F8FAFC] transition hover:border-[#F59E0B] hover:text-[#F59E0B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{language === 'en' ? 'Back to Arena' : 'Quay lại'}</span>
              </button>
              <span className="truncate text-sm font-extrabold text-white">{playingGame.title}</span>
              <span className="hidden sm:inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                {language === 'en' ? '16:9 PLAYABLE STAGE' : 'CHƠI TRỰC TIẾP 16:9'}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={handleToggleFullscreen}
                className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#131B2E] px-2.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#F59E0B]"
              >
                <Maximize2 className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span className="hidden sm:inline">{language === 'en' ? 'Fullscreen' : 'Toàn màn hình'}</span>
              </button>
              <a
                href={playingGame.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-[#F59E0B] px-2.5 text-xs font-bold text-[#090D16] transition hover:brightness-110"
              >
                <span>{language === 'en' ? 'Play Full Page' : 'Mở Toàn Trang'}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center bg-[#030508] p-1 sm:p-2">
            <div className="aspect-video h-full max-h-full w-auto max-w-full overflow-hidden rounded-lg border border-[#1E293B] bg-black shadow-2xl">
              <iframe
                src={playingGame.liveUrl}
                title={playingGame.title}
                className="h-full w-full border-0"
                allow="autoplay; fullscreen; gamepad; clipboard-read; clipboard-write"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {tab === 'playground' && activeGame ? (
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden lg:grid-cols-12">
          {/* Left (8 cols): True 16:9 In-Game Screenshot Preview */}
          <div className="flex min-h-0 flex-col justify-center overflow-hidden lg:col-span-8">
            {activeGame.previewImage ? (
              <div
                onClick={() =>
                  activeGame.liveUrl
                    ? handleLaunchInline(activeGame)
                    : window.open(activeGame.githubUrl, '_blank', 'noopener,noreferrer')
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activeGame.liveUrl
                      ? handleLaunchInline(activeGame)
                      : window.open(activeGame.githubUrl, '_blank', 'noopener,noreferrer');
                  }
                }}
                className="group relative aspect-video w-full max-h-full cursor-pointer overflow-hidden rounded-2xl border border-[#1E293B] bg-[#05070B] shadow-2xl transition-all duration-300 hover:border-[#F59E0B] hover:shadow-[0_0_32px_rgba(245,158,11,0.25)]"
              >
                <img
                  src={activeGame.previewImage}
                  alt={activeGame.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/25 to-transparent" />

                <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-md border border-amber-500/40 bg-[#090D16]/85 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#FDE68A] backdrop-blur-sm">
                    PLAYGROUND FLAGSHIP
                  </span>
                  <div className="flex items-center gap-1.5">
                    {activeGame.liveUrl && (
                      <span className="rounded-md bg-[#F59E0B] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#090D16] shadow">
                        LIVE
                      </span>
                    )}
                    <span className="rounded-md border border-white/20 bg-[#090D16]/85 px-2 py-0.5 font-mono text-[10px] font-bold text-[#F8FAFC] backdrop-blur-sm">
                      CODE
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#FDE68A]">
                      {String(activeGameIdx + 1).padStart(2, '0')}. {activeGame.title}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#CBD5E1]">{activeGame.tagline}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#F59E0B]/60 bg-[#090D16]/90 px-3 py-1.5 font-mono text-xs font-bold text-[#F59E0B] transition group-hover:bg-[#F59E0B] group-hover:text-[#090D16]">
                    <Play className="h-3 w-3 fill-current" />
                    <span>{activeGame.liveUrl ? (language === 'en' ? 'PLAY NOW' : 'CHƠI NGAY') : 'GITHUB'}</span>
                  </span>
                </div>
              </div>
            ) : (
              <LiveDioramaCard
                key={activeGame.id}
                indexLabel={String(activeGameIdx + 1).padStart(2, '0')}
                title={activeGame.title}
                subtitle={activeGame.tagline}
                sceneId={activeGame.id}
                accent="#F59E0B"
                badge="PLAYGROUND FLAGSHIP"
                liveUrl={activeGame.liveUrl}
                githubUrl={activeGame.githubUrl}
                heightClass="aspect-video w-full max-h-full"
                onClick={() =>
                  activeGame.liveUrl
                    ? handleLaunchInline(activeGame)
                    : window.open(activeGame.githubUrl, '_blank', 'noopener,noreferrer')
                }
              />
            )}
          </div>

          {/* Right (4 cols): Compact Details & 2x2 Even Action Grid */}
          <div className="flex min-h-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#1E293B] bg-[#131B2E] p-4 lg:col-span-4">
            {/* Carousel Switcher Bar — Scales cleanly for 4 to 50+ games */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#1E293B] pb-3">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <span className="shrink-0 font-mono text-xs font-bold text-[#F59E0B]">
                  {String(activeGameIdx + 1).padStart(2, '0')} / {String(ALL_GAMES.length).padStart(2, '0')}
                </span>
                <select
                  aria-label={language === 'en' ? 'Select game' : 'Chọn game'}
                  value={activeGameIdx}
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    setActiveGameIdx(idx);
                    sound.playBip(680 + idx * 30, 0.04);
                  }}
                  className="h-7 min-w-0 flex-1 max-w-[175px] cursor-pointer truncate rounded-lg border border-[#334155] bg-[#090D16] px-2 text-xs font-semibold text-[#F8FAFC] focus:border-[#F59E0B] focus:outline-none"
                >
                  {ALL_GAMES.map((g, idx) => (
                    <option key={g.id} value={idx} className="bg-[#090D16] text-[#F8FAFC]">
                      {String(idx + 1).padStart(2, '0')}. {g.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleRandomBoot}
                  title={language === 'en' ? 'Pick a random game and boot it now' : 'Chọn ngẫu nhiên và chơi ngay'}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300 transition hover:bg-emerald-500 hover:text-[#090D16]"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  <span>{language === 'en' ? 'Random' : 'Ngẫu nhiên'}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrevGame}
                  aria-label="Previous game"
                  className="rounded-lg border border-[#1E293B] bg-[#090D16] p-1.5 text-[#94A3B8] transition hover:border-[#F59E0B] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextGame}
                  aria-label="Next game"
                  className="rounded-lg border border-[#1E293B] bg-[#090D16] p-1.5 text-[#94A3B8] transition hover:border-[#F59E0B] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Game Details — Clean Top-Aligned Hierarchy */}
            <div className="flex min-h-0 flex-1 flex-col justify-start gap-3 overflow-y-auto py-3 pr-1">
              <div>
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="rounded-md border border-emerald-500/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-emerald-300">
                    {activeGame.liveUrl ? (language === 'en' ? 'LIVE IN PORTFOLIO' : 'CHƠI TRỰC TIẾP') : 'COMING SOON'}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase text-[#94A3B8]">
                    {activeGame.wing}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">{activeGame.title}</h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">{activeGame.tagline}</p>
              </div>

              {activeGame.synopsis && (
                <div className="rounded-xl border border-amber-500/25 bg-[#0B101B]/90 p-3">
                  <div className="mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F59E0B]">
                    {language === 'en' ? 'ABOUT THIS GAME' : 'GIỚI THIỆU & CỐT TRUYỆN'}
                  </div>
                  <p className="text-xs leading-relaxed text-[#E2E8F0]">{activeGame.synopsis}</p>
                </div>
              )}

              {activeGame.highlights?.length > 0 && (
                <div className="space-y-1.5 rounded-xl border border-[#1E293B] bg-[#0B101B]/65 p-3">
                  {activeGame.highlights.slice(0, 3).map((hl, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs leading-relaxed text-[#CBD5E1]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeGame.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FDE68A]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons — Even 2x2 Grid with Distinct Hover Highlights */}
            <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-[#1E293B] pt-3">
              {activeGame.liveUrl ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleLaunchInline(activeGame)}
                    className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#F59E0B] bg-[#F59E0B] px-3 text-xs font-bold text-[#090D16] transition hover:bg-[#FBBF24] hover:shadow-[0_0_16px_rgba(251,191,36,0.4)]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{language === 'en' ? 'Play Here' : 'Chơi Tại Đây'}</span>
                  </button>
                  <a
                    href={activeGame.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#334155] bg-[#0B101B] px-3 text-xs font-bold text-[#F8FAFC] transition hover:border-[#F59E0B] hover:bg-[#F59E0B]/15 hover:text-[#FDE68A]"
                  >
                    <span>{language === 'en' ? 'Play Full Page' : 'Mở Toàn Trang'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </>
              ) : (
                <div className="col-span-2 flex h-10 items-center justify-center rounded-xl border border-[#334155] bg-[#0B101B] px-3 text-xs font-semibold text-[#94A3B8]">
                  {language === 'en' ? 'Live Link Coming Soon' : 'Sắp Ra Mắt'}
                </div>
              )}
              {activeGame.githubUrl && (
                <a
                  href={activeGame.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#334155] bg-[#0B101B] px-3 text-xs font-bold text-[#F8FAFC] transition hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 hover:text-[#BAE6FD]"
                >
                  <GitBranch className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setTab('videos')}
                className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#334155] bg-[#0B101B] px-3 text-xs font-bold text-[#FDA4AF] transition hover:border-[#F43F5E] hover:bg-[#F43F5E] hover:text-white"
              >
                <Youtube className="h-3.5 w-3.5" />
                <span>{language === 'en' ? 'Gameplay Videos' : 'Video'}</span>
              </button>
            </div>
          </div>
        </div>
      ) : tab === 'videos' ? (
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 overflow-hidden lg:grid-cols-12">
          {/* Left (8 cols): Strict 16:9 Widescreen Player Container so thumbnails/video never crop */}
          <div className="flex min-h-0 flex-col justify-center overflow-hidden rounded-2xl border border-[#1E293B] bg-[#05070B] p-2 lg:col-span-8">
            <div className="mx-auto aspect-video w-full max-h-full overflow-hidden rounded-xl bg-black shadow-2xl">
              <iframe
                key={activeVideo.videoId}
                src={`https://www.youtube.com/embed/${activeVideo.videoId}?list=${PLAYGROUND_PLAYLIST_ID}&rel=0&modestbranding=1`}
                title={activeVideo.title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-2 flex shrink-0 items-center justify-between gap-2 px-1">
              <div className="min-w-0">
                <span className="mr-2 rounded border border-rose-500/35 bg-rose-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FDA4AF]">
                  {String(activeVideoIdx + 1).padStart(2, '0')} / {String(PLAYGROUND_PLAYLIST_VIDEOS.length).padStart(2, '0')}
                </span>
                <span className="truncate text-xs font-bold text-white">{activeVideo.title}</span>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.videoId}&list=${PLAYGROUND_PLAYLIST_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#1E293B] bg-[#131B2E] px-2.5 py-1 text-[11px] font-semibold text-[#F8FAFC] transition hover:border-[#F43F5E]"
              >
                <span>YouTube</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right (4 cols): Full Playlist Queue */}
          <div className="flex min-h-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#1E293B] bg-[#131B2E] p-3.5 lg:col-span-4">
            <div className="flex shrink-0 items-center justify-between border-b border-[#1E293B] pb-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-[#F43F5E]">
                <Youtube className="h-3 w-3" />
                <span>{PLAYGROUND_PLAYLIST_VIDEOS.length} VIDEOS · PLAYLIST</span>
              </div>
              <span className="text-[11px] font-semibold text-[#94A3B8]">16:9 HD</span>
            </div>

            <div className="my-2 flex-1 space-y-2 overflow-y-auto pr-1">
              {PLAYGROUND_PLAYLIST_VIDEOS.map((vid, idx) => {
                const isSelected = idx === activeVideoIdx;
                return (
                  <button
                    key={vid.videoId}
                    type="button"
                    onClick={() => {
                      sound.playBip(700 + idx * 40, 0.04);
                      setActiveVideoIdx(idx);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-xl border p-2 text-left transition ${
                      isSelected
                        ? 'border-[#F43F5E] bg-rose-500/15'
                        : 'border-[#1E293B] bg-[#090D16] hover:border-rose-500/45'
                    }`}
                  >
                    <div className="aspect-video w-24 shrink-0 overflow-hidden rounded-lg border border-[#1E293B] bg-black">
                      <img
                        src={`https://i.ytimg.com/vi/${vid.videoId}/mqdefault.jpg`}
                        alt={vid.gameLabel}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] font-bold text-[#F43F5E]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
                          {vid.gameLabel}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug text-[#F8FAFC]">
                        {vid.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <a
              href={`https://www.youtube.com/playlist?list=${PLAYGROUND_PLAYLIST_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F43F5E] px-4 py-2 text-xs font-bold text-white shadow-lg shadow-rose-500/25 transition hover:bg-[#E11D48]"
            >
              <Youtube className="h-4 w-4" />
              <span>{language === 'en' ? 'Open Full Playlist on YouTube' : 'Mở Toàn Bộ Playlist'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      ) : (
        <div className="min-h-0 flex-1 overflow-hidden">
          <ArcadeProjectZone onOpenCard={onOpenCard} language={language} />
        </div>
      )}
    </div>
  );
};
