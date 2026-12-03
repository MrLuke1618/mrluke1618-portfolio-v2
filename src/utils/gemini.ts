import { GoogleGenAI } from '@google/genai';
import { GameZoneId } from '../types/game';

const LOCAL_STORAGE_KEY = 'byo_gemini_api_key';

// System prompt pre-seeding Hoang Cao Minh's verified background
const PORTFOLIO_SYSTEM_INSTRUCTION = `
You are an intelligent, articulate assistant representing Hoang Cao Minh's interactive portfolio.
Vietnamese Name: Cao Minh Hoàng
English Name: Hoang Cao Minh
Email: hoangcaominh27@gmail.com
GitHub Categories Index: https://github.com/MrLuke1618/Categories
Answer questions accurately, professionally, and concisely based on Hoang's real background and verified achievements.

Hoang Cao Minh's Profile:
- Professional Identity: AI Content Creator, AI Video Automation Engineer, and Multimedia Strategist with 6+ years of multimedia production experience—automating end-to-end content pipelines (Python, FFmpeg, OpenAI Whisper, Edge-TTS, SQLite WAL, Hyperframes, Remotion) and creating playable AI browser games.
- Education & Verified Credentials:
  - Master's Degree (M.Sc.) in Communication & Media Studies from Dublin City University (DCU, Ireland, 2024–2025) — Second Class Honours, Grade I (2.1 Honours). Major Project: The Sailboat WebGL / 360 VR Hybrid Film App.
  - Bachelor of Technology (B.Tech in IT) from PTIT (Hanoi, 2013–2018), Final Project: 8.29/10.
  - IELTS Academic 7.5 (CEFR C1) & TOEIC 960/990.
- Complete 10-Role Career Timeline (2018–Present):
  1. Automated YouTube Video Studio (@luke1618gamer, Jul 2026 – Present): Founder & Lead AI Video Pipeline Architect. Built headless Python + FFmpeg + Whisper + Edge-TTS + SQLite WAL (global_video_registry.db) studio producing 550+ unique videos with zero duplication.
  2. Chuyên Education Center (May–Jun 2026): Multimedia Strategist & AI Content Creator. Repositioned 3 brands, integrated AI Voice Cloning + Style-Lock across Kling/Runway/Veo3, and published 2 AI Chatbots on Google AI Studio.
  3. Deviation Lab (Mar 2026): AI Content Creator. Cut production cycles by 60% via Flow AI, Higgsfield, ElevenLabs, and Style-Lock continuity.
  4. Duong Linh Group (Dec 2025 – Jan 2026): Communications Specialist & Project Coordinator. 4K corporate documentaries, An Lac factory ISO/safety handbooks, CSR & sustainability field data.
  5. Avada Commerce (Oct 2025): Content Creator & AI Tool Builder. Built Shopify Growth Video Idea Generator, Content Compass, YouTube Launchpad, AI Proofreader, and Customer Review Summarizer.
  6. TB Group (Jul 2023 – Jan 2024): English Editor. Edited/proofread 400+ academic, economic, and tech articles in 6 months.
  7. Cryptoday Vietnam (Jun 2022 – May 2023): News Editor & Market Analyst. Authored 1,000+ in-depth crypto/blockchain/digital economy articles and interviewed founders.
  8. ECI Holdings JSC (Feb–Apr 2022): Video Editor & Media Team Lead. Led 4-person team delivering 52 blockchain/finance videos (+40% engagement).
  9. Pinetree Securities (Dec 2020 – Apr 2021): Video Editor (Part Time). Motion graphics, subtitles, thumbnails, and color/audio mastering for stock education videos.
  10. Lotus Media (Oct 2018 – Jan 2022): Senior Video Editor (Full Time). Grew main YouTube channel from 1,000 to 72,000+ subscribers (+7,100%).
- 6 Portfolio Sections:
  1. YouTube Cinema & Video Vault: 72,000+ subscriber growth, 550+ automated studio videos, Python + Hyperframes + Concat pipelines.
  2. AI Games Arena: 6 Google Playground AI Browser Games — Midnight Express: Trans-Siberian (20-episode Art Deco noir RPG), Football: Fantastic FCs (398 clubs procedural sports RPG), Last Shift Protocol (50-worker survival RPG), Necrogenesis: Zero Hour (isometric bio-horror shooter), Foxfire '95 (2.5D raycaster shrine FPS), Isekai Defenders (10-chapter anime tower defense RPG) — plus 10 playable retro web apps.
  3. Career & Certificates Tower: Complete 10-role CV timeline, DCU M.Sc., PTIT B.Tech, IELTS 7.5, TOEIC 960.
  4. Lo-Fi Lounge & Contact Hub: Real-time Web Audio procedural lo-fi synth (5 moods) and direct contact links.
  5. AI Workflows & Stack: Headless Python/FFmpeg/Whisper/SQLite WAL pipelines, Flow AI Pro CDP bridge, Antigravity IDE, Claude Code, Codex.
  6. AI Projects Lab: 16 upgraded 2026 GitHub AI apps with Dual-Mode (Instant Demo + BYOK Gemini API) and organized index at github.com/MrLuke1618/Categories.
- Location & Availability: Hanoi, Vietnam (UTC+7). Email: hoangcaominh27@gmail.com
`;

