import React, { useState } from 'react';
import { TradingCardItem } from '../../types/game';
import { QUEST_LOG_DATA, SKILL_TREE_DATA } from '../../constants/gameData';
import { sound } from '../../constants/soundEffects';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Clapperboard,
  Code2,
  Cpu,
  Film,
  Gamepad2,
  GitBranch,
  Globe2,
  GraduationCap,
  Megaphone,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { LiveDioramaCard } from '../common/LiveDioramaCard';
import certificatesData from '../../data/certificates.json';
import { getAiMenuButtonClass } from '../../utils/hudTokens';

interface CertificateItem {
  id: string;
  titleEn: string;
  titleVi: string;
  issuer: string;
  date: string;
  category: string;
  highlightEn: string;
  highlightVi: string;
  imagePath?: string;
  verifyUrl?: string;
}

const CERTIFICATES = certificatesData as CertificateItem[];

interface AcademyTowerZoneProps {
  onOpenCard?: (card: TradingCardItem) => void;
  language: 'en' | 'vi';
}

export const AcademyTowerZone: React.FC<AcademyTowerZoneProps> = ({
  onOpenCard: _onOpenCard,
  language
}) => {
  const [tab, setTab] = useState<'profile' | 'certificates' | 'skilltree'>('profile');
  const [selectedQuestId, setSelectedQuestId] = useState<string>(QUEST_LOG_DATA[0]?.id || 'quest-chuyen');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const summaryText = language === 'en'
    ? "Hello, I'm Hoang. With 6+ years in multimedia production, I automate end-to-end content pipelines (programmatic video rendering, AI voice synthesis, and multi-platform workflows) and create playable video games with AI—from narrative engines like Midnight Express and Football: Fantastic FCs to interactive WebGL and Canvas worlds."
    : "Xin chào, tôi là Hoàng. Với hơn 6 năm kinh nghiệm sản xuất đa phương tiện, tôi chuyên tự động hóa quy trình sản xuất nội dung trọn gói (render video lập trình, tổng hợp giọng nói AI, quy trình đa nền tảng) và sáng tạo game bằng AI—từ các tựa game cốt truyện như Midnight Express, Football: Fantastic FCs đến thế giới WebGL và Canvas tương tác.";

  const activeQuest = QUEST_LOG_DATA.find((q) => q.id === selectedQuestId) || QUEST_LOG_DATA[0];

  const getQuestIcon = (id: string) => {
    if (id.includes('chuyen')) return <Clapperboard className="h-4 w-4 text-[#F59E0B]" />;
    if (id.includes('deviation')) return <Sparkles className="h-4 w-4 text-[#22D3EE]" />;
    if (id.includes('duong')) return <Megaphone className="h-4 w-4 text-[#A855F7]" />;
    if (id.includes('avada')) return <Cpu className="h-4 w-4 text-[#34D399]" />;
    return <Film className="h-4 w-4 text-[#F43F5E]" />;
  };

  const tabs: Array<{ id: 'profile' | 'certificates' | 'skilltree'; icon: React.ReactNode; en: string; vi: string }> = [
    { id: 'profile', icon: <UserCheck className="h-3.5 w-3.5" />, en: 'About, Career & Education', vi: 'Giới thiệu, Sự nghiệp & Học vấn' },
    { id: 'certificates', icon: <ShieldCheck className="h-3.5 w-3.5" />, en: `Certificates (${CERTIFICATES.length})`, vi: `Chứng chỉ (${CERTIFICATES.length})` },
    { id: 'skilltree', icon: <GitBranch className="h-3.5 w-3.5" />, en: 'Skill Tree', vi: 'Kỹ năng' },
  ];

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      {/* Compact Header & 4-Tab Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] pb-2.5">
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-[#34D399]">
            <GraduationCap className="h-3 w-3" />
            {language === 'en' ? 'MA HONOURS · GRADE 1' : 'THẠC SĨ DCU · LOẠI GIỎI'}
          </div>
          <h2 className="text-lg font-extrabold text-white">
            {language === 'en' ? 'Career, Degrees & Certificates' : 'Sự Nghiệp, Học Vị & Chứng Chỉ'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#1E293B] bg-[#06090F] p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                sound.playBip(650, 0.04);
              }}
              className={getAiMenuButtonClass(
                tab === t.id,
                t.id === 'profile' ? 'emerald' : t.id === 'certificates' ? 'cyan' : 'violet'
              )}
            >
              {t.icon}
              <span>{language === 'en' ? t.en : t.vi}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Certificates 3x2 Zero-Scroll Bento Grid */}
      {tab === 'certificates' && (
        <div className="grid min-h-0 flex-1 grid-cols-1 content-start gap-3 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert, idx) => {
            const sceneMap: Record<string, string> = {
              'dcu-msc': 'cert-dcu',
              'ielts-academic': 'cert-ielts',
              'toeic-960': 'cert-toeic',
              'work-portfolio-doc': 'cert-doc',
              'video-showcase-drive': 'cert-reel',
              'chuyen-ai-media': 'cert-chuyen',
            };
            const sceneId = sceneMap[cert.id] || 'cert-dcu';
            return (
              <LiveDioramaCard
                key={cert.id}
                indexLabel={String(idx + 1).padStart(2, '0')}
                title={language === 'en' ? cert.titleEn : cert.titleVi}
                subtitle={`${cert.issuer} · ${cert.date}`}
                sceneId={sceneId}
                accent="#34D399"
                badge={cert.category}
                liveUrl={cert.verifyUrl}
                heightClass="h-28"
                onClick={() => {
                  sound.playBip(780, 0.05);
                  setSelectedCert(cert);
                }}
              />
            );
          })}
        </div>
      )}

      {/* Merged Tab 1: Intro About Me (First!) + Career Quests + Education */}
      {tab === 'profile' && activeQuest && (
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1">
          {/* 1. Hero Intro About Me Banner */}
          <div className="relative shrink-0 overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-[#0B1324] via-[#111C33] to-[#0D192B] p-4 shadow-lg">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3.5 min-w-0 flex-1">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/40 bg-[#090D16] shadow-[0_0_20px_rgba(52,211,153,0.2)]">
                  <Sparkles className="h-6 w-6 animate-pulse text-[#34D399]" />
                  <span className="absolute -right-1 -top-1 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#34D399]">
                      {language === 'en' ? 'ABOUT ME · CREATOR PROFILE' : 'GIỚI THIỆU · HỒ SƠ NHÀ SÁNG TẠO'}
                    </span>
                    <span className="rounded border border-[#1E293B] bg-[#090D16] px-1.5 py-0.5 font-mono text-[10px] text-[#CBD5E1]">
                      Cao Minh Hoang · MrLuke1618
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#E2E8F0]">{summaryText}</p>
                </div>
              </div>

              {/* Animated Quick-Stat Crest Pills */}
              <div className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4 lg:w-[420px] lg:grid-cols-2">
                {[
                  { icon: <Briefcase className="h-3.5 w-3.5 text-[#F59E0B]" />, val: '6+ Yrs', sub: language === 'en' ? 'Production' : 'Kinh nghiệm' },
                  { icon: <GraduationCap className="h-3.5 w-3.5 text-[#34D399]" />, val: 'DCU MSc', sub: language === 'en' ? 'Grade 1 Honours' : 'Thạc sĩ Loại Giỏi' },
                  { icon: <Gamepad2 className="h-3.5 w-3.5 text-[#22D3EE]" />, val: '4 Games', sub: language === 'en' ? 'Live in Arena' : 'Game Chơi Ngay' },
                  { icon: <Globe2 className="h-3.5 w-3.5 text-[#A855F7]" />, val: 'IELTS 7.5', sub: 'TOEIC 960' },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-xl border border-[#1E293B] bg-[#090D16]/85 px-2.5 py-1.5 transition hover:-translate-y-0.5 hover:border-emerald-400/50"
                  >
                    {stat.icon}
                    <div className="min-w-0">
                      <div className="truncate font-mono text-xs font-extrabold text-white">{stat.val}</div>
                      <div className="truncate text-[10px] text-[#94A3B8]">{stat.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Career Quests (Left) + Quest Details & Degrees (Right) */}
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-12">
            {/* Career Timeline List */}
            <div className="flex flex-col gap-2 lg:col-span-5">
              <div className="flex items-center gap-1.5 px-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#A78BFA]">
                <Award className="h-3.5 w-3.5" />
                <span>{language === 'en' ? 'CAREER QUESTS' : 'HÀNH TRÌNH SỰ NGHIỆP'}</span>
              </div>
              {QUEST_LOG_DATA.map((quest) => {
                const selected = quest.id === activeQuest.id;
                return (
                  <button
                    key={quest.id}
                    type="button"
                    onClick={() => {
                      setSelectedQuestId(quest.id);
                      sound.playTerminalClick();
                    }}
                    className={`group flex items-center gap-3 rounded-xl border p-2.5 text-left transition-all ${
                      selected
                        ? 'border-[#8B5CF6] bg-[#131B2E] shadow-[0_0_18px_rgba(139,92,246,0.18)]'
                        : 'border-[#1E293B] bg-[#0F172A]/70 hover:border-[#8B5CF6]/50 hover:bg-[#131B2E]/60'
                    }`}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#090D16] transition group-hover:scale-105">
                      {getQuestIcon(quest.id)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between text-[10px] text-[#94A3B8]">
                        <span>{language === 'en' ? quest.period : (quest.periodVi || quest.period)}</span>
                        <span className="font-mono font-bold text-[#A78BFA]">{quest.questRank}</span>
                      </div>
                      <div className="mt-0.5 line-clamp-1 text-xs font-bold text-[#F8FAFC]">
                        {language === 'en' ? quest.role : (quest.roleVi || quest.role)}
                      </div>
                      <div className="line-clamp-1 text-[11px] text-[#94A3B8]">{quest.company}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Active Quest Details + Merged Education Cards */}
            <div className="flex flex-col gap-3 lg:col-span-7">
              <div className="flex flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#131B2E] p-4">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#090D16]">
                        {getQuestIcon(activeQuest.id)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#A78BFA]">
                          <span>{language === 'en' ? activeQuest.period : (activeQuest.periodVi || activeQuest.period)}</span>
                          <span>·</span>
                          <span>{activeQuest.company}</span>
                        </div>
                        <h3 className="text-base font-extrabold text-white">
                          {language === 'en' ? activeQuest.role : (activeQuest.roleVi || activeQuest.role)}
                        </h3>
                      </div>
                    </div>
                    <span className="rounded-md border border-purple-500/35 bg-purple-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#C4B5FD]">
                      {activeQuest.questRank}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-[#CBD5E1]">
                    {language === 'en' ? activeQuest.summaryEn : activeQuest.summaryVi}
                  </p>

                  <div className="space-y-1 border-t border-[#1E293B] pt-2">
                    {activeQuest.achievements.slice(0, 4).map((ach, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#94A3B8]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                        <span>{language === 'en' ? ach : (activeQuest.achievementsVi?.[idx] || ach)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {activeQuest.lootLinks && (
                  <div className="mt-2.5 flex flex-wrap gap-2 border-t border-[#1E293B] pt-2.5">
                    {activeQuest.lootLinks.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1 text-[11px] font-semibold text-[#F8FAFC] transition hover:border-[#8B5CF6]"
                      >
                        <span>{link.name}</span>
                        <ArrowUpRight className="h-3 w-3 text-[#8B5CF6]" />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Merged Education Strip */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#131B2E] p-3.5 transition hover:border-[#F59E0B]/60">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#F59E0B]">
                        <GraduationCap className="h-3.5 w-3.5" />
                        {language === 'en' ? 'FIRST CLASS HONOURS (2:1)' : 'LOẠI GIỎI (2:1)'}
                      </span>
                      <span className="text-[10px] text-[#94A3B8]">Dublin, IE</span>
                    </div>
                    <h4 className="mt-1 text-xs font-extrabold text-white">
                      {language === 'en'
                        ? 'MSc Communication & Media Studies'
                        : 'Thạc sĩ Truyền thông & Đa phương tiện'}
                    </h4>
                    <p className="text-[11px] text-[#94A3B8]">Dublin City University (2024–2025)</p>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1 border-t border-[#1E293B] pt-2">
                    {[
                      { name: 'Sailboat WebGL', url: 'https://mrluke1618.github.io/Major-Project-WebGL' },
                      { name: 'Liberties Blog', url: 'https://minhhoangcaodcu.wordpress.com/2024/12/05/stories-of-the-liberties' },
                      { name: 'Unity App', url: 'https://www.youtube.com/watch?v=M3MkM_OE3Oc' },
                    ].map((proj, idx) => (
                      <a
                        key={idx}
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-[#1E293B] bg-[#090D16] px-2 py-0.5 text-[10px] text-[#F8FAFC] transition hover:border-[#F59E0B]"
                      >
                        <span>{proj.name}</span>
                        <ArrowUpRight className="h-2.5 w-2.5 text-[#F59E0B]" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#131B2E] p-3.5 transition hover:border-[#22D3EE]/60">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#22D3EE]">
                        <Code2 className="h-3.5 w-3.5" />
                        {language === 'en' ? 'GRADE: 8.29 / 10' : 'ĐIỂM: 8.29 / 10'}
                      </span>
                      <span className="text-[10px] text-[#94A3B8]">Hanoi, VN</span>
                    </div>
                    <h4 className="mt-1 text-xs font-extrabold text-white">
                      {language === 'en'
                        ? 'B.Tech Information Technology'
                        : 'Cử nhân Công nghệ Thông tin'}
                    </h4>
                    <p className="text-[11px] text-[#94A3B8]">PTIT Hanoi (2013–2018)</p>
                  </div>
                  <p className="mt-2 border-t border-[#1E293B] pt-2 text-[11px] leading-snug text-[#CBD5E1]">
                    {language === 'en'
                      ? 'Built interactive English grammar testing platforms with question banks & gamified feedback loops.'
                      : 'Xây dựng nền tảng luyện ngữ pháp tiếng Anh tương tác với cơ chế phản hồi gamify.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Skill Tree (4x3 Zero-Scroll Bento Grid) */}
      {tab === 'skilltree' && (
        <div className="grid min-h-0 flex-1 grid-cols-2 content-stretch gap-2.5 overflow-hidden lg:grid-cols-4">
          {SKILL_TREE_DATA.map((node) => (
            <div
              key={node.id}
              className="flex min-h-0 flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#131B2E] p-2.5 transition hover:border-[#8B5CF6]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="line-clamp-2 text-xs font-bold text-[#F8FAFC]">{node.name}</h4>
                  <span className="shrink-0 font-mono text-xs font-bold text-[#34D399]">{node.masteryPercent}%</span>
                </div>
                <div className="mt-0.5 text-[10px] font-medium text-[#8B5CF6]">
                  {language === 'en' ? node.level : node.levelVi}
                </div>
              </div>

              <div className="my-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#090D16]">
                <div
                  className="h-1.5 rounded-full bg-[#8B5CF6]"
                  style={{ width: `${node.masteryPercent}%` }}
                />
              </div>

              <p className="line-clamp-2 text-[11px] leading-snug text-[#94A3B8]">
                {language === 'en' ? node.descriptionEn : node.descriptionVi}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Certificate Zoom Lightbox */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-[#34D399]/60 bg-[#0B101B] p-6 text-[#F8FAFC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate"
              className="absolute right-4 top-4 rounded-lg border border-white/10 p-1.5 text-[#94A3B8] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="font-mono text-[11px] uppercase text-[#34D399]">{selectedCert.category} · {selectedCert.date}</div>
            <h4 className="mt-1 text-xl font-extrabold text-white">
              {language === 'en' ? selectedCert.titleEn : selectedCert.titleVi}
            </h4>
            <p className="text-xs text-[#94A3B8]">{selectedCert.issuer}</p>
            {selectedCert.imagePath ? (
              <img
                src={selectedCert.imagePath}
                alt={selectedCert.titleEn}
                className="mt-4 w-full rounded-xl border border-white/10 object-contain max-h-72"
              />
            ) : (
              <div className="mt-4 rounded-xl border border-[#34D399]/30 bg-[#131B2E] p-5 text-center">
                <Award className="mx-auto h-10 w-10 text-[#34D399]" />
                <p className="mt-2 text-xs text-[#CBD5E1]">
                  {language === 'en' ? selectedCert.highlightEn : selectedCert.highlightVi}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
