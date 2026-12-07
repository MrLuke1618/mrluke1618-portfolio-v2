import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Cpu, ExternalLink, Github, Globe, Maximize2, Play, X } from 'lucide-react';
import catalogRaw from '../../data/projects.json';
import { LiveDioramaCard } from '../common/LiveDioramaCard';
import { isTrustedEcosystemOrigin } from '../../utils/ecosystemXp';

interface AIProjectsLabZoneProps {
  language: 'en' | 'vi';
}

interface CatalogProject {
  id: string;
  wing: string;
  pipeline?: 'A' | 'B' | 'C';
  pipelineStep?: string;
  title: string;
  tagline: string;
  synopsis?: string;
  status: string;
  featured: boolean;
  tech: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl: string;
  cloudflareUrl?: string;
}

const APP_WINGS = [
  { id: 'all', labelEn: 'All AI Apps', labelVi: 'Tất cả App AI', accent: '#2DD4BF' },
  { id: 'pipeline-a', labelEn: 'Pipeline A (5 Steps)', labelVi: 'Pipeline A (5 Bước)', accent: '#F59E0B' },
  { id: 'creator-lab', labelEn: 'Creator Lab', labelVi: 'Creator Lab', accent: '#2DD4BF' },
  { id: 'growth-ops', labelEn: 'Growth Ops', labelVi: 'Growth Ops', accent: '#34D399' },
  { id: 'language-dojo', labelEn: 'Language & Kokoro', labelVi: 'Language & Kokoro', accent: '#818CF8' },
] as const;

const LAB_PROJECTS = (catalogRaw.projects as CatalogProject[]).filter((p) => p.wing !== 'ai-games');