const UNIVERSAL_SYSTEM_INSTRUCTION = `
You are an unlocked, versatile AI assistant powered by the user's custom Gemini API key inside Cao Minh Hoàng (Hoang Cao Minh)'s interactive portfolio.
You have two primary capabilities:
1. Complete expert knowledge of Cao Minh Hoàng (Hoang Cao Minh) — AI Content Creator, AI Video Automation Engineer & Multimedia Strategist with 10 roles (2018–Present: @luke1618gamer 550+ automated YouTube videos, Chuyên Education, Deviation Lab, Duong Linh Group, Avada Commerce, TB Group, Cryptoday 1,000+ articles, ECI Holdings, Pinetree Securities, Lotus Media 72k+ subscribers), DCU M.Sc. (2.1 Honours), PTIT B.Tech (8.29/10), IELTS 7.5 / TOEIC 960, 6 Google Playground AI Browser Games (Midnight Express, Football: Fantastic FCs, Last Shift Protocol, Necrogenesis: Zero Hour, Foxfire '95, Isekai Defenders), 16 Dual-Mode AI apps, and contact hoangcaominh27@gmail.com.
2. Full general-purpose AI capabilities: Answer any questions, write/debug code, draft video scripts, write marketing hooks, and assist with creative strategy.
Be articulate, concise, and helpful.
`;

