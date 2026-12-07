import { GameZone, SkillTreeNode, QuestItem, TradingCardItem, PipelineStep } from '../types/game';

export const GAME_ZONES: GameZone[] = [
  {
    id: 'vault',
    titleEn: 'YouTube Cinema & Video Vault',
    titleVi: 'Rạp YouTube & Kho Video',
    subtitleEn: 'Live YouTube Playlists, Kinetic Typography & Hyperframes Pipeline',
    subtitleVi: 'Playlist YouTube Trực Tiếp, Kinetic Typography & Pipeline Hyperframes',
    iconName: 'Video',
    color: 'from-rose-600 to-red-700',
    glowColor: '#F43F5E',
    mapX: 18,
    mapY: 50,
    dialogueIntroEn: 'Welcome to the Motion & Video Suite. Test kinetic motion typography physics, inspect the Python + Hyperframes + Concat automation pipeline, and explore the multi-track simulator.',
    dialogueIntroVi: 'Chào mừng tới Phòng Kỹ Xảo Motion & Video. Thử nghiệm hiệu ứng kinetic typography, khám phá pipeline tự động Python + Hyperframes + Concat và trình giả lập dựng phim đa luồng.',
    recommendedQueriesEn: [
      'Tell me about your Python + Hyperframes + Concat automated video pipeline',
      'How do you design kinetic motion typography for high-retention video?',
      'Tell me about your 72k subscriber growth at Lotus Media'
    ],
    recommendedQueriesVi: [
      'Quy trình tự động hóa Python + Hyperframes + Concat hoạt động như thế nào?',
      'Cách bạn thiết kế kinetic motion typography để tăng tỷ lệ giữ chân người xem?',
      'Chia sẻ về thành tích phát triển 72k người đăng ký tại Lotus Media'
    ]
  },
  {
    id: 'arcade',
    titleEn: 'AI Games Arena',
    titleVi: 'Đấu Trường Game AI',
    subtitleEn: 'Playable Google Playground AI Browser Games & Devlog Showcase',
    subtitleVi: 'Kho Game AI Trình Duyệt Google Playground & Video Devlog',
    iconName: 'Gamepad2',
    color: 'from-amber-500 to-orange-700',
    glowColor: '#F59E0B',
    mapX: 28,
    mapY: 22,
    dialogueIntroEn: 'Welcome to the AI Games Arena. Launch any of our 9 playable Google Playground AI browser games directly in the portfolio, inspect source mechanics, or watch devlog gameplay.',
    dialogueIntroVi: 'Chào mừng tới Đấu Trường Game AI. Trải nghiệm trực tiếp 9 tựa game trình duyệt Google Playground AI ngay trong danh mục, xem cơ chế nguồn hoặc theo dõi video gameplay.',
    recommendedQueriesEn: [
      'Tell me about your Google Playground AI Games',
      'Tell me about the Shopify Growth Video Idea Generator',
      'What is Content Compass and how does it analyze trends?'
    ],
    recommendedQueriesVi: [
      'Giới thiệu về các tựa game AI Google Playground',
      'Giới thiệu công cụ Shopify Growth Video Idea Generator',
      'Ứng dụng Content Compass phân tích xu hướng thế nào?'
    ]
  },
  {
    id: 'academy',
    titleEn: 'Career & Certificates Tower',
    titleVi: 'Tháp Sự Nghiệp & Chứng Chỉ',
    subtitleEn: '6+ Yrs Experience, DCU Master’s Honours & Interactive Certificates Vault',
    subtitleVi: '6+ Năm Kinh Nghiệm, Thạc sĩ DCU Loại Giỏi & Kho Chứng Chỉ',
    iconName: 'GraduationCap',
    color: 'from-emerald-600 to-green-800',
    glowColor: '#10B981',
    mapX: 82,
    mapY: 50,
    dialogueIntroEn: 'Career Tower. Review 6+ years of multimedia production, DCU Master’s degree honours, and verified milestones.',
    dialogueIntroVi: 'Tháp Sự Nghiệp. Khám phá hơn 6 năm sản xuất truyền thông, bằng Thạc sĩ DCU loại Giỏi và các thành tích đã chứng thực.',
    recommendedQueriesEn: [
      'Summarize your career journey in 3 bullet points',
      'Tell me about your Master degree at Dublin City University',
      'What are your verified achievements and credentials?'
    ],
    recommendedQueriesVi: [
      'Tóm tắt hành trình sự nghiệp của bạn qua 3 điểm chính',
      'Chia sẻ về bằng Thạc sĩ tại Dublin City University',
      'Các chứng chỉ và thành tích đã được chứng thực của bạn là gì?'
    ]
  },
  {
    id: 'lounge',
    titleEn: 'Lo-Fi Lounge & Contact Hub',
    titleVi: 'Phòng Lo-Fi & Trạm Liên Hệ',
    subtitleEn: 'Procedural Web Audio Synth & Direct Hanoi Comms',
    subtitleVi: 'Bộ tổng hợp âm thanh Web Audio & Kênh liên hệ trực tiếp',
    iconName: 'Headphones',
    color: 'from-purple-600 to-violet-800',
    glowColor: '#A855F7',
    mapX: 76,
    mapY: 76,
    dialogueIntroEn: 'Relax with generative Web Audio chill beats, focus Pomodoro timer, or connect directly via hoangcaominh27@gmail.com.',
    dialogueIntroVi: 'Thư giãn với âm thanh Web Audio tự sinh, đồng hồ Pomodoro hoặc kết nối trực tiếp qua hoangcaominh27@gmail.com.',
    recommendedQueriesEn: [
      'What is the best way to contact Hoang for collaboration?',
      'How does this procedural Web Audio synthesizer work?',
      'What is your availability for freelance or full-time roles?'
    ],
    recommendedQueriesVi: [
      'Cách thuận tiện nhất để liên hệ và hợp tác với Hoàng?',
      'Bộ tổng hợp âm thanh Web Audio API này được lập trình thế nào?',
      'Khả năng nhận dự án hoặc làm việc toàn thời gian của bạn?'
    ]
  },
  {
    id: 'shipyard',
    titleEn: 'AI Workflows & Stack',
    titleVi: 'Quy Trình AI & Công Nghệ',
    subtitleEn: 'Real Production Pipelines, Agentic AI Stack & Open-Source Tooling',
    subtitleVi: 'Quy Trình Sản Xuất Thực Tế, Hệ Sinh Thái AI & Công Cụ Mã Nguồn Mở',
    iconName: 'Orbit',
    color: 'from-sky-500 to-blue-800',
    glowColor: '#38BDF8',
    mapX: 32,
    mapY: 78,
    dialogueIntroEn: 'Docked at the Remote Orbital Shipyard. Review autonomous GitHub synchronization, antigravity.yaml execution manifests, and automated batch video pipelines.',
    dialogueIntroVi: 'Đã cập bến Trạm Vũ Trụ Quỹ Đạo. Khám phá quy trình đồng bộ hóa GitHub tự động, manifest antigravity.yaml và pipeline dựng video hàng loạt.',
    recommendedQueriesEn: [
      'Explain the AntiGravity, Claude Code, and Codex orchestration architecture',
      'What is antigravity.yaml and how does it automate video rendering?',
      'How do you run local headless video stitching via CLI?'
    ],
    recommendedQueriesVi: [
      'Giải thích kiến trúc điều phối AntiGravity, Claude Code và Codex',
      'antigravity.yaml là gì và nó tự động hoá dựng video ra sao?',
      'Cách bạn chạy render video tự động không cần giao diện qua CLI?'
    ]
  },
  {
    id: 'projects',
    titleEn: 'AI Projects Lab',
    titleVi: 'Phòng Lab Dự Án AI',
    subtitleEn: '2027 Interoperable GitHub AI Ecosystem: Pipeline A, Growth Ops & Language Dojo',
    subtitleVi: 'Hệ Sinh Thái AI GitHub Liên Thông 2027: Pipeline A, Growth Ops & Language Dojo',
    iconName: 'Cpu',
    color: 'from-teal-500 to-cyan-800',
    glowColor: '#14B8A6',
    mapX: 72,
    mapY: 22,
    dialogueIntroEn: 'Welcome to the AI Projects Lab! Explore the 2027 interoperable GitHub & Cloudflare Pages ecosystem with Dual-AI mode and Dual Handoff.',
    dialogueIntroVi: 'Chào mừng tới Phòng Lab Dự Án AI! Khám phá hệ sinh thái ứng dụng AI liên thông 2027 trên GitHub Pages & Cloudflare Pages với Dual-AI và Dual Handoff.',
    recommendedQueriesEn: [
      'Which AI creator tools have you built on GitHub?',
      'Tell me about the Avada Commerce AI Growth & CS apps',
      'How does Dual-Mode (Instant Demo + BYOK) work?'
    ],
    recommendedQueriesVi: [
      'Bạn đã xây dựng những công cụ AI Creator nào trên GitHub?',
      'Chia sẻ về bộ công cụ AI Marketing & CS cho Avada Commerce',
      'Kiến trúc Dual-Mode hoạt động như thế nào?'
    ]
  }
];

