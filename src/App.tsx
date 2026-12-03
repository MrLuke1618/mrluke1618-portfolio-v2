import React, { useState, useEffect, useRef } from 'react';
import { PerformanceTier, GameZoneId, TradingCardItem, EasterEggSnippet } from './types/game';
import { GAME_ZONES } from './constants/gameData';
import { EASTER_EGGS } from './constants/easterEggs';
import { sound } from './constants/soundEffects';
import { voiceNarrator } from './utils/voiceNarrator';
import {
  isTrustedEcosystemOrigin,
  loadStoredEcosystemXp,
  parseEcosystemXpMessage,
  saveStoredEcosystemXp,
} from './utils/ecosystemXp';

// Canvas & Ambient Components
import { LayeredAmbientBackground } from './components/canvas/LayeredAmbientBackground';
import { SimpleMainMenu } from './components/canvas/SimpleMainMenu';

// HUD Components
import { TopNavBar } from './components/hud/TopNavBar';
import { ZoneOverlayModal } from './components/hud/ZoneOverlayModal';
import { InteractiveCardModal } from './components/hud/InteractiveCardModal';
import { EasterEggModal } from './components/hud/EasterEggModal';
import { BottomAudioDock } from './components/hud/BottomAudioDock';
import { lofiAudioEngine } from './utils/lofiAudioEngine';

// AI Assistant Drawer
import { AICompanionModal } from './components/companion/AICompanionModal';

// Zone Views
import { VideoVaultZone } from './components/zones/VideoVaultZone';
import { PlaygroundGamesZone } from './components/zones/PlaygroundGamesZone';
import { AIProjectsLabZone } from './components/zones/AIProjectsLabZone';
import { AcademyTowerZone } from './components/zones/AcademyTowerZone';
import { LoFiLoungeZone } from './components/zones/LoFiLoungeZone';
import { AntiGravityShipyardZone } from './components/zones/AntiGravityShipyardZone';

