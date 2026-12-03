import React, { useRef, useState } from 'react';
import catalogRaw from '../../data/projects.json';
import { TradingCardItem } from '../../types/game';
import { sound } from '../../constants/soundEffects';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  GitBranch,
  Maximize2,
  Play,
  Sparkles,
} from 'lucide-react';

interface ArcadeProjectZoneProps {
  onOpenCard: (card: TradingCardItem) => void;
  language: 'en' | 'vi';
}

interface CatalogApp {
  id: string;
  wing: string;
  title: string;
  tagline: string;
  status: string;
  featured: boolean;
  tech: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl: string;
}

const ALL_WEB_APPS = (catalogRaw.projects as CatalogApp[]).filter((p) => p.wing !== 'ai-games');
const PAGE_SIZE = 4;

const WING_META: Record<
  string,
  { labelEn: string; labelVi: string; accent: string; badgeBg: string; borderHover: string }
> = {
  'creator-lab': {
    labelEn: 'CREATOR LAB',
    labelVi: 'PHÒNG LAB SÁNG TẠO',
    accent: '#38BDF8',
    badgeBg: 'border-sky-500/35 bg-sky-500/15 text-sky-300',
    borderHover: 'hover:border-[#38BDF8] hover:shadow-[0_0_24px_rgba(56,189,248,0.2)]',
  },
  'growth-ops': {
    labelEn: 'GROWTH & AI OPS',
    labelVi: 'TĂNG TRƯỞNG & AI',
    accent: '#F59E0B',
    badgeBg: 'border-amber-500/35 bg-amber-500/15 text-amber-300',
    borderHover: 'hover:border-[#F59E0B] hover:shadow-[0_0_24px_rgba(245,158,11,0.2)]',
  },
  'language-dojo': {
    labelEn: 'LANGUAGE DOJO',
    labelVi: 'ĐẤU TRƯỜNG NGÔN NGỮ',
    accent: '#A855F7',
    badgeBg: 'border-purple-500/35 bg-purple-500/15 text-purple-300',
    borderHover: 'hover:border-[#A855F7] hover:shadow-[0_0_24px_rgba(168,85,247,0.2)]',
  },
};

