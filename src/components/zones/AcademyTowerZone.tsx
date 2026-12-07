import React, { useState } from 'react';
import { TradingCardItem } from '../../types/game';
import { QUEST_LOG_DATA, SKILL_TREE_DATA } from '../../constants/gameData';
import { sound } from '../../constants/soundEffects';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Code2,
  Cpu,
  ExternalLink,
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
  const [skillIdx, setSkillIdx] = useState<number>(0);
  const [certIdx, setCertIdx] = useState<number>(0);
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

      {/* Tab 1: Certificates 1-at-a-Time Live Preview Carousel */}
      {tab === 'certificates' && (() => {
        const safeCertIdx = Math.min(certIdx, Math.max(0, CERTIFICATES.length - 1));
        const cert = CERTIFICATES[safeCertIdx] || CERTIFICATES[0];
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
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden lg:grid-cols-12">
            {/* Left (7 cols): Single Live 2.5D Preview Panel */}
            <div className="flex min-h-0 flex-col justify-center lg:col-span-7">
              <LiveDioramaCard
                key={cert.id}
                indexLabel={String(safeCertIdx + 1).padStart(2, '0')}
                title={language === 'en' ? cert.titleEn : cert.titleVi}
                subtitle={`${cert.issuer} · ${cert.date}`}
                sceneId={sceneId}
                accent="#34D399"
                badge={cert.category}
                liveUrl={cert.verifyUrl}
                heightClass="aspect-video w-full max-h-full"
                onClick={() => {
                  sound.playBip(780, 0.05);
                  setSelectedCert(cert);
                }}
              />
            </div>

            {/* Right (5 cols): Certificate Details & Carousel Controls */}
            <div className="flex min-h-0 flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#131B2E] p-4 lg:col-span-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 border-b border-[#1E293B] pb-3">
                  <span className="font-mono text-xs font-bold text-[#34D399]">
                    {String(safeCertIdx + 1).padStart(2, '0')} / {String(CERTIFICATES.length).padStart(2, '0')} · {cert.category.toUpperCase()}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setCertIdx((i) => (i - 1 + CERTIFICATES.length) % CERTIFICATES.length);
                        sound.playBip(620, 0.04);
                      }}
                      aria-label="Previous certificate"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1.5 text-xs font-bold text-[#CBD5E1] transition hover:border-[#34D399] hover:text-white"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>{language === 'en' ? 'Prev' : 'Trước'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCertIdx((i) => (i + 1) % CERTIFICATES.length);
                        sound.playBip(680, 0.04);
                      }}
                      aria-label="Next certificate"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1.5 text-xs font-bold text-[#CBD5E1] transition hover:border-[#34D399] hover:text-white"
                    >
                      <span>{language === 'en' ? 'Next' : 'Sau'}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <div className="font-mono text-xs font-semibold text-[#34D399]">
                    {cert.issuer} · {cert.date}
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold text-white leading-snug">
                    {language === 'en' ? cert.titleEn : cert.titleVi}
                  </h3>
                </div>

                <div className="rounded-xl border border-[#1E293B] bg-[#090D16] p-3.5">
                  <p className="text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
                    {language === 'en' ? cert.highlightEn : cert.highlightVi}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  {CERTIFICATES.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      aria-label={c.titleEn}
                      onClick={() => {
                        setCertIdx(idx);
                        sound.playBip(660 + idx * 15, 0.03);
                      }}
                      className={`h-2 flex-1 rounded-full transition-all ${
                        idx === safeCertIdx ? 'bg-[#34D399]' : 'bg-[#090D16] hover:bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-[#1E293B]">
                <button
                  type="button"
                  onClick={() => {
                    sound.playBip(780, 0.05);
                    setSelectedCert(cert);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#34D399] px-3 py-2 text-xs font-bold text-[#05070B] transition hover:brightness-110"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{language === 'en' ? 'Inspect Credential' : 'Xem Chứng Chỉ'}</span>
                </button>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#334155] bg-[#090D16] px-3 py-2 text-xs font-bold text-[#F8FAFC] transition hover:border-[#34D399]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{language === 'en' ? 'Verify' : 'Xác Minh'}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Merged Tab 1: Left = Work Experience Carousel (1 at a time, no ranks) | Right = Static Education & About (Zero Scrollbars) */}
      {tab === 'profile' && activeQuest && (
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3.5 overflow-hidden lg:grid-cols-12">
          {/* LEFT (7 cols): Work Experience Carousel (Prioritising Latest Role 01/10, Zero A/S Ranks) */}
          <div className="flex min-h-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#1E293B] bg-[#131B2E] p-4 sm:p-5 lg:col-span-7">
            {/* Carousel Switcher Bar */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#1E293B] pb-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-purple-500/35 bg-purple-500/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#C4B5FD]">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>{language === 'en' ? 'WORK EXPERIENCE' : 'KINH NGHIỆM LÀM VIỆC'}</span>
                </span>
                <span className="font-mono text-xs font-bold text-[#A78BFA]">
                  {String(QUEST_LOG_DATA.findIndex((q) => q.id === activeQuest.id) + 1).padStart(2, '0')} / {String(QUEST_LOG_DATA.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const idx = QUEST_LOG_DATA.findIndex((q) => q.id === activeQuest.id);
                    const prev = (idx - 1 + QUEST_LOG_DATA.length) % QUEST_LOG_DATA.length;
                    setSelectedQuestId(QUEST_LOG_DATA[prev].id);
                    sound.playBip(620, 0.04);
                  }}
                  aria-label="Previous work experience"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1.5 text-xs font-bold text-[#CBD5E1] transition hover:border-[#8B5CF6] hover:text-white"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>{language === 'en' ? 'Prev' : 'Trước'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = QUEST_LOG_DATA.findIndex((q) => q.id === activeQuest.id);
                    const next = (idx + 1) % QUEST_LOG_DATA.length;
                    setSelectedQuestId(QUEST_LOG_DATA[next].id);
                    sound.playBip(680, 0.04);
                  }}
                  aria-label="Next work experience"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1.5 text-xs font-bold text-[#CBD5E1] transition hover:border-[#8B5CF6] hover:text-white"
                >
                  <span>{language === 'en' ? 'Next' : 'Sau'}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Active Role Content (No Scrollbars, Context-Aware Live Stick-Figure Stage) */}
            <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5 py-2.5">
              {(() => {
                const qid = activeQuest.id.toLowerCase();
                const questScene = qid.includes('youtube') || qid.includes('studio')
                  ? 'vault-editing'
                  : qid.includes('chuyen')
                    ? 'cert-chuyen'
                    : qid.includes('deviation')
                      ? 'vault-veo3'
                      : qid.includes('duong')
                        ? 'content-compass'
                        : qid.includes('avada')
                          ? 'shopify-growth-video-idea-generator-v2'
                          : qid.includes('lotus')
                            ? 'cert-reel'
                            : qid.includes('crypto') || qid.includes('tb')
                              ? 'vault-reel'
                              : 'ship-portfolio';
                return (
                  <LiveDioramaCard
                    key={activeQuest.id}
                    indexLabel={String(QUEST_LOG_DATA.findIndex((q) => q.id === activeQuest.id) + 1).padStart(2, '0')}
                    title={language === 'en' ? activeQuest.role : (activeQuest.roleVi || activeQuest.role)}
                    subtitle={activeQuest.company}
                    sceneId={questScene}
                    accent="#8B5CF6"
                    badge={language === 'en' ? activeQuest.period : (activeQuest.periodVi || activeQuest.period)}
                    heightClass="h-32"
                  />
                );
              })()}

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#090D16]">
                  {getQuestIcon(activeQuest.id)}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-[#A78BFA]">
                    <span>{language === 'en' ? activeQuest.period : (activeQuest.periodVi || activeQuest.period)}</span>
                    <span>·</span>
                    <span className="text-[#CBD5E1]">{activeQuest.company}</span>
                  </div>
                  <h3 className="mt-0.5 text-base sm:text-lg font-extrabold tracking-tight text-white">
                    {language === 'en' ? activeQuest.role : (activeQuest.roleVi || activeQuest.role)}
                  </h3>
                </div>
              </div>

              <div className="rounded-xl border border-[#1E293B] bg-[#0B101B]/90 p-3">
                <p className="text-xs leading-relaxed text-[#E2E8F0]">
                  {language === 'en' ? activeQuest.summaryEn : activeQuest.summaryVi}
                </p>
              </div>

              <div className="space-y-1">
                {activeQuest.achievements.slice(0, 3).map((ach, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[11px] leading-snug text-[#CBD5E1]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                    <span>{language === 'en' ? ach : (activeQuest.achievementsVi?.[idx] || ach)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#1E293B] pt-3">
              <div className="flex flex-wrap gap-2">
                {activeQuest.lootLinks?.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#090D16] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#8B5CF6]"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  </a>
                ))}
              </div>
              <span className="font-mono text-[10px] text-[#94A3B8]">
                {language === 'en' ? 'Sorted Latest → Earliest' : 'Mới nhất → Cũ nhất'}
              </span>
            </div>
          </div>

          {/* RIGHT (5 cols): Static Education, About Me & Credentials */}
          <div className="flex min-h-0 flex-col justify-between gap-2.5 overflow-hidden lg:col-span-5">
            {/* Compact About Me Card */}
            <div className="rounded-2xl border border-emerald-500/30 bg-[#0B1324] p-3.5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#34D399]" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#34D399]">
                  {language === 'en' ? 'ABOUT ME · CAO MINH HOÀNG' : 'GIỚI THIỆU · CAO MINH HOÀNG'}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#E2E8F0]">{summaryText}</p>
            </div>

            {/* Education 1: DCU MSc */}
            <div className="flex flex-1 flex-col justify-between gap-2 rounded-2xl border border-[#1E293B] bg-[#131B2E] p-3 transition hover:border-[#F59E0B]/60">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#F59E0B]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {language === 'en' ? 'FIRST CLASS HONOURS (2:1)' : 'LOẠI GIỎI (2:1)'}
                  </span>
                  <span className="text-[10px] text-[#94A3B8]">Dublin, IE · 2024–2025</span>
                </div>
                <h4 className="mt-0.5 text-sm font-extrabold text-white">
                  {language === 'en'
                    ? 'MSc Communication & Media Studies'
                    : 'Thạc sĩ Truyền thông & Đa phương tiện'}
                </h4>
                <p className="text-xs text-[#94A3B8]">Dublin City University (DCU)</p>
              </div>
              <LiveDioramaCard
                indexLabel="MSc"
                title="DCU Honours"
                subtitle="Dublin, IE · 2024–2025"
                sceneId="cert-dcu"
                accent="#F59E0B"
                badge="ACADEMIC"
                heightClass="h-24"
              />
              <div className="flex flex-wrap gap-1.5 border-t border-[#1E293B] pt-1.5">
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
                    className="inline-flex items-center gap-1 rounded border border-[#1E293B] bg-[#090D16] px-2 py-0.5 text-[10px] font-semibold text-[#F8FAFC] transition hover:border-[#F59E0B]"
                  >
                    <span>{proj.name}</span>
                    <ArrowUpRight className="h-2.5 w-2.5 text-[#F59E0B]" />
                  </a>
                ))}
              </div>
            </div>

            {/* Education 2: PTIT B.Tech + IELTS/TOEIC */}
            <div className="flex flex-1 flex-col justify-between gap-2 rounded-2xl border border-[#1E293B] bg-[#131B2E] p-3 transition hover:border-[#22D3EE]/60">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#22D3EE]">
                    <Code2 className="h-3.5 w-3.5" />
                    {language === 'en' ? 'GRADE: 8.29 / 10' : 'ĐIỂM: 8.29 / 10'}
                  </span>
                  <span className="text-[10px] text-[#94A3B8]">Hanoi, VN · 2013–2018</span>
                </div>
                <h4 className="mt-0.5 text-sm font-extrabold text-white">
                  {language === 'en'
                    ? 'B.Tech Information Technology'
                    : 'Cử nhân Công nghệ Thông tin'}
                </h4>
                <p className="text-xs text-[#94A3B8]">Posts & Telecommunications Institute of Technology (PTIT)</p>
              </div>
              <LiveDioramaCard
                indexLabel="BTech"
                title="PTIT Engineering"
                subtitle="Hanoi, VN · 2013–2018"
                sceneId="ship-portfolio"
                accent="#22D3EE"
                badge="ENGINEERING"
                heightClass="h-24"
              />
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#1E293B] pt-2">
                <div className="flex items-center gap-2 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1.5">
                  <Globe2 className="h-3.5 w-3.5 text-[#A855F7]" />
                  <span className="font-mono text-[11px] font-bold text-white">IELTS 7.5</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1.5">
                  <Gamepad2 className="h-3.5 w-3.5 text-[#34D399]" />
                  <span className="font-mono text-[11px] font-bold text-white">TOEIC 960</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Skill Tree (1-Skill-at-a-Time Live Preview Carousel) */}
      {tab === 'skilltree' && (() => {
        const safeSkillIdx = Math.min(skillIdx, Math.max(0, SKILL_TREE_DATA.length - 1));
        const activeSkill = SKILL_TREE_DATA[safeSkillIdx] || SKILL_TREE_DATA[0];
        const skillSceneMap: Record<string, string> = {
          'skill-ai-games': 'midnight-express-trans-siberian',
          'skill-content-auto': 'ship-hyperframes',
          'skill-hyperframes': 'vault-editing',
          'skill-video-editing': 'vault-reel',
          'skill-gen-ai': 'vault-veo3',
          'skill-agentic': 'storyboard-ai',
          'skill-python': 'vault-drive',
          'skill-react-canvas': 'Major-Project-WebGL',
          'skill-unity': 'football-fantastic-fcs',
          'skill-rust': 'ship-portfolio',
          'skill-brand': 'content-compass',
          'skill-bilingual': 'cert-ielts',
        };
        const activeSceneId = skillSceneMap[activeSkill.id] || 'ship-hyperframes';
        return (
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-hidden lg:grid-cols-12">
            {/* Left (7 cols): Live 2.5D Preview Animation */}
            <div className="flex min-h-0 flex-col justify-center lg:col-span-7">
              <LiveDioramaCard
                key={activeSkill.id}
                indexLabel={String(safeSkillIdx + 1).padStart(2, '0')}
                title={activeSkill.name}
                subtitle={language === 'en' ? activeSkill.level : activeSkill.levelVi}
                sceneId={activeSceneId}
                accent="#8B5CF6"
                badge={`${activeSkill.masteryPercent}% MASTERY`}
                heightClass="aspect-video w-full max-h-full"
              />
            </div>

            {/* Right (5 cols): 1-Skill Carousel Details */}
            <div className="flex min-h-0 flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#131B2E] p-4 lg:col-span-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 border-b border-[#1E293B] pb-3">
                  <span className="font-mono text-xs font-bold text-[#A78BFA]">
                    {String(safeSkillIdx + 1).padStart(2, '0')} / {String(SKILL_TREE_DATA.length).padStart(2, '0')} · SKILL TREE
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSkillIdx((i) => (i - 1 + SKILL_TREE_DATA.length) % SKILL_TREE_DATA.length);
                        sound.playBip(620, 0.04);
                      }}
                      aria-label="Previous skill"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1.5 text-xs font-bold text-[#CBD5E1] transition hover:border-[#8B5CF6] hover:text-white"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>{language === 'en' ? 'Prev' : 'Trước'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSkillIdx((i) => (i + 1) % SKILL_TREE_DATA.length);
                        sound.playBip(680, 0.04);
                      }}
                      aria-label="Next skill"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1.5 text-xs font-bold text-[#CBD5E1] transition hover:border-[#8B5CF6] hover:text-white"
                    >
                      <span>{language === 'en' ? 'Next' : 'Sau'}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[#8B5CF6]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#A78BFA]">
                      {language === 'en' ? activeSkill.level : activeSkill.levelVi}
                    </span>
                    <span className="font-mono text-sm font-extrabold text-[#34D399]">
                      {activeSkill.masteryPercent}%
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-extrabold text-white leading-snug">
                    {activeSkill.name}
                  </h3>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-[#090D16] border border-[#1E293B]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#34D399] transition-all duration-300"
                    style={{ width: `${activeSkill.masteryPercent}%` }}
                  />
                </div>

                <div className="rounded-xl border border-[#1E293B] bg-[#090D16] p-3.5">
                  <p className="text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
                    {language === 'en' ? activeSkill.descriptionEn : activeSkill.descriptionVi}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 pt-3 border-t border-[#1E293B]">
                {SKILL_TREE_DATA.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={s.name}
                    onClick={() => {
                      setSkillIdx(idx);
                      sound.playBip(650 + idx * 15, 0.03);
                    }}
                    className={`h-2 flex-1 rounded-full transition-all ${
                      idx === safeSkillIdx ? 'bg-[#8B5CF6]' : 'bg-[#090D16] hover:bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        );
      })()}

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
