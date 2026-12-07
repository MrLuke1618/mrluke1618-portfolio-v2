import React, { useState, useEffect } from 'react';
import { lofiAudioEngine, MOOD_CONFIGS, MOOD_ORDER, LoFiMood } from '../../utils/lofiAudioEngine';
import { sound } from '../../constants/soundEffects';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Sliders, 
  Timer, 
  Headphones, 
  SkipBack,
  SkipForward, 
  ChevronLeft,
  ChevronRight,
  Mail,
  Copy,
  Send
} from 'lucide-react';
import { LiveDioramaCard } from '../common/LiveDioramaCard';

interface LoFiLoungeZoneProps {
  language: 'en' | 'vi';
}

export const LoFiLoungeZone: React.FC<LoFiLoungeZoneProps> = ({ language }) => {
  // Audio state
  const [isPlaying, setIsPlaying] = useState<boolean>(lofiAudioEngine.getIsPlaying());
  const [currentMood, setCurrentMood] = useState<LoFiMood>(lofiAudioEngine.getMood());
  const [bpm, setBpm] = useState<number>(lofiAudioEngine.getBpm());
  const [vinylLevel, setVinylLevel] = useState<number>(Math.round(lofiAudioEngine.getVinylLevel() * 100));
  const [reverbLevel, setReverbLevel] = useState<number>(Math.round(lofiAudioEngine.getReverbLevel() * 100));
  const [volume, setVolume] = useState<number>(Math.round(lofiAudioEngine.getMasterVolume() * 100));
  const [visualizerBars, setVisualizerBars] = useState<number[]>(new Array(16).fill(12));
  const TRACKS_PER_PAGE = 4;
  const totalTrackPages = Math.ceil(MOOD_ORDER.length / TRACKS_PER_PAGE);
  const [trackPage, setTrackPage] = useState<number>(() => {
    const idx = MOOD_ORDER.indexOf(lofiAudioEngine.getMood());
    return idx >= 0 ? Math.floor(idx / TRACKS_PER_PAGE) : 0;
  });

  const [hubIdx, setHubIdx] = useState<number>(0);
  const hubLinks = [
    { id: 'comms-doc', title: 'Work Portfolio (Docs)', sub: 'Official Dossier & Credits', url: 'https://docs.google.com/document/d/1ZO9BMG0B3p7g_aXBwxDnV92xEyVCbmjk_HJZeSpGKYk/edit?usp=sharing', badge: 'GOOGLE DOCS' },
    { id: 'comms-drive', title: 'Video Showcase (Drive)', sub: 'Master Showreel Archive', url: 'https://drive.google.com/file/d/1MKrJ9lNwt3Y0gzC2UYbodEIYDmIc0iVa/view?usp=drive_link', badge: 'GOOGLE DRIVE' },
    { id: 'comms-linkedin', title: 'LinkedIn Profile', sub: 'linkedin.com/in/hoangminhcao', url: 'https://www.linkedin.com/in/hoangminhcao', badge: 'LINKEDIN' },
    { id: 'comms-youtube', title: 'YouTube @luke1618gamer', sub: 'AI Video & Game Devlogs', url: 'https://www.youtube.com/@luke1618gamer', badge: 'YOUTUBE' },
    { id: 'comms-tiktok', title: 'TikTok @hoangcao2704', sub: 'Short-Form AI Visuals', url: 'https://www.tiktok.com/@hoangcao2704', badge: 'TIKTOK' },
    { id: 'comms-email', title: 'Direct Email (Hanoi)', sub: 'hoangcaominh27@gmail.com', url: 'mailto:hoangcaominh27@gmail.com?subject=Transmission', badge: 'EMAIL' },
  ];
  const activeHub = hubLinks[hubIdx] || hubLinks[0];

  // Direct Transmission Composer state
  const [txTopic, setTxTopic] = useState<'collab' | 'video' | 'hire' | 'hello'>('collab');
  const [txNote, setTxNote] = useState<string>('');
  const [copiedTx, setCopiedTx] = useState<boolean>(false);

  const txPresets: Record<'collab' | 'video' | 'hire' | 'hello', { labelEn: string; labelVi: string; subject: string; placeholderEn: string; placeholderVi: string }> = {
    collab: {
      labelEn: 'Game Collab',
      labelVi: 'Hợp Tác Game',
      subject: 'Game Collaboration Inquiry',
      placeholderEn: 'Hi Hoang, loved your Midnight Express / Zero Hour builds...',
      placeholderVi: 'Chào Hoàng, mình rất ấn tượng với Midnight Express / Zero Hour...',
    },
    video: {
      labelEn: 'AI Video',
      labelVi: 'Video AI',
      subject: 'AI Video Production & Automation',
      placeholderEn: 'Hi Hoang, interested in your Python + FFmpeg + HyperFrames pipeline...',
      placeholderVi: 'Chào Hoàng, mình quan tâm quy trình dựng video tự động...',
    },
    hire: {
      labelEn: 'Full-Stack Role',
      labelVi: 'Tuyển Dụng',
      subject: 'Role / Opportunity Inquiry',
      placeholderEn: 'Hi Hoang, we have an AI / Frontend engineering opportunity...',
      placeholderVi: 'Chào Hoàng, bên mình có cơ hội vị trí Kỹ sư AI / Frontend...',
    },
    hello: {
      labelEn: 'Quick Hello',
      labelVi: 'Kết Nối',
      subject: 'Hello from Portfolio',
      placeholderEn: 'Hi Hoang, just dropping a quick note from your portfolio!',
      placeholderVi: 'Chào Hoàng, mình ghé thăm portfolio và muốn kết nối!',
    },
  };

  // Pomodoro state
  const [pomodoroMode, setPomodoroMode] = useState<'focus' | 'shortBreak' | 'longBreak'>('focus');
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [completedSessions, setCompletedSessions] = useState<number>(0);

  useEffect(() => {
    let mounted = true;
    const attemptAutoPlay = async () => {
      try {
        await lofiAudioEngine.play();
        if (mounted) {
          setIsPlaying(lofiAudioEngine.getIsPlaying());
        }
      } catch {
        // Handled silently
      }
    };
    attemptAutoPlay();

    const unsubscribe = lofiAudioEngine.subscribe(() => {
      if (mounted) {
        setIsPlaying(lofiAudioEngine.getIsPlaying());
        setCurrentMood(lofiAudioEngine.getMood());
        setBpm(lofiAudioEngine.getBpm());
      }
    });

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  // Visualizer loop reading real-time frequency analysis
  useEffect(() => {
    let animId: number;
    const updateVisualizer = () => {
      if (lofiAudioEngine.getIsPlaying()) {
        const freqData = lofiAudioEngine.getFrequencyData();
        const bars: number[] = [];
        const step = Math.floor(freqData.length / 16) || 1;
        for (let i = 0; i < 16; i++) {
          const val = freqData[i * step] || 0;
          bars.push(Math.max(10, Math.min(100, (val / 255) * 100)));
        }
        setVisualizerBars(bars);
      } else {
        setVisualizerBars(new Array(16).fill(12));
      }
      animId = requestAnimationFrame(updateVisualizer);
    };

    animId = requestAnimationFrame(updateVisualizer);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Pomodoro timer interval
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      sound.playLevelUp();
      setIsTimerRunning(false);
      setCompletedSessions(prev => prev + 1);
      if (pomodoroMode === 'focus') {
        setPomodoroMode('shortBreak');
        setTimeLeft(5 * 60);
      } else {
        setPomodoroMode('focus');
        setTimeLeft(25 * 60);
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timeLeft, pomodoroMode]);

  const handleTogglePlay = async () => {
    if (isPlaying) {
      lofiAudioEngine.pause();
      setIsPlaying(false);
    } else {
      await lofiAudioEngine.play();
      setIsPlaying(true);
    }
    sound.playTerminalClick();
  };

  const handleSelectMood = (mood: LoFiMood) => {
    lofiAudioEngine.setMood(mood);
    setCurrentMood(mood);
    const idx = MOOD_ORDER.indexOf(mood);
    if (idx >= 0) setTrackPage(Math.floor(idx / TRACKS_PER_PAGE));
    setBpm(MOOD_CONFIGS[mood].defaultBpm);
    if (!isPlaying) {
      lofiAudioEngine.play();
      setIsPlaying(true);
    }
    sound.playBip(740, 0.05);
  };

  const handleCycleMood = () => {
    const next = lofiAudioEngine.nextTrack();
    handleSelectMood(next);
  };

  const handlePrevMood = () => {
    const prev = lofiAudioEngine.prevTrack();
    handleSelectMood(prev);
  };

  const handleBpmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setBpm(val);
    lofiAudioEngine.setBpm(val);
  };

  const handleVinylChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setVinylLevel(val);
    lofiAudioEngine.setVinylLevel(val / 100);
  };

  const handleReverbChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setReverbLevel(val);
    lofiAudioEngine.setReverbLevel(val / 100);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setVolume(val);
    lofiAudioEngine.setMasterVolume(val / 100);
  };

  const handleSetPomodoroPreset = (mode: 'focus' | 'shortBreak' | 'longBreak') => {
    setPomodoroMode(mode);
    setIsTimerRunning(false);
    if (mode === 'focus') setTimeLeft(25 * 60);
    else if (mode === 'shortBreak') setTimeLeft(5 * 60);
    else setTimeLeft(15 * 60);
    sound.playBip(620, 0.04);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const activeMoodConfig = MOOD_CONFIGS[currentMood];

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      {/* Compact Header */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] pb-2">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-[#818CF8]">
            <Headphones className="h-3 w-3" />
            <span>{language === 'en' ? 'WEB AUDIO · COMMS HUB' : 'WEB AUDIO · LIÊN HỆ'}</span>
          </span>
          <h2 className="text-lg font-extrabold text-[#F8FAFC]">
            {language === 'en' ? 'Lo-Fi Lounge & Contact Hub' : 'Phòng Lo-Fi & Trạm Kết Nối'}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="mailto:hoangcaominh27@gmail.com"
            className="flex items-center gap-1.5 rounded-xl bg-[#8B5CF6] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#7C3AED]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>hoangcaominh27@gmail.com</span>
          </a>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText('hoangcaominh27@gmail.com');
              sound.playLevelUp();
            }}
            className="flex items-center gap-1 rounded-xl border border-[#1E293B] bg-[#090D16] px-2.5 py-1.5 text-[11px] font-semibold text-[#F8FAFC] transition hover:border-[#8B5CF6]"
          >
            <Copy className="h-3.5 w-3.5 text-[#8B5CF6]" />
            <span>{language === 'en' ? 'Copy' : 'Sao chép'}</span>
          </button>
        </div>
      </div>

      {/* 16:9 2-Column Bento Split */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Left: 1-at-a-Time Comms, Docs & Social Carousel */}
        <div className="flex min-h-0 flex-col justify-between gap-2.5 lg:col-span-7">
          <div className="flex shrink-0 items-center justify-between gap-2 rounded-xl border border-[#1E293B] bg-[#131B2E] px-3 py-2">
            <span className="font-mono text-xs font-bold text-[#818CF8]">
              {String(hubIdx + 1).padStart(2, '0')} / {String(hubLinks.length).padStart(2, '0')} · {activeHub.badge}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setHubIdx((i) => (i - 1 + hubLinks.length) % hubLinks.length);
                  sound.playBip(620, 0.04);
                }}
                aria-label="Previous contact hub item"
                className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1 text-xs font-bold text-[#CBD5E1] transition hover:border-[#8B5CF6] hover:text-white"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>{language === 'en' ? 'Prev' : 'Trước'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setHubIdx((i) => (i + 1) % hubLinks.length);
                  sound.playBip(680, 0.04);
                }}
                aria-label="Next contact hub item"
                className="inline-flex items-center gap-1 rounded-lg border border-[#1E293B] bg-[#090D16] px-2.5 py-1 text-xs font-bold text-[#CBD5E1] transition hover:border-[#8B5CF6] hover:text-white"
              >
                <span>{language === 'en' ? 'Next' : 'Sau'}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col justify-center">
            <LiveDioramaCard
              key={activeHub.id}
              indexLabel={String(hubIdx + 1).padStart(2, '0')}
              title={activeHub.title}
              subtitle={activeHub.sub}
              sceneId={activeHub.id}
              accent="#818CF8"
              badge={activeHub.badge}
              liveUrl={activeHub.url}
              heightClass="aspect-video w-full max-h-full"
              onClick={() => window.open(activeHub.url, '_blank', 'noopener,noreferrer')}
            />
          </div>
        </div>

        {/* Right: Compact Web Audio Synth + Pomodoro Focus Timer */}
        <div className="flex min-h-0 flex-col justify-start gap-2 lg:col-span-5">
          {/* Compact Web Audio Lo-Fi Synth */}
          <div className="flex flex-col gap-2.5 rounded-2xl border border-[#1E293B] bg-[#131B2E] p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-mono text-[10px] font-bold text-[#818CF8]">
                  {String(MOOD_ORDER.indexOf(currentMood) + 1).padStart(2, '0')}/{MOOD_ORDER.length} · {language === 'en' ? activeMoodConfig.instrumentLabelEn : activeMoodConfig.instrumentLabelVi} · {bpm} BPM
                </div>
                <div className="text-sm font-bold leading-snug break-words text-[#F8FAFC]">
                  {language === 'en' ? activeMoodConfig.nameEn : activeMoodConfig.nameVi}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrevMood}
                  aria-label="Previous song"
                  className="rounded-xl border border-[#1E293B] bg-[#090D16] p-1.5 text-[#94A3B8] hover:border-[#8B5CF6] hover:text-white"
                >
                  <SkipBack className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    isPlaying
                      ? 'bg-[#8B5CF6] text-white'
                      : 'border border-[#1E293B] bg-[#090D16] text-[#F8FAFC] hover:border-[#8B5CF6]'
                  }`}
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCycleMood}
                  aria-label="Next song"
                  className="rounded-xl border border-[#1E293B] bg-[#090D16] p-1.5 text-[#94A3B8] hover:border-[#8B5CF6] hover:text-white"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex h-10 items-end justify-center gap-1 rounded-lg border border-[#1E293B] bg-[#090D16] px-3 py-1.5">
              {visualizerBars.map((height, i) => (
                <div
                  key={i}
                  className="w-2 rounded-t bg-[#8B5CF6] transition-all duration-75"
                  style={{ height: `${height}%`, opacity: 0.4 + height / 160 }}
                />
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                <span className="uppercase tracking-wider">
                  {language === 'en' ? `Tracks (${MOOD_ORDER.length})` : `Danh sách (${MOOD_ORDER.length} bài)`}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setTrackPage((p) => (p - 1 + totalTrackPages) % totalTrackPages);
                      sound.playBip(620, 0.03);
                    }}
                    aria-label="Previous track page"
                    className="rounded border border-[#1E293B] bg-[#090D16] p-1 text-[#CBD5E1] transition hover:border-[#8B5CF6] hover:text-white"
                  >
                    <ChevronLeft className="h-3 w-3" />
                  </button>
                  <span className="font-bold text-[#F8FAFC]">
                    {trackPage + 1} / {totalTrackPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setTrackPage((p) => (p + 1) % totalTrackPages);
                      sound.playBip(680, 0.03);
                    }}
                    aria-label="Next track page"
                    className="rounded border border-[#1E293B] bg-[#090D16] p-1 text-[#CBD5E1] transition hover:border-[#8B5CF6] hover:text-white"
                  >
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {MOOD_ORDER.slice(trackPage * TRACKS_PER_PAGE, (trackPage + 1) * TRACKS_PER_PAGE).map((moodKey, localIdx) => {
                  const cfg = MOOD_CONFIGS[moodKey];
                  const isSelected = currentMood === moodKey;
                  const globalIdx = trackPage * TRACKS_PER_PAGE + localIdx;
                  return (
                    <button
                      key={moodKey}
                      type="button"
                      onClick={() => handleSelectMood(moodKey)}
                      className={`rounded-lg border px-2.5 py-2 text-left transition ${
                        isSelected
                          ? 'border-[#8B5CF6] bg-[#1E293B] text-[#F8FAFC]'
                          : 'border-[#1E293B] bg-[#090D16] text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      <div className="text-[11px] font-bold leading-snug break-words">
                        {String(globalIdx + 1).padStart(2, '0')}. {language === 'en' ? cfg.nameEn : cfg.nameVi}
                      </div>
                      <div className="font-mono text-[11px] leading-snug break-words opacity-75">
                        {language === 'en' ? cfg.instrumentLabelEn : cfg.instrumentLabelVi}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-xl border border-[#1E293B] bg-[#090D16] p-2">
                <div className="flex justify-between text-[#94A3B8]">
                  <span className="flex items-center gap-1"><Sliders className="h-3 w-3 text-[#8B5CF6]" />Vinyl</span>
                  <span className="font-mono text-[#F8FAFC]">{vinylLevel}%</span>
                </div>
                <input type="range" min="0" max="100" value={vinylLevel} onChange={handleVinylChange} className="mt-1 h-1.5 w-full cursor-pointer accent-[#8B5CF6]" />
              </div>
              <div className="rounded-xl border border-[#1E293B] bg-[#090D16] p-2">
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Tempo</span>
                  <span className="font-mono text-[#F8FAFC]">{bpm} BPM</span>
                </div>
                <input type="range" min="50" max="110" value={bpm} onChange={handleBpmChange} className="mt-1 h-1.5 w-full cursor-pointer accent-[#8B5CF6]" />
              </div>
              <div className="rounded-xl border border-[#1E293B] bg-[#090D16] p-2">
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Reverb</span>
                  <span className="font-mono text-[#F8FAFC]">{reverbLevel}%</span>
                </div>
                <input type="range" min="0" max="100" value={reverbLevel} onChange={handleReverbChange} className="mt-1 h-1.5 w-full cursor-pointer accent-[#8B5CF6]" />
              </div>
              <div className="rounded-xl border border-[#1E293B] bg-[#090D16] p-2">
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Volume</span>
                  <span className="font-mono text-[#F8FAFC]">{volume}%</span>
                </div>
                <input type="range" min="0" max="100" value={volume} onChange={handleVolumeChange} className="mt-1 h-1.5 w-full cursor-pointer accent-[#8B5CF6]" />
              </div>
            </div>
          </div>

          {/* Compact Pomodoro Focus Timer */}
          <div className="shrink-0 rounded-2xl border border-[#1E293B] bg-[#131B2E] p-3.5">
            <div className="mb-2 flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-1.5 font-semibold text-[#818CF8]">
                <Timer className="h-3.5 w-3.5" />
                {language === 'en' ? 'Pomodoro Focus' : 'Pomodoro Tập trung'}
              </span>
              <span className="font-mono text-[#94A3B8]">{completedSessions} {language === 'en' ? 'Done' : 'Xong'}</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="font-mono text-3xl font-bold tracking-wider text-[#F8FAFC] tabular-nums">
                {formatTime(timeLeft)}
              </div>

              <div className="flex items-center gap-1">
                {(['focus', 'shortBreak', 'longBreak'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleSetPomodoroPreset(m)}
                    className={`rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                      pomodoroMode === m ? 'bg-[#8B5CF6] text-white' : 'bg-[#090D16] text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {m === 'focus' ? '25m' : m === 'shortBreak' ? '5m' : '15m'}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsTimerRunning(!isTimerRunning);
                    sound.playTerminalClick();
                    if (!isTimerRunning && !isPlaying) {
                      lofiAudioEngine.play();
                      setIsPlaying(true);
                    }
                  }}
                  className="rounded-xl bg-[#8B5CF6] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#7C3AED]"
                >
                  {isTimerRunning ? 'Pause' : 'Start'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSetPomodoroPreset(pomodoroMode);
                    sound.playBip(500, 0.04);
                  }}
                  aria-label="Reset timer"
                  className="rounded-xl border border-[#1E293B] bg-[#090D16] p-1.5 text-[#94A3B8] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Direct Transmission Composer (Fills Contact Hub Space) */}
          <div className="flex min-h-0 flex-1 flex-col justify-between gap-2 rounded-2xl border border-[#1E293B] bg-[#131B2E] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#818CF8]">
                <Send className="h-3.5 w-3.5" />
                {language === 'en' ? 'Direct Transmission' : 'Gửi Tin Nhắn Nhanh'}
              </span>
              <div className="flex flex-wrap gap-1">
                {(['collab', 'video', 'hire', 'hello'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setTxTopic(k);
                      sound.playBip(660, 0.03);
                    }}
                    className={`rounded-md border px-2 py-0.5 text-[10px] font-bold transition ${
                      txTopic === k
                        ? 'border-[#8B5CF6] bg-[#8B5CF6]/25 text-white'
                        : 'border-[#1E293B] bg-[#090D16] text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {language === 'en' ? txPresets[k].labelEn : txPresets[k].labelVi}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={2}
              value={txNote}
              onChange={(e) => setTxNote(e.target.value)}
              placeholder={language === 'en' ? txPresets[txTopic].placeholderEn : txPresets[txTopic].placeholderVi}
              className="w-full resize-none rounded-xl border border-[#1E293B] bg-[#090D16] px-3 py-2 text-xs text-[#F8FAFC] placeholder-[#64748B] focus:border-[#8B5CF6] focus:outline-none"
            />

            <div className="flex items-center gap-2">
              <a
                href={`mailto:hoangcaominh27@gmail.com?subject=${encodeURIComponent(txPresets[txTopic].subject)}&body=${encodeURIComponent(txNote || (language === 'en' ? txPresets[txTopic].placeholderEn : txPresets[txTopic].placeholderVi))}`}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#8B5CF6] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#7C3AED]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{language === 'en' ? 'Send Email' : 'Gửi Email'}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  const body = txNote || (language === 'en' ? txPresets[txTopic].placeholderEn : txPresets[txTopic].placeholderVi);
                  navigator.clipboard.writeText(`${txPresets[txTopic].subject}\n\n${body}`);
                  setCopiedTx(true);
                  sound.playLevelUp();
                  setTimeout(() => setCopiedTx(false), 1800);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1E293B] bg-[#090D16] px-3 py-1.5 text-xs font-bold text-[#CBD5E1] transition hover:border-[#8B5CF6] hover:text-white"
              >
                <Copy className="h-3.5 w-3.5 text-[#818CF8]" />
                <span>{copiedTx ? (language === 'en' ? 'Copied!' : 'Đã chép!') : (language === 'en' ? 'Copy' : 'Chép')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
