import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Cpu, ExternalLink, Github, Globe, Monitor } from 'lucide-react';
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
  { id: 'creator-lab', labelEn: 'Creator Lab', labelVi: 'Creator Lab', accent: '#2DD4BF' },
  { id: 'growth-ops', labelEn: 'Growth Ops', labelVi: 'Growth Ops', accent: '#34D399' },
  { id: 'language-dojo', labelEn: 'Language Dojo', labelVi: 'Language Dojo', accent: '#818CF8' },
] as const;

const LAB_PROJECTS = (catalogRaw.projects as CatalogProject[]).filter((p) => p.wing !== 'ai-games');

export const AIProjectsLabZone: React.FC<AIProjectsLabZoneProps> = ({ language }) => {
  const [filter, setFilter] = useState<'all' | 'creator-lab' | 'growth-ops' | 'language-dojo'>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'live' | 'diorama'>('live');

  const shown = filter === 'all' ? LAB_PROJECTS : LAB_PROJECTS.filter((p) => p.wing === filter);
  const safeIdx = Math.min(activeIdx, Math.max(0, shown.length - 1));
  const activeProj = shown[safeIdx] || shown[0];

  const accent =
    activeProj?.wing === 'creator-lab'
      ? '#2DD4BF'
      : activeProj?.wing === 'growth-ops'
        ? '#34D399'
        : '#818CF8';
  const embedUrl = activeProj?.liveUrl || activeProj?.cloudflareUrl || '';
  const showLiveIframe = viewMode === 'live' && Boolean(embedUrl);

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

      {activeProj && (
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden lg:grid-cols-12">
          {/* Left (8 cols): Live GitHub Page Preview Iframe OR 2.5D Diorama */}
          <div className="flex min-h-0 flex-col justify-center overflow-hidden lg:col-span-8">
            <div className="relative flex h-full min-h-0 w-full flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#05070B] shadow-2xl">
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#1E293B] bg-[#090D16] px-3 py-2">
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

                {embedUrl && (
                  <div className="flex shrink-0 items-center gap-1 rounded-lg border border-[#1E293B] bg-[#05070B] p-0.5">
                    <button
                      type="button"
                      onClick={() => setViewMode('live')}
                      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] font-bold transition ${
                        viewMode === 'live'
                          ? 'bg-[#2DD4BF] text-[#05070B]'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      <Monitor className="h-3 w-3" />
                      <span>LIVE PREVIEW</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('diorama')}
                      className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold transition ${
                        viewMode === 'diorama'
                          ? 'bg-[#2DD4BF] text-[#05070B]'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      2.5D STAGE
                    </button>
                  </div>
                )}
              </div>

              <div className="relative min-h-0 flex-1 bg-[#05070B]">
                {showLiveIframe ? (
                  <iframe
                    key={activeProj.id}
                    src={embedUrl}
                    title={activeProj.title}
                    className="h-full w-full border-0 bg-[#05070B]"
                    loading="lazy"
                    allow="clipboard-read; clipboard-write; microphone"
                  />
                ) : (
                  <div className="h-full w-full p-2">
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
                      heightClass="h-full"
                    />
                  </div>
                )}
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
                <h3 className="text-xl font-extrabold text-white leading-tight">
                  {activeProj.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#94A3B8] leading-snug">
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