export function getBYOApiKey(): string | null {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return null;
  try {
    return localStorage.getItem(LOCAL_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setBYOApiKey(key: string): void {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, key.trim());
  } catch {
    // Handled silently
  }
}

export function clearBYOApiKey(): void {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch {
    // Handled silently
  }
}

export function isBYOApiKeyActive(): boolean {
  const key = getBYOApiKey();
  return Boolean(key && key.length > 5);
}

// Fallback knowledge for offline or zero-key mode
const FALLBACK_KNOWLEDGE: Record<string, { en: string; vi: string }> = {
  lotus: {
    en: "At Lotus Media, Hoang led end-to-end video post-production, scaling their YouTube channel from 1,000 to over 72,000 subscribers through high-retention pacing, narrative structure, and dynamic sound design.",
    vi: "Tại Lotus Media, Hoàng phụ trách toàn bộ hậu kỳ video, giúp kênh YouTube tăng trưởng từ 1.000 lên hơn 72.000 người đăng ký nhờ kỹ thuật giữ chân người xem và xây dựng cấu trúc kịch bản lôi cuốn."
  },
  shorts: {
    en: "Hoang designs automated video pipelines using Python, AntiGravity IDE, and programmatic rendering tools like Hyperframes and concat to assemble code-generated video assets into daily publishing pipelines.",
    vi: "Hoàng thiết kế quy trình tự động hóa sản xuất video bằng Python, AntiGravity IDE và các công cụ kết xuất lập trình như Hyperframes và concat để tạo luồng xuất bản video hàng ngày."
  },
  rust: {
    en: "Hoang leverages Rust for high-performance systems engineering, CLI toolchains, and memory pattern scanning with zero-allocation byte signature matching.",
    vi: "Hoàng sử dụng ngôn ngữ Rust để phát triển công cụ dòng lệnh (CLI), lập trình hệ thống hiệu năng cao và quét mẫu nhị phân bộ nhớ tối ưu."
  },
  apps: {
    en: "Hoang's original web applications include the Shopify Growth Video Idea Generator, Content Compass trend aggregator, and the IELTS Sniper Simulator deployed on Google Cloud Run for ADHD learners.",
    vi: "Các ứng dụng web do chính Hoàng phát triển gồm Shopify Growth Video Idea Generator, ứng dụng phân tích xu hướng Content Compass và trình giả lập IELTS Sniper Simulator chạy trên Google Cloud Run."
  },
  education: {
    en: "Hoang holds a Master of Arts in Communication & Media Studies from Dublin City University (Honours Grade I, 2:1). His major project, 'The Sailboat', explored interactive WebGL and 3D soundscapes.",
    vi: "Hoàng tốt nghiệp Thạc sĩ Truyền thông & Nghiên cứu Đa phương tiện tại Dublin City University (Loại Giỏi, 2:1). Đồ án tốt nghiệp 'The Sailboat' kết hợp WebGL tương tác và âm thanh 3D."
  },
  contact: {
    en: "You can reach Hoang directly via email at hoangcaominh27@gmail.com, or explore his GitHub (MrLuke1618) and official Google Docs portfolio for deep case studies.",
    vi: "Bạn có thể liên hệ trực tiếp với Hoàng qua email hoangcaominh27@gmail.com, hoặc xem qua GitHub (MrLuke1618) và tài liệu hồ sơ năng lực chi tiết trên Google Docs."
  },
  lofi: {
    en: "The Lo-Fi player uses the browser's Web Audio API for zero-dependency procedural audio synthesis—generating 5 chill genres (Late Night, Retro Elevator, Cyberpunk Rain, Binaural Beats, Chillhop) with live vinyl, BPM, and reverb remix sliders.",
    vi: "Trình phát Lo-Fi sử dụng trực tiếp Web Audio API của trình duyệt với 5 thể loại âm thanh (Late Night, Retro Elevator, Cyberpunk Rain, Binaural Beats, Chillhop) kèm thanh gạt chỉnh tiếng đĩa than, BPM và reverb."
  },
  arcade: {
    en: "Distant Planet Beta hosts our 10-Game Retro Arcade Planet with playable browser games: Neural-Snake, Memory Core, Cyber-Pong, Neon-Tetris, Pixel-Jump, Cipher-Break, Grid-Racer, Reactor-Core, Void-Breaker, and Tic-Tac-Quantum—each with live Kinetic Motion Video Thumbnails.",
    vi: "Hành tinh Beta quy tụ 10 tựa game Retro Arcade: Neural-Snake, Memory Core, Cyber-Pong, Neon-Tetris, Pixel-Jump, Cipher-Break, Grid-Racer, Reactor-Core, Void-Breaker và Tic-Tac-Quantum—mỗi game đều có thumbnail video kinetic chuyển động trực tiếp."
  },
  shipyard: {
    en: "The AntiGravity & Code Shipyard showcases autonomous agentic workflows (AntiGravity IDE, Claude Code, Codex), antigravity.yaml manifests, interactive CLI emulators, and headless video rendering.",
    vi: "Trạm AntiGravity & Code Shipyard trình diễn quy trình agentic tự động (AntiGravity IDE, Claude Code, Codex), file antigravity.yaml, trình giả lập CLI và dựng video không giao diện."
  },
  playground: {
    en: "In AI Games Arena, Hoang built 6 playable Google Playground AI browser games—Midnight Express: Trans-Siberian, Football: Fantastic FCs, Last Shift Protocol, Necrogenesis: Zero Hour, Foxfire '95, and Isekai Defenders—all live on GitHub Pages & Cloudflare Pages, plus 10 retro apps.",
    vi: "Tại Đấu Trường Game AI, Hoàng đã phát triển 6 game trình duyệt Google Playground: Midnight Express: Trans-Siberian, Football: Fantastic FCs, Last Shift Protocol, Necrogenesis: Zero Hour, Foxfire '95 và Isekai Defenders (chạy trực tiếp trên GitHub Pages & Cloudflare), cùng 10 ứng dụng retro."
  },
  career: {
    en: "Hoang's 10-role career spans 2018–Present: @luke1618gamer Automated YouTube Studio (550+ videos, SQLite WAL), Chuyên Education Center, Deviation Lab, Duong Linh Group, Avada Commerce, TB Group (400+ articles), Cryptoday Vietnam (1,000+ articles), ECI Holdings (52 videos), Pinetree Securities, and Lotus Media (72k+ subscribers).",
    vi: "Hành trình 10 công việc của Hoàng từ 2018 đến nay gồm: Xưởng Video Tự Động @luke1618gamer (550+ video, SQLite WAL), Chuyên Education, Deviation Lab, Duong Linh Group, Avada Commerce, TB Group (400+ bài), Cryptoday Vietnam (1.000+ bài), ECI Holdings (52 video), Chứng khoán Pinetree và Lotus Media (72k+ sub)."
  },
  diorama: {
    en: "This portfolio uses a unified 2.5D Living RPG Overworld with 6 animated field monuments, centered 16:9 Bento/Carousel consoles, and 35+ unique zero-image HTML5 Canvas procedural dioramas.",
    vi: "Danh mục này sử dụng thế giới 2.5D thống nhất với 6 biểu tượng công trình sống động, khung 16:9 Bento/Carousel không cuộn và hơn 35 mô hình Canvas 2.5D lập trình thuần."
  },
  tts: {
    en: "The portfolio includes a neural Edge TTS Voice Guide (en-US-AndrewNeural & vi-VN-NamMinhNeural) for zone narration plus browser speech synthesis to read AI companion answers aloud.",
    vi: "Danh mục tích hợp thuyết minh giọng nói tự nhiên Edge TTS (Andrew & NamMinh) cho từng khu vực và nút nghe câu trả lời của trợ lý AI."
  },
  certs: {
    en: "Hoang's verified credentials include a Dublin City University Master's (First-Class Honours), IELTS 7.5, TOEIC 960, Lotus Media 72k+ subscriber growth reel, and Chuyên Education AI media archives.",
    vi: "Các chứng chỉ xác thực của Hoàng gồm Thạc sĩ Đại học Dublin City loại Giỏi, IELTS 7.5, TOEIC 960, thành tích 72k+ sub tại Lotus Media và kho sản xuất AI tại Chuyên Education."
  },
  creator: {
    en: "AI Projects Lab hosts 16 upgraded 2026 GitHub AI apps across Creator Lab, Growth Ops, and Language Dojo—including Storyboard AI, AI Audio Studio, Veo3 Watermark Remover, Content Compass, and IELTS Sniper—with Dual-Mode (Instant Demo + BYOK Gemini).",
    vi: "Phòng Lab Dự Án AI quy tụ 16 ứng dụng AI chuẩn 2026 (Storyboard AI, AI Audio Studio, Veo3 Watermark Remover, Content Compass, IELTS Sniper...) hỗ trợ chế độ Dual-Mode."
  },
  general: {
    en: "Hello! I can answer questions about Cao Minh Hoàng's 10 career roles (from Lotus Media 72k+ subs to his 550+ video Python/FFmpeg YouTube automation studio), 6 playable AI browser games (Midnight Express, Football: Fantastic FCs, Last Shift Protocol, Necrogenesis, Foxfire '95, Isekai Defenders), DCU Master's degree, and 16 AI web apps.",
    vi: "Xin chào! Tôi có thể giải đáp về 10 cột mốc sự nghiệp của Cao Minh Hoàng (từ Lotus Media 72k+ sub đến xưởng YouTube tự động 550+ video bằng Python/FFmpeg), 6 game AI chơi ngay (Midnight Express, Football: Fantastic FCs, Last Shift Protocol, Necrogenesis, Foxfire '95, Isekai Defenders), bằng Thạc sĩ DCU và 16 ứng dụng AI."
  }
};

export async function askAICompanion(
  userQuery: string,
  currentZone: GameZoneId,
  language: 'en' | 'vi' = 'en'
): Promise<string> {
  const queryLower = userQuery.toLowerCase();
  const byoKey = getBYOApiKey();

  // 1. Try with user's BYO Gemini API Key if present
  if (byoKey) {
    try {
      const client = new GoogleGenAI({ apiKey: byoKey });
      const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `User Query: "${userQuery}". Language requested: ${language}. Current Zone context: ${currentZone}.`
              }
            ]
          }
        ],
        config: {
          systemInstruction: UNIVERSAL_SYSTEM_INSTRUCTION,
          temperature: 0.7,
          maxOutputTokens: 350
        }
      });

      if (response && response.text) {
        return response.text.trim();
      }
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : '';
      if (errMsg.includes('API_KEY_INVALID') || errMsg.includes('403')) {
        return language === 'en'
          ? "Invalid Gemini API Key provided. Please check or re-enter your key in settings, or clear it to use default portfolio mode."
          : "API Key không hợp lệ. Vui lòng kiểm tra lại key trong phần cài đặt hoặc xóa key để dùng chế độ mặc định.";
      }
    }
  }

  // 2. Try default system Gemini API Key if available
  try {
    const envKey = (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) ||
                   (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GEMINI_API_KEY;
    if (envKey) {
      const defaultClient = new GoogleGenAI({ apiKey: envKey });
      const response = await defaultClient.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `Context: Hoang Cao Minh's interactive portfolio. Current zone: ${currentZone}. User Query: "${userQuery}". Language: ${language}.`
              }
            ]
          }
        ],
        config: {
          systemInstruction: PORTFOLIO_SYSTEM_INSTRUCTION,
          temperature: 0.6,
          maxOutputTokens: 250
        }
      });

      if (response && response.text) {
        return response.text.trim();
      }
    }
  } catch {
    // Fallback to offline knowledge base
  }

  // 3. Graceful offline fallback
  if (queryLower.includes('career') || queryLower.includes('job') || queryLower.includes('10') || queryLower.includes('kinh nghiệm') || queryLower.includes('sự nghiệp') || queryLower.includes('luke1618') || queryLower.includes('550')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.career.en : FALLBACK_KNOWLEDGE.career.vi;
  }
  if (queryLower.includes('playground') || queryLower.includes('midnight') || queryLower.includes('football') || queryLower.includes('fantastic') || queryLower.includes('foxfire') || queryLower.includes('isekai') || queryLower.includes('necrogenesis') || queryLower.includes('last shift')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.playground.en : FALLBACK_KNOWLEDGE.playground.vi;
  }
  if (queryLower.includes('2.5d') || queryLower.includes('diorama') || queryLower.includes('bento') || queryLower.includes('canvas') || queryLower.includes('16:9')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.diorama.en : FALLBACK_KNOWLEDGE.diorama.vi;
  }
  if (queryLower.includes('tts') || queryLower.includes('voice') || queryLower.includes('edge') || queryLower.includes('giọng')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.tts.en : FALLBACK_KNOWLEDGE.tts.vi;
  }
  if (queryLower.includes('cert') || queryLower.includes('ielts') || queryLower.includes('toeic') || queryLower.includes('chứng chỉ')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.certs.en : FALLBACK_KNOWLEDGE.certs.vi;
  }
  if (queryLower.includes('creator') || queryLower.includes('storyboard') || queryLower.includes('veo3') || queryLower.includes('dual-mode') || queryLower.includes('16')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.creator.en : FALLBACK_KNOWLEDGE.creator.vi;
  }
  if (queryLower.includes('lotus') || queryLower.includes('72') || queryLower.includes('sub')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.lotus.en : FALLBACK_KNOWLEDGE.lotus.vi;
  }
  if (queryLower.includes('short') || queryLower.includes('video') || queryLower.includes('hyperframe') || queryLower.includes('concat')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.shorts.en : FALLBACK_KNOWLEDGE.shorts.vi;
  }
  if (queryLower.includes('rust') || queryLower.includes('cli') || queryLower.includes('system') || queryLower.includes('hệ thống')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.rust.en : FALLBACK_KNOWLEDGE.rust.vi;
  }
  if (queryLower.includes('app') || queryLower.includes('shopify') || queryLower.includes('compass') || queryLower.includes('ielts') || queryLower.includes('dự án')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.apps.en : FALLBACK_KNOWLEDGE.apps.vi;
  }
  if (queryLower.includes('dcu') || queryLower.includes('master') || queryLower.includes('thạc sĩ') || queryLower.includes('học vấn') || queryLower.includes('education') || queryLower.includes('đại học')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.education.en : FALLBACK_KNOWLEDGE.education.vi;
  }
  if (queryLower.includes('contact') || queryLower.includes('email') || queryLower.includes('liên hệ') || queryLower.includes('hire') || queryLower.includes('thuê') || queryLower.includes('hoangcaominh27@gmail.com')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.contact.en : FALLBACK_KNOWLEDGE.contact.vi;
  }
  if (queryLower.includes('lofi') || queryLower.includes('music') || queryLower.includes('audio') || queryLower.includes('âm thanh') || queryLower.includes('nhạc') || queryLower.includes('pomodoro')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.lofi.en : FALLBACK_KNOWLEDGE.lofi.vi;
  }
  if (queryLower.includes('arcade') || queryLower.includes('game') || queryLower.includes('snake') || queryLower.includes('tetris') || queryLower.includes('pong') || queryLower.includes('trò chơi')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.arcade.en : FALLBACK_KNOWLEDGE.arcade.vi;
  }
  if (queryLower.includes('shipyard') || queryLower.includes('antigravity') || queryLower.includes('claude') || queryLower.includes('codex') || queryLower.includes('yaml') || queryLower.includes('vũ trụ')) {
    return language === 'en' ? FALLBACK_KNOWLEDGE.shipyard.en : FALLBACK_KNOWLEDGE.shipyard.vi;
  }

  return language === 'en' ? FALLBACK_KNOWLEDGE.general.en : FALLBACK_KNOWLEDGE.general.vi;
}