export const ArcadeProjectZone: React.FC<ArcadeProjectZoneProps> = ({ language }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'creator-lab' | 'growth-ops' | 'language-dojo'>('all');
  const [page, setPage] = useState(0);
  const [launchedApp, setLaunchedApp] = useState<CatalogApp | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const filteredApps = ALL_WEB_APPS.filter((app) => activeFilter === 'all' || app.wing === activeFilter);
  const totalPages = Math.max(1, Math.ceil(filteredApps.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const visibleApps = filteredApps.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const handleLaunchApp = (app: CatalogApp) => {
    if (!app.liveUrl) return;
    sound.playLevelUp();
    setLaunchedApp(app);
  };

  const handleToggleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col gap-2.5 overflow-hidden font-sans">
      {launchedApp && (
        <div ref={stageRef} className="fixed inset-0 z-[80] flex flex-col bg-[#030508]">
          <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-[#1E293B] bg-[#0B101B] px-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  sound.playBip(520, 0.04);
                  setLaunchedApp(null);
                }}
                className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#131B2E] px-2.5 text-xs font-bold text-[#F8FAFC] transition hover:border-[#8B5CF6] hover:text-[#C4B5FD]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{language === 'en' ? 'Back to Web Apps' : 'Quay lại'}</span>
              </button>
              <span className="text-sm font-extrabold text-white">{launchedApp.title}</span>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-purple-500/35 bg-purple-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-purple-300">
                <Sparkles className="h-3 w-3" />
                <span>{language === 'en' ? 'GAMIFIED APP SANDBOX' : 'CHẠY TRỰC TIẾP'}</span>
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {launchedApp.githubUrl && (
                <a
                  href={launchedApp.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#131B2E] px-2.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#38BDF8]"
                >
                  <GitBranch className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
              )}
              <button
                type="button"
                onClick={handleToggleFullscreen}
                className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#131B2E] px-2.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#8B5CF6]"
              >
                <Maximize2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                <span className="hidden sm:inline">{language === 'en' ? 'Fullscreen' : 'Toàn màn hình'}</span>
              </button>
              <a
                href={launchedApp.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-[#8B5CF6] px-2.5 text-xs font-bold text-white transition hover:bg-[#7C3AED]"
              >
                <span>{language === 'en' ? 'New Tab' : 'Tab mới'}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center bg-[#030508] p-1 sm:p-2">
            <div className="aspect-video h-full max-h-full w-auto max-w-full overflow-hidden rounded-lg border border-[#1E293B] bg-black shadow-2xl">
              <iframe
                src={launchedApp.liveUrl}
                title={launchedApp.title}
                className="h-full w-full border-0"
                allow="autoplay; fullscreen; microphone; clipboard-read; clipboard-write"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* Toolbar: Gamified Web Apps Header + Wing Filters + Pagination */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] pb-2">
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-purple-500/35 bg-purple-500/15 px-3 py-1.5 font-mono text-[11px] font-bold text-[#C4B5FD]">
            <Cpu className="h-3.5 w-3.5" />
            <span>{language === 'en' ? `GAMIFIED WEB APPS (${ALL_WEB_APPS.length})` : `ỨNG DỤNG WEB (${ALL_WEB_APPS.length})`}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', labelEn: `All (${ALL_WEB_APPS.length})`, labelVi: `Tất cả (${ALL_WEB_APPS.length})` },
            { id: 'creator-lab', labelEn: 'Creator Lab', labelVi: 'Creator Lab' },
            { id: 'growth-ops', labelEn: 'Growth & AI', labelVi: 'Growth & AI' },
            { id: 'language-dojo', labelEn: 'Language Dojo', labelVi: 'Language Dojo' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveFilter(t.id as typeof activeFilter);
                setPage(0);
                sound.playBip(620, 0.04);
              }}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                activeFilter === t.id
                  ? 'border-[#8B5CF6] bg-[#8B5CF6]/25 font-bold text-white'
                  : 'border-[#1E293B] bg-[#131B2E] text-[#94A3B8] hover:border-[#8B5CF6]/50 hover:text-white'
              }`}
            >
              {language === 'en' ? t.labelEn : t.labelVi}
            </button>
          ))}

          {totalPages > 1 && (
            <div className="ml-1 flex items-center gap-1 border-l border-[#1E293B] pl-2">
              <button
                type="button"
                disabled={safePage === 0}
                onClick={() => {
                  setPage((p) => Math.max(0, p - 1));
                  sound.playBip(560, 0.04);
                }}
                aria-label="Previous page"
                className="rounded-lg border border-[#1E293B] bg-[#131B2E] p-1 text-[#94A3B8] transition hover:border-[#8B5CF6] hover:text-white disabled:opacity-35"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-[11px] font-bold text-[#CBD5E1]">
                {safePage + 1} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages - 1}
                onClick={() => {
                  setPage((p) => Math.min(totalPages - 1, p + 1));
                  sound.playBip(640, 0.04);
                }}
                aria-label="Next page"
                className="rounded-lg border border-[#1E293B] bg-[#131B2E] p-1 text-[#94A3B8] transition hover:border-[#8B5CF6] hover:text-white disabled:opacity-35"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Gamified Web App Cards — Full-Height 2x2 Grid */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3.5 overflow-y-auto pr-1 md:grid-cols-2 md:grid-rows-2">
        {visibleApps.map((app, idx) => {
          const meta = WING_META[app.wing] || WING_META['creator-lab'];
          const levelNum = String(safePage * PAGE_SIZE + idx + 1).padStart(2, '0');
          const hasLive = Boolean(app.liveUrl);

          return (
            <div
              key={app.id}
              className={`group flex h-full flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5 shadow-lg transition-all duration-200 hover:-translate-y-0.5 ${meta.borderHover}`}
            >
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className={`rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-bold ${meta.badgeBg}`}>
                    APP {levelNum} · {language === 'en' ? meta.labelEn : meta.labelVi}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase text-[#94A3B8]">
                    {hasLive ? 'LIVE DEMO' : 'OPEN SOURCE'}
                  </span>
                </div>

                <h4 className="text-base sm:text-lg font-extrabold text-white transition group-hover:text-[#FDE68A]">
                  {app.title}
                </h4>

                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">{app.tagline}</p>

                {app.highlights?.length > 0 && (
                  <div className="mt-2.5 space-y-1">
                    {app.highlights.slice(0, 2).map((hl, i) => (
                      <p key={i} className="text-xs leading-snug text-[#94A3B8]">
                        • {hl}
                      </p>
                    ))}
                  </div>
                )}

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {app.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[#1E293B] bg-[#090D16] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#1E293B] pt-3">
                {hasLive ? (
                  <button
                    type="button"
                    onClick={() => handleLaunchApp(app)}
                    className="flex h-8 items-center justify-center gap-1 rounded-lg bg-[#8B5CF6] px-2.5 text-xs font-bold text-white transition hover:bg-[#A78BFA] hover:text-[#090D16]"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>{language === 'en' ? 'Play / Run' : 'Chạy App'}</span>
                  </button>
                ) : (
                  <a
                    href={app.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-8 items-center justify-center gap-1 rounded-lg border border-[#334155] bg-[#090D16] px-2.5 text-xs font-bold text-[#CBD5E1] transition hover:border-[#38BDF8] hover:text-white"
                  >
                    <span>{language === 'en' ? 'View Code' : 'Xem Code'}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}

                {app.githubUrl ? (
                  <a
                    href={app.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-8 items-center justify-center gap-1 rounded-lg border border-[#334155] bg-[#090D16] px-2.5 text-xs font-bold text-[#F8FAFC] transition hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 hover:text-[#BAE6FD]"
                  >
                    <GitBranch className="h-3 w-3 text-[#38BDF8]" />
                    <span>GitHub</span>
                  </a>
                ) : (
                  <a
                    href={app.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-8 items-center justify-center gap-1 rounded-lg border border-[#334155] bg-[#090D16] px-2.5 text-xs font-bold text-[#F8FAFC] transition hover:border-[#8B5CF6]"
                  >
                    <span>{language === 'en' ? 'New Tab' : 'Tab Mới'}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