export const PIPELINE_STEPS_DATA: PipelineStep[] = [
  {
    id: 'step-nlp',
    stepNumber: '01',
    titleEn: 'SQLite WAL & Stream Ingest',
    titleVi: 'Lưu Trữ SQLite WAL & Tải Luồng',
    tool: 'Python + yt-dlp + Tesseract OCR',
    descriptionEn: 'Checks global_video_registry.db by file hash to avoid duplicates, pulls 1080p/4K clips, and classifies scenes via OCR.',
    descriptionVi: 'Kiểm tra trùng lặp trên global_video_registry.db, tải clip 1080p/4K và phân loại cảnh bằng OCR.',
    sampleLog: '[sqlite-wal] Hash verified in global_video_registry.db · yt-dlp stream ready (0 duplicates)',
    durationMs: 1200
  },
  {
    id: 'step-voice',
    stepNumber: '02',
    titleEn: 'Edge-TTS & Whisper Sync',
    titleVi: 'Giọng Đọc Edge-TTS & Phụ Đề Whisper',
    tool: 'Azure Edge-TTS + OpenAI Whisper',
    descriptionEn: 'Creates multilingual neural narration with Edge-TTS and aligns millisecond karaoke .ass subtitles using Whisper.',
    descriptionVi: 'Tạo giọng đọc đa ngôn ngữ bằng Edge-TTS và căn chỉnh phụ đề karaoke .ass theo từng mili-giây bằng Whisper.',
    sampleLog: '[whisper] Aligned 15.2s Edge-TTS narration to karaoke .ass track (±1ms accuracy)',
    durationMs: 1400
  },
  {
    id: 'step-hyperframes',
    stepNumber: '03',
    titleEn: 'Flow AI Pro & HyperFrames',
    titleVi: 'Flow AI Pro & Render HyperFrames',
    tool: 'Flow AI Pro + Veo 3 + HyperFrames CLI',
    descriptionEn: 'Generates Style-Lock art via Flow AI Pro & Veo 3, then renders HTML/GSAP motion overlays at 60 FPS.',
    descriptionVi: 'Tạo ảnh Style-Lock qua Flow AI Pro & Veo 3, rồi kết xuất hiệu ứng chuyển động HTML/GSAP ở 60 FPS.',
    sampleLog: '[hyperframes] Rendering 900 frames @ 1080x1920 60fps with Flow AI Pro visuals...',
    durationMs: 2000
  },
  {
    id: 'step-concat',
    stepNumber: '04',
    titleEn: 'FFmpeg Audio Mix & Burn',
    titleVi: 'Trộn Âm Thanh & Đóng Gói FFmpeg',
    tool: 'FFmpeg + ffprobe (-14 LUFS)',
    descriptionEn: 'Mixes voice, SFX, and ducked music at -14 LUFS and burns kinetic .ass subtitles into 16:9 & 9:16 masters.',
    descriptionVi: 'Trộn giọng đọc, SFX và nhạc nền chuẩn -14 LUFS, dập phụ đề động cho cả 16:9 và 9:16.',
    sampleLog: '[ffmpeg] Normalized audio (-14.0 LUFS) + burned .ass subtitles across 16:9 & 9:16 streams',
    durationMs: 1600
  },
  {
    id: 'step-export',
    stepNumber: '05',
    titleEn: 'Studio Master & Publish',
    titleVi: 'Xuất Bản Thành Phẩm Studio',
    tool: '550+ Automated Videos Shipped',
    descriptionEn: 'Verifies bitrate with ffprobe, pairs high-CTR thumbnails, and logs the finished release to the studio registry.',
    descriptionVi: 'Kiểm tra bitrate bằng ffprobe, ghép thumbnail CTR cao và ghi nhận bản xuất bản vào kho studio.',
    sampleLog: '[export] Master studio_short_551.mp4 [34.8 MB] verified & logged to SQLite WAL.',
    durationMs: 1000
  }
];