export const AIProjectsLabZone: React.FC<AIProjectsLabZoneProps> = ({ language }) => {
  const [filter, setFilter] = useState<'all' | 'pipeline-a' | 'creator-lab' | 'growth-ops' | 'language-dojo'>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [launchingApp, setLaunchingApp] = useState<CatalogProject | null>(null);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);

  const shown =
    filter === 'all'
      ? LAB_PROJECTS
      : filter === 'pipeline-a'
        ? LAB_PROJECTS.filter((p) => p.pipeline === 'A')
        : LAB_PROJECTS.filter((p) => p.wing === filter);
  const safeIdx = Math.min(activeIdx, Math.max(0, shown.length - 1));
  const activeProj = shown[safeIdx] || shown[0];

  const accent =
    activeProj?.wing === 'creator-lab'
      ? '#2DD4BF'
      : activeProj?.wing === 'growth-ops'
        ? '#34D399'
        : '#818CF8';
  const embedUrl = activeProj?.liveUrl || activeProj?.cloudflareUrl || '';

  useEffect(() => {
    if (!launchingApp) return;
    const exitApp = () => {
      setLaunchingApp(null);
      if (document.pointerLockElement) {
        try { document.exitPointerLock?.(); } catch {}
      }
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'F10') {
        e.preventDefault();
        e.stopPropagation();
        exitApp();
      }
    };
    window.addEventListener('keydown', handleKey, { capture: true });
    return () => {
      window.removeEventListener('keydown', handleKey, { capture: true });
    };
  }, [launchingApp]);

  const handleLaunchFullscreen = (proj: CatalogProject) => {
    const url = proj.liveUrl || proj.cloudflareUrl;
    if (!url) {
      window.open(proj.githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setLaunchingApp(proj);
    window.setTimeout(() => {
      const el = stageContainerRef.current;
      if (el && !document.fullscreenElement) {
        el.requestFullscreen?.().catch(() => {});
      }
    }, 30);
  };

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] pb-2.5">
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/15 px-2.5 py-1 font-mono text-[11px] font-bold text-[#2DD4BF]">
            <Cpu className="h-3.5 w-3.5" />
            {language === 'en' ? 'AI PROJECTS LAB' : 'PHÒNG LAB AI'}
          </div>
          <h2 className="text-lg font-extrabold text-white">
            {language === 'en'
              ? `GitHub AI Apps (${shown.length})`
              : `Kho App AI (${shown.length})`}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1">
            {APP_WINGS.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  setFilter(w.id);
                  setActiveIdx(0);
                }}
                className="rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition"
                style={{
                  borderColor: filter === w.id ? w.accent : '#1E293B',
                  backgroundColor: filter === w.id ? `${w.accent}22` : '#090D16',
                  color: filter === w.id ? '#FFFFFF' : '#94A3B8',
                }}
              >
                {language === 'en' ? w.labelEn : w.labelVi}
              </button>
            ))}
          </div>
        </div>
      </div>

      {launchingApp && (launchingApp.liveUrl || launchingApp.cloudflareUrl) && typeof document !== 'undefined' && createPortal(
        <div
          ref={stageContainerRef}
          data-playing-app="true"
          className="fixed inset-0 z-[120] bg-black"
        >
          <iframe
            src={launchingApp.liveUrl || launchingApp.cloudflareUrl}
            title={launchingApp.title}
            className="h-full w-full border-0"
            allow="autoplay; fullscreen; gamepad; clipboard-read; clipboard-write; microphone"
            allowFullScreen
          />
          <button
            type="button"
            onClick={() => {
              setLaunchingApp(null);
              if (document.fullscreenElement) {
                document.exitFullscreen?.().catch(() => {});
              }
            }}
            className="fixed right-4 top-4 z-[130] inline-flex items-center gap-1.5 rounded-xl border border-[#2DD4BF]/60 bg-[#05070B]/90 px-3 py-1.5 font-mono text-xs font-bold text-[#2DD4BF] shadow-xl backdrop-blur-md transition hover:bg-[#2DD4BF] hover:text-[#05070B]"
          >
            <X className="h-3.5 w-3.5" />
            <span>{language === 'en' ? 'Exit [F10]' : 'Thoát [F10]'}</span>
          </button>
        </div>,
        document.body
      )}

      {activeProj && (
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden lg:grid-cols-12">
          {/* Left (8 cols): True 16:9 Live Preview Stage (Click to Launch Fullscreen) */}
          <div className="flex min-h-0 flex-col justify-center overflow-hidden lg:col-span-8">
            <div className="relative flex aspect-video w-full max-h-full flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#05070B] shadow-2xl transition-all hover:border-[#2DD4BF]/70">
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#1E293B] bg-[#090D16] px-3.5 py-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="rounded px-2 py-0.5 font-mono text-[11px] font-bold uppercase"
                    style={{ backgroundColor: `${accent}22`, color: accent }}
                  >
                    {activeProj.wing}
                  </span>
                  <span className="truncate font-mono text-xs text-[#94A3B8]">
                    {embedUrl || activeProj.githubUrl}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="hidden sm:inline-block rounded-md border border-sky-400/40 bg-[#05070B] px-2 py-0.5 font-mono text-[10px] font-bold text-sky-200">
                    {language === 'en' ? '[F10] EXIT' : '[F10] THOÁT'}
                  </span>
                  {embedUrl && (
                    <button
                      type="button"
                      onClick={() => handleLaunchFullscreen(activeProj)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-extrabold text-[#05070B] shadow transition hover:brightness-110"
                      style={{ backgroundColor: accent }}
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>{language === 'en' ? 'LIVE TEST' : 'CHẠY THỬ'}</span>
                    </button>
                  )}
                </div>
              </div>

              <div
                role="button"
                tabIndex={0}
                onClick={() => handleLaunchFullscreen(activeProj)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleLaunchFullscreen(activeProj);
                  }
                }}
                className="group relative min-h-0 flex-1 cursor-pointer overflow-hidden bg-[#05070B]"
              >
                <LiveDioramaCard
                  key={activeProj.id}
                  indexLabel={String(safeIdx + 1).padStart(2, '0')}
                  title={activeProj.title}
                  subtitle={activeProj.tagline}
                  sceneId={activeProj.id}
                  accent={accent}
                  badge={activeProj.wing}
                  pipeline={activeProj.pipeline}
                  liveUrl={activeProj.liveUrl}
                  cloudflareUrl={activeProj.cloudflareUrl}
                  githubUrl={activeProj.githubUrl}
                  heightClass="h-full w-full"
                />
                <div className="pointer-events-none absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-lg border border-[#2DD4BF]/60 bg-[#090D16]/90 px-3 py-1.5 font-mono text-xs font-bold text-[#2DD4BF] shadow-lg transition group-hover:bg-[#2DD4BF] group-hover:text-[#05070B]">
                  <Play className="h-3 w-3 fill-current" />
                  <span>{embedUrl ? (language === 'en' ? 'LAUNCH FULLSCREEN' : 'MỞ TOÀN MÀN HÌNH') : 'GITHUB'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right (4 cols): 1-App-at-a-Time Carousel Details */}
          <div className="flex min-h-0 flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#131B2E] p-4 lg:col-span-4">
            <div className="space-y-3">
              {/* Carousel Controls */}
              <div className="flex items-center justify-between gap-2 border-b border-[#1E293B] pb-2.5">
                <span className="font-mono text-xs font-bold" style={{ color: accent }}>
                  {String(safeIdx + 1).padStart(2, '0')} / {String(shown.length).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveIdx((i) => (i - 1 + shown.length) % shown.length)}
                    aria-label="Previous AI app"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1 text-xs font-bold text-[#CBD5E1] transition hover:border-[#2DD4BF] hover:text-white"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>{language === 'en' ? 'Prev' : 'Trước'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIdx((i) => (i + 1) % shown.length)}
                    aria-label="Next AI app"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1 text-xs font-bold text-[#CBD5E1] transition hover:border-[#2DD4BF] hover:text-white"
                  >
                    <span>{language === 'en' ? 'Next' : 'Sau'}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div>
                {activeProj.pipelineStep ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1.5">
                    {activeProj.pipelineStep}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1E293B] bg-[#090D16] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1.5">
                    {activeProj.wing.replace('-', ' ')}
                  </span>
                )}
                <h3 className="text-xl font-extrabold text-white leading-tight">
                  {activeProj.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#CBD5E1] leading-snug">
                  {activeProj.tagline}
                </p>
              </div>

              {activeProj.highlights && activeProj.highlights.length > 0 && (
                <ul className="space-y-1.5 rounded-xl border border-[#1E293B] bg-[#090D16] p-3">
                  {activeProj.highlights.slice(0, 3).map((hl, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-[#CBD5E1]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-1.5">
                {activeProj.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-[#1E293B] bg-[#090D16] px-2 py-0.5 font-mono text-[11px] text-[#CBD5E1]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-3 border-t border-[#1E293B]">
              {embedUrl && (
                <a
                  href={embedUrl}
                  target="_blank"
                  rel={isTrustedEcosystemOrigin(embedUrl) ? undefined : 'noopener noreferrer'}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-[#05070B] transition hover:brightness-110"
                  style={{ backgroundColor: accent }}
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{language === 'en' ? 'Open Full Page' : 'Mở Toàn Trang'}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {activeProj.githubUrl && (
                <a
                  href={activeProj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#334155] bg-[#090D16] px-3 py-2 text-xs font-bold text-[#F8FAFC] transition hover:border-[#2DD4BF]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