export const App: React.FC = () => {
  const [language, setLanguage] = useState<'en' | 'vi'>('en');
  const [activeZone, setActiveZone] = useState<GameZoneId>('arcade');
  const [openBuildingZone, setOpenBuildingZone] = useState<GameZoneId | null>(null);
  const [performanceTier, setPerformanceTier] = useState<PerformanceTier>('ultra');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState<boolean>(voiceNarrator.isEnabled());
  const [isVoiceSpeaking, setIsVoiceSpeaking] = useState<boolean>(voiceNarrator.isSpeaking());
  const [isAIDrawerOpen, setIsAIDrawerOpen] = useState<boolean>(false);
  const [activeModalCard, setActiveModalCard] = useState<TradingCardItem | null>(null);
  const [activeEasterEgg, setActiveEasterEgg] = useState<EasterEggSnippet | null>(null);
  const [ecosystemXp, setEcosystemXp] = useState<number>(() => loadStoredEcosystemXp());
  const [xpToast, setXpToast] = useState<{ appId: string; xpDelta: number; missionTitle: string } | null>(null);
  const xpToastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleEcosystemMessage = (event: MessageEvent) => {
      if (!isTrustedEcosystemOrigin(event.origin)) return;
      const msg = parseEcosystemXpMessage(event.data);
      if (!msg) return;

      setEcosystemXp((prev) => {
        const next = prev + msg.xpDelta;
        saveStoredEcosystemXp(next);
        return next;
      });

      if (msg.xpDelta > 0) {
        sound.playBip(880, 0.06);
        setXpToast({
          appId: msg.appId,
          xpDelta: msg.xpDelta,
          missionTitle: msg.missionTitle,
        });
        if (xpToastTimerRef.current !== null) {
          window.clearTimeout(xpToastTimerRef.current);
        }
        xpToastTimerRef.current = window.setTimeout(() => {
          setXpToast(null);
          xpToastTimerRef.current = null;
        }, 4200);
      }
    };

    window.addEventListener('message', handleEcosystemMessage);
    return () => {
      window.removeEventListener('message', handleEcosystemMessage);
      if (xpToastTimerRef.current !== null) {
        window.clearTimeout(xpToastTimerRef.current);
        xpToastTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    return voiceNarrator.subscribe(() => {
      setIsVoiceEnabled(voiceNarrator.isEnabled());
      setIsVoiceSpeaking(voiceNarrator.isSpeaking());
    });
  }, []);

  // Auto-arm ambient Lo-Fi soundtrack on first user gesture
  useEffect(() => {
    let armed = true;
    const startAmbientMusic = () => {
      if (!armed) return;
      armed = false;
      if (!isMuted && !lofiAudioEngine.getIsPlaying()) {
        lofiAudioEngine.play().catch(() => {});
      }
      window.removeEventListener('pointerdown', startAmbientMusic);
      window.removeEventListener('keydown', startAmbientMusic);
    };
    window.addEventListener('pointerdown', startAmbientMusic, { once: true });
    window.addEventListener('keydown', startAmbientMusic, { once: true });
    return () => {
      armed = false;
      window.removeEventListener('pointerdown', startAmbientMusic);
      window.removeEventListener('keydown', startAmbientMusic);
    };
  }, [isMuted]);

  // Dynamic Performance Tier Auto-Detection on Mount
  useEffect(() => {
    try {
      const isMobile = window.innerWidth < 768;
      const isLowMemory =
        (navigator as unknown as { deviceMemory?: number }).deviceMemory !== undefined &&
        (navigator as unknown as { deviceMemory?: number }).deviceMemory! <= 4;
      const isLowCpu = navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 4;

      if (isMobile || isLowMemory || isLowCpu) {
        setPerformanceTier('balanced');
      } else {
        setPerformanceTier('ultra');
      }
    } catch {
      setPerformanceTier('balanced');
    }
  }, []);

  // Escape closes open building overlay
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeModalCard) setActiveModalCard(null);
        else if (activeEasterEgg) setActiveEasterEgg(null);
        else if (isAIDrawerOpen) setIsAIDrawerOpen(false);
        else if (openBuildingZone) {
          setOpenBuildingZone(null);
          voiceNarrator.stop();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModalCard, activeEasterEgg, isAIDrawerOpen, openBuildingZone]);

  const handleToggleMute = () => {
    const newMuteState = sound.toggleMute();
    setIsMuted(newMuteState);
  };

  const handleToggleVoice = () => {
    const next = !isVoiceEnabled;
    voiceNarrator.setEnabled(next);
    setIsVoiceEnabled(next);
    if (next) {
      voiceNarrator.playClip(openBuildingZone || 'intro', language);
    }
    sound.playBip(700, 0.04);
  };

  const handleSelectZone = (zoneId: GameZoneId, shouldEnter = false) => {
    setActiveZone(zoneId);
    if (shouldEnter) {
      setOpenBuildingZone(zoneId);
      if (isVoiceEnabled) {
        voiceNarrator.playClip(zoneId, language);
      }
    }
  };

  const handleOpenCard = (card: TradingCardItem) => {
    setActiveModalCard(card);
    sound.playBip(820, 0.05);
  };

  const handleOpenEasterEgg = (snippetId: string) => {
    const found = EASTER_EGGS.find((e) => e.id === snippetId);
    if (found) {
      setActiveEasterEgg(found);
      sound.playLevelUp();
    }
  };

  const activeZoneConfig = GAME_ZONES.find((z) => z.id === activeZone) || GAME_ZONES[0];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#090D16] text-[#F8FAFC] flex flex-col font-sans selection:bg-[#8B5CF6] selection:text-white antialiased">
      {/* Living 2.5D Layered Ambient Background */}
      <LayeredAmbientBackground tier={performanceTier} activeZoneColor={activeZoneConfig.glowColor} />

      {/* Top Navigation Bar — Shown inside Zone views; Main Menu keeps controls unified below options */}
      {openBuildingZone && (
        <TopNavBar
          performanceTier={performanceTier}
          onSetTier={setPerformanceTier}
          language={language}
          onSetLanguage={setLanguage}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          isVoiceEnabled={isVoiceEnabled}
          isVoiceSpeaking={isVoiceSpeaking}
          onToggleVoice={handleToggleVoice}
          activeZone={activeZone}
          onSelectZone={(z) => handleSelectZone(z, true)}
          onOpenAIDrawer={() => setIsAIDrawerOpen(true)}
          ecosystemXp={ecosystemXp}
        />
      )}

      {/* Simple, Responsive Main Menu (Hidden when 16:9 AI Window or Zone is open — 1 menu at a time) */}
      <main className="relative flex-1 w-full overflow-hidden z-10">
        {!isAIDrawerOpen && !openBuildingZone && (
          <SimpleMainMenu
            activeZone={activeZone}
            onSelectZone={handleSelectZone}
            onOpenAIDrawer={() => setIsAIDrawerOpen(true)}
            language={language}
            onSetLanguage={setLanguage}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            isVoiceEnabled={isVoiceEnabled}
            isVoiceSpeaking={isVoiceSpeaking}
            onToggleVoice={handleToggleVoice}
            isModalOpen={Boolean(openBuildingZone || isAIDrawerOpen || activeModalCard || activeEasterEgg)}
          />
        )}
      </main>

      {/* Building Interior Overlay Modal */}
      <ZoneOverlayModal
        zoneId={openBuildingZone}
        language={language}
        isVoiceSpeaking={isVoiceSpeaking}
        onPlayZoneVoice={() => {
          if (openBuildingZone) {
            voiceNarrator.setEnabled(true);
            voiceNarrator.playClip(openBuildingZone, language);
          }
        }}
        onStopZoneVoice={() => voiceNarrator.stop()}
        onClose={() => {
          setOpenBuildingZone(null);
          voiceNarrator.stop();
        }}
        onSwitchZone={(z) => {
          setActiveZone(z);
          setOpenBuildingZone(z);
          if (isVoiceEnabled) {
            voiceNarrator.playClip(z, language);
          }
        }}
      >
        {openBuildingZone === 'arcade' && (
          <PlaygroundGamesZone onOpenCard={handleOpenCard} language={language} />
        )}
        {openBuildingZone === 'projects' && (
          <AIProjectsLabZone language={language} ecosystemXp={ecosystemXp} />
        )}
        {openBuildingZone === 'vault' && (
          <VideoVaultZone
            onOpenCard={handleOpenCard}
            onOpenEasterEgg={handleOpenEasterEgg}
            language={language}
          />
        )}
        {openBuildingZone === 'academy' && (
          <AcademyTowerZone onOpenCard={handleOpenCard} language={language} />
        )}
        {openBuildingZone === 'shipyard' && (
          <AntiGravityShipyardZone language={language} onOpenEasterEgg={handleOpenEasterEgg} />
        )}
        {openBuildingZone === 'lounge' && <LoFiLoungeZone language={language} />}
      </ZoneOverlayModal>

      {/* Persistent Bottom Lo-Fi Audio Player Dock (hidden on Main Menu since controls sit below cards) */}
      {false && <BottomAudioDock language={language} />}

      {/* AI Assistant Drawer ("Ask AI about Hoang") */}
      {!openBuildingZone && (
        <AICompanionModal
          currentZone={activeZone}
          language={language}
          isOpen={isAIDrawerOpen}
          onClose={() => setIsAIDrawerOpen(false)}
          onOpen={() => setIsAIDrawerOpen(true)}
          onNavigateZone={(z) => {
            setIsAIDrawerOpen(false);
            handleSelectZone(z, true);
          }}
          hideTrigger={!openBuildingZone}
        />
      )}

      {/* Modal 1: Interactive Project / Work Card Preview */}
      {activeModalCard && (
        <InteractiveCardModal
          card={activeModalCard}
          onClose={() => setActiveModalCard(null)}
          language={language}
        />
      )}

      {/* Modal 2: Easter Egg Code Terminal for Recruiters */}
      {activeEasterEgg && (
        <EasterEggModal
          snippet={activeEasterEgg}
          onClose={() => setActiveEasterEgg(null)}
          language={language}
        />
      )}

      {/* Non-Intrusive Ecosystem XP Sync Toast */}
      {xpToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-16 z-[70] flex max-w-xs items-center gap-2.5 rounded-xl border border-amber-400/50 bg-[#0B101B]/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-md"
        >
          <span className="inline-flex shrink-0 items-center rounded-lg bg-amber-500/20 px-2 py-1 font-mono text-xs font-extrabold text-[#F59E0B]">
            +{xpToast.xpDelta} XP
          </span>
          <div className="min-w-0">
            <div className="truncate font-mono text-[11px] font-bold text-white">
              {xpToast.appId}
            </div>
            <div className="truncate text-[11px] text-[#94A3B8]">
              {xpToast.missionTitle || (language === 'en' ? 'Ecosystem mission synced' : 'Đã đồng bộ nhiệm vụ')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