export const SKILL_TREE_DATA: SkillTreeNode[] = [
  // Flagship Capabilities: AI Game Creation & Content Automation
  {
    id: 'ai-game-dev',
    name: 'AI Video Game Creation & Direction',
    branch: 'frontend_3d',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 86,
    descriptionEn: 'Creating playable video games with AI—narrative state machines, procedural Canvas/WebGL visuals, and VO-synced cutscenes.',
    descriptionVi: 'Sáng tạo game AI hoàn chỉnh—máy trạng thái cốt truyện, đồ họa Canvas/WebGL lập trình thuần và cắt cảnh đồng bộ giọng đọc.',
    highlightProjects: ['Midnight Express: Trans-Siberian', 'Football: Fantastic FCs', 'Ready, Soldier'],
    iconName: 'Gamepad2'
  },
  {
    id: 'content-automation',
    name: 'End-to-End Content Automation',
    branch: 'systems',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 84,
    descriptionEn: 'Automating content production from NLP scripts and neural voiceovers to programmatic video rendering and multi-platform publishing.',
    descriptionVi: 'Tự động hóa sản xuất nội dung từ kịch bản NLP, giọng đọc AI đến render video lập trình và xuất bản đa nền tảng.',
    highlightProjects: ['YouTube Shorts Factory', 'Automated Post-Production Pipeline'],
    iconName: 'Workflow'
  },
  {
    id: 'hyperframes-concat',
    name: 'Hyperframes, Remotion & Concat Pipelines',
    branch: 'video_ai',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 83,
    descriptionEn: 'Programmatic code-to-video rendering via Hyperframes & Remotion and automated multi-clip stitching using Concat.',
    descriptionVi: 'Dựng video tự động từ mã lập trình bằng Hyperframes, Remotion và ghép đa phân đoạn bằng Concat.',
    highlightProjects: ['Automated Shorts Pipeline', 'Dynamic TVC Generator'],
    iconName: 'Video'
  },
  {
    id: 'video-editing-cinematic',
    name: 'Cinematic Video Editing (6+ Years)',
    branch: 'video_ai',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 88,
    descriptionEn: 'Storyboarding, sound design, color grading, multi-camera setups, retention pacing, and viral editing.',
    descriptionVi: 'Biên tập video điện ảnh, kịch bản phân cảnh, thiết kế âm thanh, chỉnh màu và nhịp điệu giữ chân người xem.',
    highlightProjects: ['Lotus Media (72k Subs)', 'Chuyên Education TVCs', 'ECI Holdings (52 Videos)'],
    iconName: 'Film'
  },
  {
    id: 'ai-gen-models',
    name: 'Generative AI Video & Voice (VEO3, Kling, Edge TTS)',
    branch: 'video_ai',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 87,
    descriptionEn: 'Advanced prompt engineering, style-lock character persistence, camera motions, and neural voice synthesis.',
    descriptionVi: 'Làm chủ prompt AI video thế hệ mới, kỹ thuật Style-Lock giữ mặt nhân vật và tổng hợp giọng nói AI.',
    highlightProjects: ['Deviation Lab Style-Lock', 'AI Speaking Competition TVC'],
    iconName: 'Sparkles'
  },
  {
    id: 'antigravity-ops',
    name: 'Agentic AI Workflows (AntiGravity, Claude Code)',
    branch: 'systems',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 85,
    descriptionEn: 'Multi-agent orchestration, YAML execution manifests, automated QA checks, and AI-assisted rapid prototyping.',
    descriptionVi: 'Điều phối đa tác nhân AI, cấu hình YAML tự động, kiểm thử tự động và tạo mẫu sản phẩm nhanh.',
    highlightProjects: ['AntiGravity AI Workflows', 'Portfolio 2.5D Engine'],
    iconName: 'Cpu'
  },
  {
    id: 'python-automation',
    name: 'Python Scripting & Media Automation',
    branch: 'systems',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 82,
    descriptionEn: 'Batch file processors, headless browser scraping, API integrations, and automated media asset pipelines.',
    descriptionVi: 'Kịch bản xử lý hàng loạt, tích hợp API, tự động hóa tác vụ hệ thống và xử lý tài nguyên media.',
    highlightProjects: ['Shorts Stitcher', 'Customer Review Summarizer'],
    iconName: 'FileCode'
  },
  {
    id: 'react-threejs',
    name: 'React 19, TypeScript & 2.5D/3D WebGL',
    branch: 'frontend_3d',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 81,
    descriptionEn: 'Modern React SPA architecture, interactive 2.5D Canvas & 3D Three.js/WebGL worlds, Tailwind styling, and game loops.',
    descriptionVi: 'Kiến trúc React SPA hiện đại, đồ họa Canvas 2.5D & WebGL/Three.js tương tác, Tailwind CSS và vòng lặp game.',
    highlightProjects: ['2.5D Game Portfolio', 'Major Project WebGL (DCU)', 'Interactive Dashboards'],
    iconName: 'Box'
  },
  {
    id: 'unity-engine',
    name: 'Unity 3D / 2D Game Engine',
    branch: 'frontend_3d',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 84,
    descriptionEn: 'C# scripting, gameplay loops, UI Canvas, physics, WebGL export, and educational gamification.',
    descriptionVi: 'Lập trình C# trong Unity, vòng lặp gameplay, giao diện UI, xuất bản WebGL và trò chơi giáo dục.',
    highlightProjects: ['The Post (Unity 6)', 'Grammar MCQ Test (PTIT)'],
    iconName: 'Gamepad'
  },
  {
    id: 'rust-dev',
    name: 'Rust Systems & CLI Tooling',
    branch: 'systems',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 86,
    descriptionEn: 'High-performance memory-safe systems programming, CLI tooling, binary inspection, and performance optimization.',
    descriptionVi: 'Lập trình hệ thống hiệu năng cao, an toàn bộ nhớ, phát triển công cụ CLI và tối ưu hiệu năng.',
    highlightProjects: ['Universal Modder Engine', 'CLI Automated Toolchains'],
    iconName: 'Terminal'
  },
  {
    id: 'brand-strategy',
    name: 'Brand Strategy & Content Architecture',
    branch: 'growth',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 85,
    descriptionEn: 'Repositioning brand models, content pillar frameworks, and high-converting video formats across 5+ brands.',
    descriptionVi: 'Tái định vị thương hiệu, xây dựng Content Pillars và mô hình video chuyển đổi doanh thu cho hơn 5 thương hiệu.',
    highlightProjects: ['Chuyên Education Rebrand', 'Avada Commerce E-commerce Funnel'],
    iconName: 'TrendingUp'
  },
  {
    id: 'bilingual-mastery',
    name: 'Bilingual Communication (IELTS 7.5 / TOEIC 960)',
    branch: 'growth',
    level: 'Advanced',
    levelVi: 'Nâng cao',
    masteryPercent: 88,
    descriptionEn: 'Professional bilingual English & Vietnamese technical writing, localization, and international media research.',
    descriptionVi: 'Viết nội dung kỹ thuật song ngữ Anh - Việt chuyên nghiệp, bản địa hóa và nghiên cứu truyền thông quốc tế.',
    highlightProjects: ['DCU Master Thesis Honours', 'Cryptoday 1,000+ Articles'],
    iconName: 'Globe'
  }
];

