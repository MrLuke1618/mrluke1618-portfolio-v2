import React, { useState } from 'react';
import { EasterEggSnippet } from '../../types/game';
import { sound } from '../../constants/soundEffects';
import { Terminal, Copy, Check, X, Code2, Cpu, Layers } from 'lucide-react';

interface EasterEggModalProps {
  snippet: EasterEggSnippet | null;
  onClose: () => void;
  language: 'en' | 'vi';
}

export const EasterEggModal: React.FC<EasterEggModalProps> = ({ snippet, onClose, language }) => {
  const [copied, setCopied] = useState(false);

  if (!snippet) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    sound.playBip(880, 0.06);
    setTimeout(() => setCopied(false), 2000);
  };

  const stackFacts = language === 'en'
    ? [
        { k: 'Registry', v: 'SQLite WAL (global_video_registry.db) zero-dupe hashes' },
        { k: 'Voice & Sync', v: 'Azure Edge-TTS + OpenAI Whisper ±1ms .ass karaoke' },
        { k: 'Visuals', v: 'Flow AI Pro CDP + Veo 3 + HyperFrames 60fps HTML render' },
        { k: 'Mastering', v: 'FFmpeg + ffprobe -14 LUFS across 16:9 & 9:16 Shorts' },
      ]
    : [
        { k: 'Lưu trữ', v: 'SQLite WAL (global_video_registry.db) chống trùng lặp' },
        { k: 'Giọng & Phụ đề', v: 'Azure Edge-TTS + OpenAI Whisper karaoke .ass ±1ms' },
        { k: 'Hình ảnh', v: 'Flow AI Pro CDP + Veo 3 + HyperFrames 60fps HTML' },
        { k: 'Hậu kỳ', v: 'FFmpeg + ffprobe chuẩn -14 LUFS cho 16:9 & 9:16 Shorts' },
      ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-[min(1120px,94vw)] h-auto aspect-video max-h-[86vh] flex flex-col rounded-2xl bg-[#0B101B] border border-[#1E293B] shadow-2xl overflow-hidden font-mono text-xs text-[#F8FAFC]"
      >
        {/* 16:9 Header Bar */}
        <div className="flex shrink-0 items-center justify-between px-4 py-2.5 bg-[#06090F] border-b border-[#1E293B] text-[#94A3B8]">
          <div className="flex items-center gap-2.5 min-w-0">
            <Terminal className="w-4 h-4 text-[#38BDF8] shrink-0" />
            <span className="font-bold text-[#F8FAFC] truncate">{snippet.filename}</span>
            <span className="text-[11px] px-2 py-0.5 rounded bg-[#131B2E] text-[#38BDF8] border border-[#1E293B] shrink-0">
              {snippet.tag}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#131B2E] hover:bg-[#1E293B] text-[#F8FAFC] border border-[#1E293B] transition-colors text-xs font-bold"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#34D399]" /> : <Copy className="w-3.5 h-3.5 text-[#38BDF8]" />}
              <span>{copied ? (language === 'en' ? 'Copied' : 'Đã chép') : (language === 'en' ? 'Copy Code' : 'Sao chép')}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 16:9 2-Column Bento Body (Zero Scrollbar) */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 p-3.5 bg-[#0B101B]">
          {/* Left (4 cols): Real Studio Context & Architecture Specs */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-2.5 min-h-0">
            <div className="rounded-xl border border-[#1E293B] bg-[#131B2E] p-3.5 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[#090D16] border border-[#1E293B] text-[#38BDF8]">
                  <Code2 className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-[#F8FAFC] font-sans">
                  {snippet.title}
                </div>
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed font-sans">
                {language === 'en' ? snippet.descriptionEn : snippet.descriptionVi}
              </p>
            </div>

            <div className="flex-1 min-h-0 rounded-xl border border-[#1E293B] bg-[#131B2E] p-3.5 flex flex-col justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#34D399]">
                <Cpu className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'Production Architecture' : 'Kiến Trúc Thực Tế'}</span>
              </div>
              <div className="space-y-2">
                {stackFacts.map((fact) => (
                  <div key={fact.k} className="rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1.5">
                    <div className="text-[10px] font-bold uppercase text-[#38BDF8]">{fact.k}</div>
                    <div className="text-[11px] text-[#E2E8F0] font-sans leading-snug">{fact.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right (8 cols): Clean Production Code Viewer */}
          <div className="lg:col-span-8 min-h-0 rounded-xl border border-[#1E293B] bg-[#06090F] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 mb-2 text-[11px] text-[#94A3B8]">
              <span className="flex items-center gap-1.5 text-[#38BDF8] font-bold">
                <Layers className="w-3.5 h-3.5" />
                <span>{snippet.language.toUpperCase()} · PRODUCTION SOURCE</span>
              </span>
              <span>550+ Videos · 9 Games · 17 Apps</span>
            </div>
            <div className="flex-1 min-h-0 flex items-center overflow-hidden">
              <pre className="w-full whitespace-pre-wrap break-words text-[#E2E8F0] text-[11px] sm:text-xs leading-relaxed select-text">
                <code>{snippet.code}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Footer status */}
        <div className="shrink-0 px-4 py-2 bg-[#06090F] border-t border-[#1E293B] flex items-center justify-between text-[11px] text-[#94A3B8]">
          <span>
            {language === 'en'
              ? 'Studio Engineering Verification · 16:9 Zero-Scroll Inspector'
              : 'Kiểm Định Kỹ Thuật Studio · Cửa Sổ 16:9 Không Thanh Cuộn'}
          </span>
          <span className="font-mono text-[#38BDF8]">
            @2026 Developed by MrLuke1618.
          </span>
        </div>
      </div>
    </div>
  );
};