export const QUEST_LOG_DATA: QuestItem[] = [
  {
    id: 'quest-luke1618-studio',
    role: 'FOUNDER & LEAD AI VIDEO PIPELINE ARCHITECT',
    roleVi: 'Nhà Sáng Lập & Kỹ Sư Trưởng Kiến Trúc Pipeline Video AI',
    company: 'Automated YouTube Video Studio (@luke1618gamer · Hanoi, Vietnam)',
    period: 'Jul 2026 - Present',
    periodVi: 'Tháng 7/2026 – Hiện tại',
    status: 'Active',
    xpReward: 4000,
    questRank: 'S-Rank',
    summaryEn: 'Architected a headless Python + FFmpeg + Whisper + Edge-TTS + SQLite WAL YouTube production studio producing 550+ unique videos with zero duplication.',
    summaryVi: 'Thiết kế hệ thống sản xuất video YouTube tự động hóa hoàn toàn bằng Python, FFmpeg, Whisper, Edge-TTS và SQLite WAL với hơn 550 video độc bản.',
    achievements: [
      'Engineered an end-to-end headless media orchestrator (Python, FFmpeg, ffprobe) converting 1080p/4K gaming footage across 16:9 and 9:16 Shorts with multi-channel audio mixing.',
      'Deployed OpenAI Whisper millisecond-accurate karaoke ASS subtitle alignment and zero-marginal-cost Microsoft Azure Edge-TTS multilingual voice narration.',
      'Built SQLite Write-Ahead Logging (WAL) concurrency registry (global_video_registry.db) with hash deduplication, yt-dlp stream ingestion, Tesseract OCR classification, and Gemini API research agents.'
    ],
    achievementsVi: [
      'Xây dựng engine điều phối media headless bằng Python, FFmpeg và ffprobe xử lý cảnh quay 1080p/4K linh hoạt 16:9 và 9:16 Shorts kèm hòa âm đa kênh.',
      'Triển khai căn chỉnh phụ đề karaoke ASS chính xác từng mili-giây bằng OpenAI Whisper và tổng hợp giọng đọc đa ngôn ngữ Microsoft Azure Edge-TTS.',
      'Thiết kế cơ sở dữ liệu SQLite WAL (global_video_registry.db) chống trùng lặp, thu thập stream yt-dlp, phân loại khung hình Tesseract OCR và trợ lý nghiên cứu Gemini API.'
    ],
    lootLinks: [
      { name: 'YouTube Studio (@luke1618gamer)', url: 'https://www.youtube.com/@luke1618gamer', type: 'youtube' }
    ]
  },
  {
    id: 'quest-chuyen',
    role: 'MULTIMEDIA STRATEGIST & AI CONTENT CREATOR',
    roleVi: 'Chiến Lược Gia Đa Phương Tiện & Sáng Tạo Nội Dung AI',
    company: 'Chuyên Education Center (Hanoi, Vietnam)',
    period: 'May 2026 - Jun 2026',
    periodVi: 'Tháng 5/2026 - Tháng 6/2026',
    status: 'Completed',
    xpReward: 2500,
    questRank: 'S-Rank',
    summaryEn: 'Repositioned educational brand model from single tutor to premium multi-brand educational system. Standardized AI voice cloning & style-lock video pipelines.',
    summaryVi: 'Tái định vị mô hình giáo dục sang hệ thống đa thương hiệu cao cấp. Chuẩn hóa quy trình AI Voice Cloning & Style-Lock video.',
    achievements: [
      'Repositioned brand model into a premium educational system across 3 core brands (Gia sư Ms. Chuyên, Bean English, Chuyên Education).',
      'Integrated AI Voice Cloning and AI Visual Libraries into video production workflows with Kling AI, Runway ML, and Veo3.',
      'Standardized multi-camera setups (multi-shot, drone shot, orbit tracking, logo morphing) and Style-Lock character continuity.',
      'Built and upgraded personalized AI Chatbots and published 2 educational apps on Google AI Studio.',
      'Produced multimedia TVCs across 5 major brands and recovered business storage assets via Google appeals.'
    ],
    achievementsVi: [
      'Tái định vị thành công mô hình giáo dục thành hệ thống cao cấp với 3 thương hiệu trụ cột (Gia sư Ms. Chuyên, Bean English, Chuyên Education).',
      'Tích hợp quy trình AI Voice Cloning và thư viện thị giác AI vào sản xuất video với Kling AI, Runway ML và Veo3.',
      'Chuẩn hóa kỹ thuật quay đa góc máy (multi-shot, flycam, xoay quỹ đạo, biến đổi logo) và tính năng Style-Lock đảm bảo nhân vật liền mạch.',
      'Xây dựng và nâng cấp hệ thống AI Chatbot cá nhân hóa, xuất bản 2 ứng dụng giáo dục trên Google AI Studio.',
      'Sản xuất các thước phim TVC đa phương tiện cho 5 thương hiệu và khôi phục thành công kho lưu trữ dữ liệu doanh nghiệp.'
    ],
    lootLinks: [
      { name: 'Google Drive Asset Vault', url: 'https://drive.google.com/drive/folders/1JLeemFDS4cda0RMqv8Wd-ko_uD3Y57_N', type: 'drive' },
      { name: 'YouTube Demo Showcase', url: 'https://www.youtube.com/watch?v=p_pr8RI3T-c', type: 'youtube' }
    ]
  },
  {
    id: 'quest-deviation',
    role: 'AI CONTENT CREATOR',
    roleVi: 'Chuyên Viên Sáng Tạo Nội Dung AI',
    company: 'Deviation Lab (Hanoi, Vietnam)',
    period: 'Mar 2026 - Mar 2026',
    periodVi: 'Tháng 3/2026',
    status: 'Completed',
    xpReward: 1800,
    questRank: 'A-Rank',
    summaryEn: 'Pioneered Style-Lock generation frameworks across Flow AI, Higgsfield, and ElevenLabs to cut production cycles by 60% while enhancing aesthetic consistency.',
    summaryVi: 'Tiên phong thiết lập khung Style-Lock trên Flow AI, Higgsfield và ElevenLabs, rút ngắn 60% chu kỳ sản xuất và đảm bảo tính nhất quán.',
    achievements: [
      'Utilized cutting-edge AI pipelines (Flow AI, Higgsfield, ElevenLabs) to compress video creation lifecycles by 60%.',
      'Conceptualized and integrated "Style-Lock" rules guaranteeing continuity across backgrounds, color grades, and characters.',
      'Standardized lean post-production procedures on CapCut blending cinematic pacing with AI components.'
    ],
    achievementsVi: [
      'Ứng dụng các quy trình AI video tiên tiến nhất (Flow AI, Higgsfield, ElevenLabs) để rút ngắn 60% chu kỳ sản xuất nội dung.',
      'Thiết lập và chuẩn hóa bộ quy tắc "Style-Lock" đảm bảo tính đồng nhất tuyệt đối về bối cảnh, bảng màu và nhân vật xuyên suốt các cảnh quay.',
      'Xây dựng quy trình hậu kỳ tinh gọn trên CapCut, kết hợp hài hòa giữa nhịp điệu điện ảnh chuyên nghiệp và các công cụ AI thế hệ mới.'
    ],
    lootLinks: [
      { name: 'AI HTML Video Showcase (Remotion · Hyperframes)', url: 'https://www.youtube.com/shorts/SfQYA6_Maw4', type: 'youtube' },
      { name: 'AI Video Playlist (VEO3, Kling, Higgsfield)', url: 'https://www.youtube.com/playlist?list=PL8l48rFpYhhaFUDxydFt2tTY55rpb9rWi', type: 'youtube' }
    ]
  },
  {
    id: 'quest-duonglinh',
    role: 'COMMUNICATIONS SPECIALIST & PROJECT COORDINATOR',
    roleVi: 'Chuyên Viên Truyền Thông & Quản Trị Dự Án',
    company: 'Duong Linh Group (Hai Phong, Vietnam)',
    period: 'Dec 2025 - Jan 2026',
    periodVi: 'Tháng 12/2025 - Tháng 1/2026',
    status: 'Completed',
    xpReward: 2000,
    questRank: 'A-Rank',
    summaryEn: 'Led 4K corporate video productions, authored technical factory training handbooks, and coordinated green/sustainability field data.',
    summaryVi: 'Chỉ đạo sản xuất video doanh nghiệp 4K, biên soạn sổ tay đào tạo kỹ thuật an toàn nhà máy và điều phối dữ liệu dự án xanh.',
    achievements: [
      'Styled entire digital brand layouts and printed collateral alongside 4K corporate video productions.',
      'Penned and published comprehensive training packets for the An Lac factory (ISO quality & workplace safety).',
      'Led multimedia coverage for enterprise milestones, CSR campaigns, and international export weighbridge data coordination.'
    ],
    achievementsVi: [
      'Thiết kế toàn bộ ấn phẩm số, ấn phẩm in ấn và chỉ đạo sản xuất các thước phim giới thiệu doanh nghiệp chuẩn 4K.',
      'Biên soạn và xuất bản bộ cẩm nang đào tạo kỹ thuật an toàn toàn diện cho nhà máy An Lạc (ISO & An toàn lao động).',
      'Chủ trì chiến dịch truyền thông đa phương tiện, điều phối hiện trường các dự án xanh, tái trồng rừng và dữ liệu trạm cân xuất khẩu.'
    ],
    lootLinks: [
      { name: 'Google Drive Enterprise Folder', url: 'https://drive.google.com/drive/folders/1kLUYpGsSFCWE6-R4HZf7keQ5tPZVxef9?usp=drive_link', type: 'drive' }
    ]
  },
  {
    id: 'quest-avada',
    role: 'CONTENT CREATOR & AI TOOL BUILDER',
    roleVi: 'Chuyên Viên Sáng Tạo Nội Dung & Công Cụ AI',
    company: 'Avada Commerce (Hanoi, Vietnam)',
    period: 'Oct 2025 - Oct 2025',
    periodVi: 'Tháng 10/2025',
    status: 'Completed',
    xpReward: 1600,
    questRank: 'A-Rank',
    summaryEn: 'Built internal AI tools including Shopify Growth Video Idea Generator and Customer Review Summarizer to automate e-commerce growth loops.',
    summaryVi: 'Xây dựng công cụ AI nội bộ gồm Shopify Growth Video Idea Generator và Customer Review Summarizer để tự động hóa phễu tăng trưởng.',
    achievements: [
      'Spearheaded internal AI product workflows, creating specialized tools like Shopify Growth Video Idea Generator.',
      'Directed content blueprints on YouTube, structuring agile video production methods and SEO optimization.'
    ],
    achievementsVi: [
      'Khởi xướng và phát triển các công cụ AI nội bộ chuyên biệt như Shopify Growth Video Idea Generator giúp đội ngũ marketing tăng tốc lên ý tưởng.',
      'Chỉ đạo định hướng nội dung dài hạn trên kênh YouTube, tối ưu hóa quy trình quay dựng và SEO video.'
    ]
  },
  {
    id: 'quest-tbgroup',
    role: 'ENGLISH EDITOR',
    roleVi: 'Biên Tập Viên Tiếng Anh',
    company: 'TB Group (Hanoi, Vietnam)',
    period: 'Jul 2023 - Jan 2024',
    periodVi: 'Tháng 7/2023 – Tháng 1/2024',
    status: 'Completed',
    xpReward: 1700,
    questRank: 'A-Rank',
    summaryEn: 'Edited and proofread 400+ academic, economics, and technology articles in 6 months while establishing internal editorial standards.',
    summaryVi: 'Hiệu đính và biên tập hơn 400 bài viết học thuật, kinh tế và công nghệ trong 6 tháng, xây dựng quy chuẩn biên tập nội bộ.',
    achievements: [
      'Edited and refined over 400 academic, economic, and technology articles within 6 months.',
      'Established internal editorial style guidelines and collaborated cross-functionally to boost publishing throughput.'
    ],
    achievementsVi: [
      'Trực tiếp hiệu đính, biên tập hơn 400 bài viết học thuật, kinh tế và công nghệ chỉ trong 6 tháng.',
      'Xây dựng quy chuẩn biên tập nội bộ và phối hợp chặt chẽ giữa các phòng ban để nâng cao năng suất xuất bản.'
    ]
  },
  {
    id: 'quest-cryptoday',
    role: 'NEWS EDITOR & MARKET ANALYST',
    roleVi: 'Biên Tập Viên Tin Tức & Phân Tích Thị Trường',
    company: 'Cryptoday Vietnam (Hanoi, Vietnam)',
    period: 'Jun 2022 - May 2023',
    periodVi: 'Tháng 6/2022 – Tháng 5/2023',
    status: 'Completed',
    xpReward: 2400,
    questRank: 'S-Rank',
    summaryEn: 'Authored 1,000+ deep-dive articles on Cryptocurrency, Blockchain, and Digital Economy, driving massive organic search traffic.',
    summaryVi: 'Nghiên cứu và sáng tạo hơn 1.000 bài viết chuyên sâu về Tiền mã hóa, Blockchain và Kinh tế số, mang lại lượng truy cập tự nhiên bùng nổ.',
    achievements: [
      'Researched and authored 1,000+ in-depth articles covering Cryptocurrency, Blockchain, and Digital Economy.',
      'Interviewed founders and technical leaders, translating complex whitepapers into accessible editorial reports.',
      'Built internal Canva infographic guidelines and onboarding playbooks to accelerate editorial ramp-up.'
    ],
    achievementsVi: [
      'Nghiên cứu và sáng tạo hơn 1.000 bài viết chuyên sâu về thị trường Tiền mã hóa, Blockchain và Kinh tế số.',
      'Trực tiếp phỏng vấn các nhà sáng lập, chuyên gia công nghệ và chuyển hóa tài liệu whitepaper phức tạp thành nội dung đại chúng.',
      'Thiết kế bộ quy chuẩn đồ họa thông tin và tài liệu đào tạo tác nghiệp trên Canva cho nhân sự mới.'
    ]
  },
  {
    id: 'quest-eci',
    role: 'VIDEO EDITOR & MEDIA TEAM LEAD',
    roleVi: 'Biên Tập Viên Video',
    company: 'ECI Holdings JSC (Hanoi, Vietnam)',
    period: 'Feb 2022 - Apr 2022',
    periodVi: 'Tháng 2/2022 – Tháng 4/2022',
    status: 'Completed',
    xpReward: 1500,
    questRank: 'A-Rank',
    summaryEn: 'Led a 4-person media production team to deliver 52 digital finance & blockchain videos on schedule, boosting engagement by 40%.',
    summaryVi: 'Dẫn dắt nhóm sản xuất 4 nhân sự hoàn thành đúng tiến độ 52 video tài chính số & blockchain, tăng 40% tỷ lệ tương tác.',
    achievements: [
      'Led a 4-person media production team delivering 52 high-clarity digital finance and blockchain videos.',
      'Directed tutorial video formats that increased audience interaction and watch time by 40%.'
    ],
    achievementsVi: [
      'Dẫn dắt nhóm sản xuất 4 nhân sự hoàn thành đúng tiến độ 52 video chuyên sâu về tài chính số và blockchain.',
      'Chỉ đạo sản xuất các video hướng dẫn (tutorials), giúp tăng 40% tỷ lệ tương tác và thời lượng xem.'
    ]
  },
  {
    id: 'quest-pinetree',
    role: 'VIDEO EDITOR (PART TIME)',
    roleVi: 'Biên Tập Viên Video (Bán Thời Gian)',
    company: 'Pinetree Securities (Hanoi, Vietnam)',
    period: 'Dec 2020 - Apr 2021',
    periodVi: 'Tháng 12/2020 – Tháng 4/2021',
    status: 'Completed',
    xpReward: 1400,
    questRank: 'A-Rank',
    summaryEn: 'Produced subtitled financial education videos, motion graphics, thumbnails, color grading, and audio mastering for YouTube.',
    summaryVi: 'Thực hiện phụ đề, đồ họa chuyển động, thiết kế thumbnail, chỉnh màu và chuẩn hóa âm thanh cho các video chứng khoán trên YouTube.',
    achievements: [
      'Delivered motion graphics, subtitles, and high-CTR thumbnails for stock market education videos under strict compliance deadlines.',
      'Applied broadcast color grading and audio normalization praised by leadership and retail investors.'
    ],
    achievementsVi: [
      'Thực hiện chèn phụ đề, đồ họa chuyển động (motion graphics) và thiết kế thumbnail cho các video kiến thức chứng khoán trên YouTube.',
      'Ứng dụng kỹ thuật chỉnh màu chuyên nghiệp và chuẩn hóa âm thanh, nhận đánh giá cao từ ban lãnh đạo và khách hàng.'
    ]
  },
  {
    id: 'quest-lotus',
    role: 'SENIOR VIDEO EDITOR (FULL TIME)',
    roleVi: 'Biên Tập Viên Video Cao Cấp (Toàn Thời Gian)',
    company: 'Lotus Media (Hanoi, Vietnam)',
    period: 'Oct 2018 - Jan 2022',
    periodVi: 'Tháng 10/2018 - Tháng 1/2022',
    status: 'Completed',
    xpReward: 3500,
    questRank: 'S-Rank',
    summaryEn: 'Grew YouTube channel from 1,000 to 72,000+ subscribers (+7,100%) through viral narrative editing, high-retention pacing, and end-to-end post-production.',
    summaryVi: 'Tăng trưởng kênh YouTube từ 1.000 lên hơn 72.000 người đăng ký (+7.100%) nhờ kỹ thuật dựng video giữ chân người xem và quản lý hậu kỳ chuyên nghiệp.',
    achievements: [
      'Led end-to-end video editing projects from storyboard to final color grading and digital audio mastering.',
      'Increased primary YouTube channel subscribers from 1,000 to 72,000+ (+7,100% growth).',
      'Managed multiple parallel digital channels, optimizing hooks, pacing, and YouTube retention algorithms.'
    ],
    achievementsVi: [
      'Giám sát toàn bộ quy trình hậu kỳ từ storyboard kịch bản phân cảnh, dựng thô, làm màu đến hòa âm kỹ thuật số.',
      'Tăng trưởng ngoạn mục kênh YouTube chính từ 1.000 lên hơn 72.000 người đăng ký thực tế (tăng trưởng 7.100%).',
      'Quản lý đồng thời nhiều kênh nội dung số, tối ưu nhịp điệu cắt dựng (pacing), hook mở đầu và thuật toán giữ chân người xem.'
    ]
  }
];

export const TRADING_CARDS: TradingCardItem[] = [
  {
    id: 'card-ai-html-video',
    title: 'AI HTML Video Showcase (Remotion · Hyperframes · Concat)',
    categoryEn: 'AI Video Engineering',
    categoryVi: 'Kỹ Thuật Video AI',
    type: 'youtube',
    url: 'https://www.youtube.com/shorts/SfQYA6_Maw4',
    readTimeEstimate: '1 min video',
    tags: ['Remotion', 'Hyperframes', 'Concat', 'HTML Video', 'AI Post-Production', 'YouTube Shorts'],
    descriptionEn: 'Showcase demonstrating programmatic AI HTML video generation combining Remotion, Hyperframes, and Concat stitchers—fusing web technologies, CSS kinetic typography, and automated rendering pipelines.',
    descriptionVi: 'Video showcase kỹ thuật sản xuất video AI bằng HTML/CSS qua Remotion, Hyperframes và Concat—kết hợp công nghệ web, chuyển động kinetic và quy trình xuất bản tự động.',
    featured: true
  },
  {
    id: 'card-shopify-generator',
    title: 'Shopify Growth Video Idea Generator',
    categoryEn: 'AI Growth Tool',
    categoryVi: 'Công cụ Tăng Trưởng AI',
    type: 'demo',
    url: 'https://mrluke1618.github.io/shopify-growth-video-idea-generator-v2/',
    readTimeEstimate: '2 min read',
    tags: ['Pipeline A', 'Dual-AI', 'Dual Handoff', 'Shopify', 'React'],
    descriptionEn: 'Pipeline A Step 2 app: generates high-converting Shopify video hooks, keyword clusters, and scripts with Dual-AI mode and Dual Handoff to Storyboard AI.',
    descriptionVi: 'Bước 2 trong Pipeline A: tự động tạo hook video Shopify, bộ từ khóa và kịch bản với chế độ Dual-AI và Dual Handoff sang Storyboard AI.',
    featured: true
  },
  {
    id: 'card-content-compass',
    title: 'Content Compass',
    categoryEn: 'AI Intelligence App',
    categoryVi: 'Ứng dụng AI Phân Tích',
    type: 'demo',
    url: 'https://mrluke1618.github.io/content-compass/',
    readTimeEstimate: '2 min read',
    tags: ['Pipeline A', 'Dual-AI', 'Dual Handoff', 'Content Strategy'],
    descriptionEn: 'Pipeline A Step 1 command deck: turns campaign goals into strategy briefs and KPI pillars with Zero-Key Demo + Gemini BYOK and Dual Handoff.',
    descriptionVi: 'Bước 1 trong Pipeline A: biến mục tiêu chiến dịch thành bản tóm tắt chiến lược và KPI với Dual-AI và Dual Handoff.',
    featured: true
  },
  {
    id: 'card-storyboard-ai',
    title: 'Storyboard AI',
    categoryEn: 'AI Creator Workstation',
    categoryVi: 'Bàn Dựng Phân Cảnh AI',
    type: 'demo',
    url: 'https://mrluke1618.github.io/storyboard-ai/',
    readTimeEstimate: '2 min read',
    tags: ['Pipeline A', 'Dual-AI', 'Dual Handoff', 'Shot Planner'],
    descriptionEn: 'Pipeline A Step 3 workstation: breaks video scripts into visual storyboard panels, shot lists, and character continuity notes with Dual Handoff to AI Audio Studio.',
    descriptionVi: 'Bước 3 trong Pipeline A: tách kịch bản thành các khung phân cảnh, danh sách góc quay và chuyển tiếp Dual Handoff sang AI Audio Studio.',
    featured: true
  },
  {
    id: 'card-ielts-sniper',
    title: 'IELTS Sniper Simulator (ADHD Learning)',
    categoryEn: 'Educational Gaming',
    categoryVi: 'Game Giáo Dục',
    type: 'demo',
    url: 'https://ielts-sniper-simulator-111129719916.asia-southeast1.run.app',
    readTimeEstimate: '3 min read',
    tags: ['AI Simulation', 'Gamification', 'Google Cloud Run', 'ADHD Support'],
    descriptionEn: 'Gamified test-prep simulator engineered with pacing and reward loops specifically tuned for neurodiverse and ADHD students preparing for IELTS.',
    descriptionVi: 'Trình giả lập luyện thi IELTS được thiết kế đặc biệt với vòng lặp khen thưởng kích thích phản hồi cho học sinh ADHD.',
    featured: false
  },
  {
    id: 'card-ai-video-playlist',
    title: 'VEO3, Kling & Higgsfield AI Showcase',
    categoryEn: 'Cinematic AI Reel',
    categoryVi: 'Showcase Video AI',
    type: 'youtube',
    url: 'https://www.youtube.com/playlist?list=PL8l48rFpYhhaFUDxydFt2tTY55rpb9rWi',
    readTimeEstimate: '15 min watch',
    tags: ['VEO3', 'Kling AI', 'Higgsfield', 'Style-Lock', 'ElevenLabs'],
    descriptionEn: 'Curated YouTube playlist exhibiting cinematic generations with consistent character identity and camera motion control.',
    descriptionVi: 'Danh sách phát YouTube tuyển tập các video AI điện ảnh với kỹ thuật giữ nhất quán khuôn mặt nhân vật và điều khiển góc quay.',
    featured: true
  },
  {
    id: 'card-midnight-express',
    title: 'Midnight Express: Trans-Siberian (Playable)',
    categoryEn: 'AI Narrative & Strategy Game',
    categoryVi: 'Game Chiến thuật & Cốt truyện AI',
    type: 'demo',
    url: 'https://midnight-express-trans-siberian.pages.dev/',
    readTimeEstimate: 'Play in browser',
    tags: ['Cloudflare Pages', 'Visual Novel', '20 Episodes', '560 Endings'],
    descriptionEn: '20-episode Art Deco survival-noir rail odyssey with 301 animated scenes, 45 studio voices across 22 languages, 560 endings, and 65+ brass medals.',
    descriptionVi: 'Hành trình đường sắt sinh tồn noir 20 tập với 301 cảnh hoạt họa, 45 giọng lồng tiếng qua 22 ngôn ngữ, 560 kết thúc và 65+ huy chương đồng.',
    featured: true
  },
  {
    id: 'card-echoes-of-vietnam',
    title: 'Echoes of Vietnam (Playable)',
    categoryEn: 'Atmospheric Journey Across Vietnam',
    categoryVi: 'Hành Trình Qua Miền Ký Ức Việt Nam',
    type: 'demo',
    url: 'https://echoes-of-vietnam.pages.dev/',
    readTimeEstimate: 'Play in browser',
    tags: ['Cloudflare Pages', 'Atmospheric', 'Story Journey', 'Lantern'],
    descriptionEn: 'With a warm paper lantern in hand, wander misty peaks, river deltas, and coastal towns across Vietnam to mend forgotten shrines and find your rhythm again.',
    descriptionVi: 'Cầm chiếc đèn lồng giấy ấm áp, bước qua những dãy núi mờ sương, miền sông nước và phố biển Việt Nam để thắp sáng ký ức và tìm lại nhịp sống an yên.',
    featured: true
  },
  {
    id: 'card-football-fantastic-fcs',
    title: 'Football: Fantastic FCs (Playable)',
    categoryEn: 'Stickman Sports RPG',
    categoryVi: 'Game Bóng đá RPG',
    type: 'demo',
    url: 'https://football-fantastic-fcs.pages.dev/',
    readTimeEstimate: 'Play in browser',
    tags: ['Cloudflare Pages', '398 Teams', '16 Modes', '2.5D Set Pieces'],
    descriptionEn: '398 playable clubs and nations across 16 interconnected modes with 2.5D behind-the-kicker free kicks, VAR replay, and a 20-song jukebox.',
    descriptionVi: '398 CLB và đội tuyển quốc gia qua 16 chế độ chơi với đá phạt 2.5D, phòng VAR và kho nhạc 20 bài.',
    featured: true
  },
  {
    id: 'card-last-shift-protocol',
    title: 'Last Shift Protocol (Playable)',
    categoryEn: 'Tactical Survival RPG',
    categoryVi: 'RPG Sinh tồn Chiến thuật',
    type: 'demo',
    url: 'https://last-shift-protocol.pages.dev/',
    readTimeEstimate: 'Play in browser',
    tags: ['Cloudflare Pages', '50 Workers', '80 Cutscenes', '120 Medals'],
    descriptionEn: '50-worker tactical survival RPG featuring 15 crisis zones, 80 animated cutscenes, 120 achievements, and 22-language localization.',
    descriptionVi: 'RPG sinh tồn chiến thuật 50 nhân sự với 15 khu vực khủng hoảng, 80 cắt cảnh hoạt họa và 120 thành tựu qua 22 ngôn ngữ.',
    featured: true
  },
  {
    id: 'card-necrogenesis-zero-hour',
    title: 'Necrogenesis: Zero Hour (Playable)',
    categoryEn: 'Bio-Horror Survival Shooter',
    categoryVi: 'Game Bắn súng Sinh tồn Kinh dị',
    type: 'demo',
    url: 'https://necrogenesis-zero-hour.pages.dev/',
    readTimeEstimate: 'Play in browser',
    tags: ['Cloudflare Pages', 'Survival Horror', '3 Bosses', 'Isometric'],
    descriptionEn: 'Isometric bio-horror survival shooter across 3 containment floors with dynamic flashlight lighting, tactical combat, and 3 multi-phase bosses.',
    descriptionVi: 'Game bắn súng sinh tồn kinh dị góc nhìn isometric qua 3 tầng cách ly với ánh sáng đèn pin động và 3 trùm cuối.',
    featured: true
  },
  {
    id: 'card-foxfire-95',
    title: "Foxfire '95 (Playable)",
    categoryEn: 'Shrine-Breaching Mountain Action',
    categoryVi: 'Hành Động Đền Thờ Núi Cao',
    type: 'demo',
    url: 'https://foxfire-95.pages.dev/',
    readTimeEstimate: 'Play in browser',
    tags: ['Cloudflare Pages', '2.5D Raycaster', 'Katana', 'Shrine FPS'],
    descriptionEn: 'When wild blue foxfire corrupts the mountain shrines, three students fight upward through rain-swept torii gates to rescue Master Sora and share warm bowls by the hearth.',
    descriptionVi: 'Khi hồ ly hỏa xanh làm ô uế những ngôi đền trên núi, ba môn đồ cùng tiến qua cổng torii mưa gió để giải cứu Sư phụ Sora và sưởi ấm bên bếp lửa.',
    featured: true
  },
  {
    id: 'card-isekai-defenders',
    title: 'Isekai Defenders (Playable)',
    categoryEn: 'Tactical Fantasy Defense',
    categoryVi: 'Thủ Thành Chiến Thuật Giả Tưởng',
    type: 'demo',
    url: 'https://isekai-defenders.pages.dev/',
    readTimeEstimate: 'Play in browser',
    tags: ['Cloudflare Pages', 'Fantasy', 'Tower Defense', 'Story Campaign'],
    descriptionEn: 'As crimson rift storms tear across Aethelgard, rally lost earthbound souls alongside Ren and Elira to hold the road before darkness reaches the World-Tree Spire.',
    descriptionVi: 'Khi bão khe nứt đỏ rực xé toạc vương quốc Aethelgard, hãy cùng Ren và Elira tập hợp những linh hồn lạc lối để giữ vững con đường trước Tháp Thế Giới.',
    featured: true
  },
  {
    id: 'card-ready-soldier',
    title: 'Ready, Soldier (Playable)',
    categoryEn: 'Tactical Military Breach & Thriller',
    categoryVi: 'Hành Động Đột Kích Quân Sự',
    type: 'demo',
    url: 'https://ready-soldier.pages.dev/',
    readTimeEstimate: 'Play in browser',
    tags: ['Cloudflare Pages', 'Three.js 3D', 'PiP Scopes', 'Tactical FPS'],
    descriptionEn: "Dropped behind enemy lines as Captain Cole 'Nomad' Reyes, breach rogue sectors under Lt. Kira Chen's overwatch and stop Director Krell's coup before launch.",
    descriptionVi: "Thâm nhập hậu phương địch trong vai Đại úy Cole 'Nomad' Reyes cùng Trung úy Kira Chen để lật tẩy cuộc đảo chính của Tướng Krell trước giờ phóng.",
    featured: true
  },
  {
    id: 'card-glacier-drift',
    title: 'Glacier Drift: Zero-G Alpine (Playable)',
    categoryEn: 'Alpine Snowboarding & Avalanche Escape',
    categoryVi: 'Trượt Tuyết Đỉnh Cao & Thoát Tuyết Lở',
    type: 'demo',
    url: 'https://glacier-drift.pages.dev/',
    readTimeEstimate: 'Play in browser',
    tags: ['Cloudflare Pages', 'Three.js R3F', 'Rapier 3D', 'Plasma Bow'],
    descriptionEn: "Drop into frozen stratospheric ridges under northern lights, shatter target gates with your board-mounted crossbow, and outrun the mountain's roaring avalanches.",
    descriptionVi: 'Lao xuống những sườn núi băng giá dưới ánh cực quang, bắn hạ cổng mục tiêu bằng chiếc nỏ gắn ván và bứt tốc thoát khỏi những trận tuyết lở kinh hoàng.',
    featured: true
  },
  {
    id: 'card-playground-games-playlist',
    title: 'Google Playground AI Games Showcase',
    categoryEn: 'AI Games Video Playlist',
    categoryVi: 'Playlist Video Game AI',
    type: 'youtube',
    url: 'https://www.youtube.com/playlist?list=PLFGWt830Li18',
    readTimeEstimate: '2+ videos',
    tags: ['Google Playground', 'AI Games', 'YouTube', 'Procedural'],
    descriptionEn: 'Official YouTube playlist showcasing gameplay trailers and demos of all AI games published on Google Playground (2 videos live, expanding with upcoming releases).',
    descriptionVi: 'Danh sách phát YouTube chính thức giới thiệu các video gameplay của những tựa game AI đã phát hành trên Google Playground (hiện có 2 video và sẽ tiếp tục cập nhật).',
    featured: true
  },
  {
    id: 'card-major-project-webgl',
    title: 'The Sailboat (DCU Major Project WebGL)',
    categoryEn: 'Academic & 3D WebGL',
    categoryVi: 'Dự án Thạc sĩ WebGL',
    type: 'demo',
    url: 'https://mrluke1618.github.io/Major-Project-WebGL',
    readTimeEstimate: '5 min explore',
    tags: ['WebGL', 'Three.js', 'Dublin City University', 'Honours'],
    descriptionEn: 'Master’s degree major project examining atmospheric soundscapes, interactive WebGL physics, and real-time shader lighting.',
    descriptionVi: 'Dự án tốt nghiệp Thạc sĩ tại Đại học Dublin City kết hợp cảnh quan âm thanh đa chiều và vật lý WebGL tương tác thời gian thực.',
    featured: false
  },
  {
    id: 'card-work-portfolio-doc',
    title: 'Official Comprehensive Work Portfolio',
    categoryEn: 'Document & Case Studies',
    categoryVi: 'Tài liệu Hồ sơ năng lực',
    type: 'doc',
    url: 'https://docs.google.com/document/d/1ZO9BMG0B3p7g_aXBwxDnV92xEyVCbmjk_HJZeSpGKYk/edit?usp=sharing',
    readTimeEstimate: '8 min read',
    tags: ['Google Docs', 'Deep Case Studies', 'Strategy Briefs'],
    descriptionEn: 'Exhaustive written dossiers documenting campaign metrics, brand positioning frameworks, and post-production workflows.',
    descriptionVi: 'Tài liệu chi tiết phân tích số liệu các chiến dịch, cấu trúc định vị thương hiệu và các quy trình hậu kỳ thực tế.',
    featured: false
  },
  {
    id: 'card-google-drive-chuyen',
    title: 'Chuyên Education Media Asset Vault',
    categoryEn: 'Cloud Asset Repository',
    categoryVi: 'Kho Dữ liệu Đám mây',
    type: 'drive',
    url: 'https://drive.google.com/drive/folders/1JLeemFDS4cda0RMqv8Wd-ko_uD3Y57_N',
    readTimeEstimate: '10 min browse',
    tags: ['Google Drive', 'Brand Assets', 'Video Exports', 'Canva Master'],
    descriptionEn: 'Cloud archive containing final 4K renders, brand book guidelines, and Canva Master templates developed for Chuyên Education.',
    descriptionVi: 'Kho lưu trữ đám mây chứa các bản xuất 4K hoàn chỉnh, cẩm nang thương hiệu và các bản mẫu báo cáo Canva Master.',
    featured: false
  }
];
