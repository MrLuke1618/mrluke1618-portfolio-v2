/**
 * Procedural Web Audio API Lo-Fi & Ambient Sound Engine
 * Zero external MP3 / audio assets required.
 * Generates warm Rhodes-like 7th/9th chord progressions, 
 * procedural analog vinyl crackle, gentle room reverb, and rhythmic pulses.
 */

export type LoFiMood =
  | 'latenight'
  | 'elevator'
  | 'cyberpunk'
  | 'binaural'
  | 'chillhop'
  | 'lotus_breeze'
  | 'hoian_lanterns'
  | 'halong_mist'
  | 'shibuya_tape'
  | 'foxfire_shrine'
  | 'trans_siberian'
  | 'pixel_arcade'
  | 'summer_cicada'
  | 'velvet_vinyl'
  | 'orbital_drift'
  | 'bamboo_rain'
  | 'crimson_petal'
  | 'cyber_cafe'
  | 'golden_hour'
  | 'deep_horizon';

export type InstrumentVoice =
  | 'rhodes'
  | 'koto'
  | 'flute'
  | 'marimba'
  | 'guitar'
  | 'synthpad'
  | 'celesta'
  | 'brass'
  | 'chime'
  | 'bassarp';

interface MoodConfig {
  id: LoFiMood;
  nameEn: string;
  nameVi: string;
  instrumentLabelEn: string;
  instrumentLabelVi: string;
  instrument: InstrumentVoice;
  defaultBpm: number;
  descriptionEn: string;
  descriptionVi: string;
  filterCutoff: number; // Hz
  chords: number[][]; // MIDI note frequencies
}

// Frequencies (Hz) for musical notes
const NOTE_FREQ: Record<string, number> = {
  C3: 130.81, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, G3: 196.00, Ab3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
  C4: 261.63, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, G4: 392.00, Ab4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00
};

export const MOOD_CONFIGS: Record<LoFiMood, MoodConfig> = {
  latenight: {
    id: 'latenight',
    nameEn: 'Hanoi Midnight Rhodes',
    nameVi: 'Rhodes Nửa Đêm Hà Nội',
    instrumentLabelEn: 'Rhodes Piano + Sub',
    instrumentLabelVi: 'Piano Điện Rhodes',
    instrument: 'rhodes',
    defaultBpm: 68,
    descriptionEn: 'Mellow Rhodes electric piano chords, soft low-pass filter, and cozy vinyl warmth.',
    descriptionVi: 'Hợp âm piano điện Rhodes ấm áp, lọc âm êm dịu và tiếng nổ đĩa than mộc mạc.',
    filterCutoff: 680,
    chords: [
      [NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
      [NOTE_FREQ.G3, NOTE_FREQ.F4, NOTE_FREQ.B3, NOTE_FREQ.E4],
      [NOTE_FREQ.C3, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4],
      [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.B4]
    ]
  },
  elevator: {
    id: 'elevator',
    nameEn: 'Saigon Rooftop Bossa',
    nameVi: 'Bossa Sân Thượng Sài Gòn',
    instrumentLabelEn: 'Jazz Bells + Bass',
    instrumentLabelVi: 'Chuông Jazz & Bass',
    instrument: 'chime',
    defaultBpm: 82,
    descriptionEn: 'Smooth jazzy bossa progression with shimmering high bells and warm bass groove.',
    descriptionVi: 'Giai điệu bossa jazz mượt mà, tiếng chuông lấp lánh và âm trầm ấm áp.',
    filterCutoff: 1150,
    chords: [
      [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
      [NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4],
      [NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4],
      [NOTE_FREQ.C3, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4]
    ]
  },
  cyberpunk: {
    id: 'cyberpunk',
    nameEn: 'Neon Rain Sector 09',
    nameVi: 'Mưa Đêm Đèn Neon Khu 09',
    instrumentLabelEn: 'Analog Saw + Sub',
    instrumentLabelVi: 'Synth Analog & Sub',
    instrument: 'synthpad',
    defaultBpm: 58,
    descriptionEn: 'Deep sub-bass atmospheric drones, resonant sweeping filters, and synthesized rain.',
    descriptionVi: 'Âm bass điện tử dưới mưa, bộ lọc tần số quét chậm và hồi âm không gian số.',
    filterCutoff: 520,
    chords: [
      [NOTE_FREQ.C3 * 0.5, NOTE_FREQ.C3, NOTE_FREQ.Eb3, NOTE_FREQ.G3, NOTE_FREQ.Bb3, NOTE_FREQ.D4],
      [NOTE_FREQ.Ab3 * 0.5, NOTE_FREQ.Ab3, NOTE_FREQ.C4, NOTE_FREQ.Eb4, NOTE_FREQ.G4, NOTE_FREQ.D4],
      [NOTE_FREQ.F3 * 0.5, NOTE_FREQ.F3, NOTE_FREQ.Ab3, NOTE_FREQ.C4, NOTE_FREQ.Eb4, NOTE_FREQ.G4],
      [NOTE_FREQ.G3 * 0.5, NOTE_FREQ.G3, NOTE_FREQ.C4, NOTE_FREQ.D4, NOTE_FREQ.F4]
    ]
  },
  binaural: {
    id: 'binaural',
    nameEn: 'Zen Monastery Gamma 40Hz',
    nameVi: 'Thiền Viện Sóng Gamma 40Hz',
    instrumentLabelEn: 'Binaural Pad + Bell',
    instrumentLabelVi: 'Pad Binaural & Chuông',
    instrument: 'chime',
    defaultBpm: 52,
    descriptionEn: 'Dual-frequency binaural focus drone (40Hz Gamma & 10Hz Alpha harmonic balance).',
    descriptionVi: 'Sóng âm tần số kép kích thích tập trung sâu và giữ nhịp độ làm việc bền bỉ.',
    filterCutoff: 440,
    chords: [
      [NOTE_FREQ.C3 * 0.5, NOTE_FREQ.G3 * 0.5, NOTE_FREQ.C4, NOTE_FREQ.G4],
      [NOTE_FREQ.Eb3 * 0.5, NOTE_FREQ.Bb3 * 0.5, NOTE_FREQ.Eb4, NOTE_FREQ.Bb4],
      [NOTE_FREQ.F3 * 0.5, NOTE_FREQ.C3, NOTE_FREQ.F4, NOTE_FREQ.C5 * 0.5],
      [NOTE_FREQ.G3 * 0.5, NOTE_FREQ.D3, NOTE_FREQ.G4, NOTE_FREQ.D4]
    ]
  },
  chillhop: {
    id: 'chillhop',
    nameEn: 'Old Quarter Coffeehouse',
    nameVi: 'Cà Phê Phố Cổ Chiều Thu',
    instrumentLabelEn: 'Acoustic Guitar + Tape',
    instrumentLabelVi: 'Guitar Mộc & Băng Tape',
    instrument: 'guitar',
    defaultBpm: 76,
    descriptionEn: 'Dusty tape wobble, warm acoustic guitar-style voicing, and head-nodding bounce.',
    descriptionVi: 'Tiếng băng cassette ấm áp, hợp âm guitar mộc và nhịp beat thư giãn nhẹ nhàng.',
    filterCutoff: 950,
    chords: [
      [NOTE_FREQ.Bb3 * 0.5, NOTE_FREQ.Bb3, NOTE_FREQ.D4, NOTE_FREQ.F4, NOTE_FREQ.A4],
      [NOTE_FREQ.G3 * 0.5, NOTE_FREQ.G3, NOTE_FREQ.Bb3, NOTE_FREQ.D4, NOTE_FREQ.F4],
      [NOTE_FREQ.C3, NOTE_FREQ.Eb4, NOTE_FREQ.G4, NOTE_FREQ.Bb4],
      [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.Eb4]
    ]
  },
  lotus_breeze: {
    id: 'lotus_breeze',
    nameEn: 'West Lake Lotus Breeze',
    nameVi: 'Gió Sen Hồ Tây',
    instrumentLabelEn: 'Bamboo Flute + Harp',
    instrumentLabelVi: 'Sáo Trúc & Đàn Hạc',
    instrument: 'flute',
    defaultBpm: 64,
    descriptionEn: 'Airy bamboo flute lead floating over pentatonic harp plucks and lake shimmer.',
    descriptionVi: 'Tiếng sáo trúc bay bổng hòa cùng âm đàn ngũ cung trên mặt hồ.',
    filterCutoff: 1200,
    chords: [
      [NOTE_FREQ.C3, NOTE_FREQ.D3, NOTE_FREQ.G3, NOTE_FREQ.A3, NOTE_FREQ.E4],
      [NOTE_FREQ.A3 * 0.5, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.C4, NOTE_FREQ.D4],
      [NOTE_FREQ.F3, NOTE_FREQ.G3, NOTE_FREQ.C4, NOTE_FREQ.D4, NOTE_FREQ.A4],
      [NOTE_FREQ.G3, NOTE_FREQ.A3, NOTE_FREQ.D4, NOTE_FREQ.E4]
    ]
  },
  hoian_lanterns: {
    id: 'hoian_lanterns',
    nameEn: 'Hội An Silk Lanterns',
    nameVi: 'Đèn Lồng Lụa Hội An',
    instrumentLabelEn: 'Dan Tranh Koto Pluck',
    instrumentLabelVi: 'Đàn Tranh Ngũ Cung',
    instrument: 'koto',
    defaultBpm: 72,
    descriptionEn: 'Crisp plucked Dan Tranh / Koto strings with warm wooden resonance and evening breeze.',
    descriptionVi: 'Tiếng gảy đàn tranh thanh tao ngân vang trong gió chiều phố cổ.',
    filterCutoff: 1350,
    chords: [
      [NOTE_FREQ.D3, NOTE_FREQ.A3, NOTE_FREQ.D4, NOTE_FREQ.E4, NOTE_FREQ.A4],
      [NOTE_FREQ.B3 * 0.5, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.D4, NOTE_FREQ.F4],
      [NOTE_FREQ.G3, NOTE_FREQ.D4, NOTE_FREQ.E4, NOTE_FREQ.G4],
      [NOTE_FREQ.A3, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.A4]
    ]
  },
  halong_mist: {
    id: 'halong_mist',
    nameEn: 'Hạ Long Dawn Mist',
    nameVi: 'Sương Sớm Vịnh Hạ Long',
    instrumentLabelEn: 'Glass Celesta + Pad',
    instrumentLabelVi: 'Celesta Pha Lê & Pad',
    instrument: 'celesta',
    defaultBpm: 60,
    descriptionEn: 'Crystalline celesta bell arpeggios drifting across misty morning bay pads.',
    descriptionVi: 'Tiếng chuông celesta trong trẻo vang vọng trên nền sương sớm vịnh biển.',
    filterCutoff: 1400,
    chords: [
      [NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.G4],
      [NOTE_FREQ.C3, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.E4],
      [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4],
      [NOTE_FREQ.B3 * 0.5, NOTE_FREQ.D3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4]
    ]
  },
  shibuya_tape: {
    id: 'shibuya_tape',
    nameEn: 'Cassette 1995 Shibuya',
    nameVi: 'Băng Cassette 1995 Shibuya',
    instrumentLabelEn: 'Warm Tape Brass',
    instrumentLabelVi: 'Kèn Đồng Tape 1995',
    instrument: 'brass',
    defaultBpm: 78,
    descriptionEn: 'Nostalgic 1995 city-pop brass swells with saturated cassette tape warmth.',
    descriptionVi: 'Âm hưởng city-pop thập niên 90 với kèn đồng ấm áp và màu băng từ cổ điển.',
    filterCutoff: 880,
    chords: [
      [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4],
      [NOTE_FREQ.E3, NOTE_FREQ.Ab3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.G4],
      [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4],
      [NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4]
    ]
  },
  foxfire_shrine: {
    id: 'foxfire_shrine',
    nameEn: 'Foxfire Shrine Embers',
    nameVi: 'Đốm Lửa Đền Foxfire',
    instrumentLabelEn: 'Shrine Flute + Koto',
    instrumentLabelVi: 'Sáo Đền & Đàn Koto',
    instrument: 'flute',
    defaultBpm: 66,
    descriptionEn: 'Mystical shrine flute over gentle koto harmonics inspired by Foxfire 95.',
    descriptionVi: 'Giai điệu sáo đền huyền bí hòa quyện cùng âm đàn Koto lấy cảm hứng từ Foxfire 95.',
    filterCutoff: 1100,
    chords: [
      [NOTE_FREQ.A3 * 0.5, NOTE_FREQ.E3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
      [NOTE_FREQ.F3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4],
      [NOTE_FREQ.D3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.F4],
      [NOTE_FREQ.E3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.G4]
    ]
  },
  trans_siberian: {
    id: 'trans_siberian',
    nameEn: 'Trans-Siberian Midnight',
    nameVi: 'Chuyến Tàu Xuyên Siberia',
    instrumentLabelEn: 'Noir Rhodes + Pulse',
    instrumentLabelVi: 'Piano Noir & Nhịp Tàu',
    instrument: 'rhodes',
    defaultBpm: 70,
    descriptionEn: 'Art Deco nocturnal minor-9th piano chords with steady rail-pulse rhythm.',
    descriptionVi: 'Hợp âm piano thứ trầm lắng đậm chất trinh thám trên chuyến tàu đêm.',
    filterCutoff: 620,
    chords: [
      [NOTE_FREQ.C3, NOTE_FREQ.Eb3, NOTE_FREQ.G3, NOTE_FREQ.Bb3, NOTE_FREQ.D4],
      [NOTE_FREQ.F3, NOTE_FREQ.Ab3, NOTE_FREQ.C4, NOTE_FREQ.Eb4],
      [NOTE_FREQ.Ab3 * 0.5, NOTE_FREQ.Eb3, NOTE_FREQ.G3, NOTE_FREQ.C4],
      [NOTE_FREQ.G3 * 0.5, NOTE_FREQ.D3, NOTE_FREQ.G3, NOTE_FREQ.B3]
    ]
  },
  pixel_arcade: {
    id: 'pixel_arcade',
    nameEn: '8-Bit Starlight Arcade',
    nameVi: 'Khu Trò Chơi Ánh Sao 8-Bit',
    instrumentLabelEn: 'Chiptune Marimba + Arp',
    instrumentLabelVi: 'Marimba 8-Bit & Arp',
    instrument: 'marimba',
    defaultBpm: 88,
    descriptionEn: 'Playful retro marimba & chiptune arpeggios for late-night game dev sessions.',
    descriptionVi: 'Âm thanh marimba kết hợp arpeggio 8-bit vui tươi cho những giờ lập trình game.',
    filterCutoff: 1600,
    chords: [
      [NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4, NOTE_FREQ.B4],
      [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.G4],
      [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.A4],
      [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.F4]
    ]
  },
  summer_cicada: {
    id: 'summer_cicada',
    nameEn: 'Cool Summer Cicada Dusk',
    nameVi: 'Hoàng Hôn Mùa Hạ Dịu Mát',
    instrumentLabelEn: 'Nylon Guitar + Chime',
    instrumentLabelVi: 'Guitar Dây Nilon & Chuông',
    instrument: 'guitar',
    defaultBpm: 74,
    descriptionEn: 'Breezy Vietnamese summer sunset chords on warm nylon guitar with soft chimes.',
    descriptionVi: 'Hợp âm guitar dây nilon dịu mát gợi không khí chiều hè Việt Nam.',
    filterCutoff: 1050,
    chords: [
      [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.G4],
      [NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.E4],
      [NOTE_FREQ.C3, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4],
      [NOTE_FREQ.D3, NOTE_FREQ.G3, NOTE_FREQ.A3, NOTE_FREQ.D4]
    ]
  },
  velvet_vinyl: {
    id: 'velvet_vinyl',
    nameEn: 'Velvet Espresso Vinyl',
    nameVi: 'Đĩa Than Cà Phê Nhung',
    instrumentLabelEn: 'Smoky Rhodes + Vinyl',
    instrumentLabelVi: 'Rhodes Khói & Đĩa Than',
    instrument: 'rhodes',
    defaultBpm: 63,
    descriptionEn: 'Deep smoky jazz voicings bathed in warm vinyl crackle and tape saturation.',
    descriptionVi: 'Hợp âm jazz trầm ấm hòa quyện cùng tiếng đĩa than cổ điển.',
    filterCutoff: 580,
    chords: [
      [NOTE_FREQ.Eb3, NOTE_FREQ.G3, NOTE_FREQ.Bb3, NOTE_FREQ.D4],
      [NOTE_FREQ.C3, NOTE_FREQ.Eb3, NOTE_FREQ.G3, NOTE_FREQ.Bb3],
      [NOTE_FREQ.F3, NOTE_FREQ.Ab3, NOTE_FREQ.C4, NOTE_FREQ.Eb4],
      [NOTE_FREQ.Bb3 * 0.5, NOTE_FREQ.D3, NOTE_FREQ.Ab3, NOTE_FREQ.C4]
    ]
  },
  orbital_drift: {
    id: 'orbital_drift',
    nameEn: 'Orbital Nebula Drift',
    nameVi: 'Trôi Giữa Tinh Vân',
    instrumentLabelEn: 'Moog Pad + Celesta',
    instrumentLabelVi: 'Pad Moog & Celesta',
    instrument: 'synthpad',
    defaultBpm: 56,
    descriptionEn: 'Wide stereo space pads with slow filter sweeps and starry bell accents.',
    descriptionVi: 'Âm pad không gian rộng mở với nhịp quét chậm và tiếng chuông sao.',
    filterCutoff: 760,
    chords: [
      [NOTE_FREQ.A3 * 0.5, NOTE_FREQ.E3, NOTE_FREQ.B3, NOTE_FREQ.C4, NOTE_FREQ.E4],
      [NOTE_FREQ.F3 * 0.5, NOTE_FREQ.C3, NOTE_FREQ.G3, NOTE_FREQ.A3, NOTE_FREQ.E4],
      [NOTE_FREQ.C3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4],
      [NOTE_FREQ.G3 * 0.5, NOTE_FREQ.D3, NOTE_FREQ.A3, NOTE_FREQ.B3]
    ]
  },
  bamboo_rain: {
    id: 'bamboo_rain',
    nameEn: 'Bamboo Courtyard Rain',
    nameVi: 'Mưa Rơi Sân Trúc',
    instrumentLabelEn: 'Wooden Marimba + Flute',
    instrumentLabelVi: 'Marimba Gỗ & Sáo',
    instrument: 'marimba',
    defaultBpm: 69,
    descriptionEn: 'Organic wooden marimba droplets accompanied by calm courtyard flute.',
    descriptionVi: 'Tiếng gõ marimba gỗ mộc mạc như giọt mưa rơi trên sân trúc.',
    filterCutoff: 1120,
    chords: [
      [NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.D4],
      [NOTE_FREQ.Bb3 * 0.5, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4],
      [NOTE_FREQ.G3, NOTE_FREQ.Bb3, NOTE_FREQ.D4, NOTE_FREQ.F4],
      [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4]
    ]
  },
  crimson_petal: {
    id: 'crimson_petal',
    nameEn: 'Flamboyant Petal Waltz',
    nameVi: 'Vũ Điệu Cánh Phượng Đỏ',
    instrumentLabelEn: 'Music Box Celesta',
    instrumentLabelVi: 'Hộp Nhạc Celesta',
    instrument: 'celesta',
    defaultBpm: 75,
    descriptionEn: 'Delicate music-box celesta shimmer floating over warm nostalgic chords.',
    descriptionVi: 'Tiếng hộp nhạc celesta dịu dàng như cánh hoa phượng rơi trong gió.',
    filterCutoff: 1280,
    chords: [
      [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
      [NOTE_FREQ.D3, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4],
      [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.F4],
      [NOTE_FREQ.C3, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3]
    ]
  },
  cyber_cafe: {
    id: 'cyber_cafe',
    nameEn: '2077 Cyber Teahouse',
    nameVi: 'Trà Quán Không Gian 2077',
    instrumentLabelEn: 'FM Bass Arp + Koto',
    instrumentLabelVi: 'Arp Bass FM & Koto',
    instrument: 'bassarp',
    defaultBpm: 84,
    descriptionEn: 'Pulsing FM bass arpeggiator blended with futuristic cyber-koto plucks.',
    descriptionVi: 'Nhịp bass FM hiện đại kết hợp tiếng đàn koto điện tử đầy năng lượng.',
    filterCutoff: 980,
    chords: [
      [NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4],
      [NOTE_FREQ.C3, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3],
      [NOTE_FREQ.A3 * 0.5, NOTE_FREQ.E3, NOTE_FREQ.A3, NOTE_FREQ.C4],
      [NOTE_FREQ.B3 * 0.5, NOTE_FREQ.D3, NOTE_FREQ.G3, NOTE_FREQ.B3]
    ]
  },
  golden_hour: {
    id: 'golden_hour',
    nameEn: 'Mekong Golden Sunset',
    nameVi: 'Nắng Vàng Sông Cửu Long',
    instrumentLabelEn: 'Warm Brass + Guitar',
    instrumentLabelVi: 'Kèn Ấm & Guitar Mộc',
    instrument: 'brass',
    defaultBpm: 67,
    descriptionEn: 'Sun-drenched brass pad harmonies and relaxed river-breeze guitar chords.',
    descriptionVi: 'Hòa âm kèn đồng ấm áp cùng tiếng guitar thư thái lúc hoàng hôn.',
    filterCutoff: 840,
    chords: [
      [NOTE_FREQ.C3, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.D4],
      [NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.G4],
      [NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4, NOTE_FREQ.E4],
      [NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4, NOTE_FREQ.G4]
    ]
  },
  deep_horizon: {
    id: 'deep_horizon',
    nameEn: 'After-Hours Code Horizon',
    nameVi: 'Chân Trời Code Đêm Khuya',
    instrumentLabelEn: 'Detuned Synth + Sub',
    instrumentLabelVi: 'Synth Kép & Sub Bass',
    instrument: 'bassarp',
    defaultBpm: 71,
    descriptionEn: 'Hypnotic dual-detuned synth arpeggios engineered for deep late-night flow.',
    descriptionVi: 'Giai điệu synth kép thôi miên giúp duy trì trạng thái tập trung cao độ.',
    filterCutoff: 740,
    chords: [
      [NOTE_FREQ.D3, NOTE_FREQ.A3, NOTE_FREQ.C4, NOTE_FREQ.E4],
      [NOTE_FREQ.C3, NOTE_FREQ.G3, NOTE_FREQ.B3, NOTE_FREQ.D4],
      [NOTE_FREQ.Bb3 * 0.5, NOTE_FREQ.F3, NOTE_FREQ.A3, NOTE_FREQ.C4],
      [NOTE_FREQ.A3 * 0.5, NOTE_FREQ.E3, NOTE_FREQ.G3, NOTE_FREQ.B3]
    ]
  }
};

export const MOOD_ORDER: LoFiMood[] = Object.keys(MOOD_CONFIGS) as LoFiMood[];

class LoFiAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private currentMood: LoFiMood = 'latenight';
  private bpm: number = 68;
  private vinylLevel: number = 0.45; // 0 to 1
  private reverbLevel: number = 0.40; // 0 to 1
  private masterVolume: number = 0.65; // 0 to 1

  // Nodes
  private masterGain: GainNode | null = null;
  private vinylGain: GainNode | null = null;
  private vinylSource: AudioBufferSourceNode | null = null;
  private mainFilter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedbackGain: GainNode | null = null;
  private delayWetGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;

  // Sequencer loop timer
  private loopTimer: number | null = null;
  private currentChordIndex: number = 0;
  private listeners: Set<() => void> = new Set();

  private initContext() {
    if (this.ctx) return;
    if (typeof window === 'undefined') return;

    try {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtxClass) return;
      this.ctx = new AudioCtxClass();

      // Master Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.masterVolume, this.ctx.currentTime);

      // Analyser Node for visualizer and audio reactivity
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.8;

    // Filter Node (Warm Lowpass)
    this.mainFilter = this.ctx.createBiquadFilter();
    this.mainFilter.type = 'lowpass';
    this.mainFilter.frequency.setValueAtTime(MOOD_CONFIGS[this.currentMood].filterCutoff, this.ctx.currentTime);
    this.mainFilter.Q.setValueAtTime(1.2, this.ctx.currentTime);

    // Space / Delay Reverb Simulation
    this.delayNode = this.ctx.createDelay();
    this.delayNode.delayTime.setValueAtTime(0.38, this.ctx.currentTime);
    this.delayFeedbackGain = this.ctx.createGain();
    this.delayFeedbackGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
    this.delayWetGain = this.ctx.createGain();
    this.delayWetGain.gain.setValueAtTime(this.reverbLevel * 0.6, this.ctx.currentTime);

    // Wire Delay feedback loop
    this.delayNode.connect(this.delayFeedbackGain);
    this.delayFeedbackGain.connect(this.delayNode);
    this.delayNode.connect(this.delayWetGain);

    // Master Routing: Filter -> MasterGain -> Analyser -> Destination
    this.mainFilter.connect(this.masterGain);
    this.delayWetGain.connect(this.masterGain);
    this.masterGain.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);

    // Setup Vinyl Crackle Loop
    this.setupVinylLoop();
    } catch {
      this.ctx = null;
    }
  }

  // Create procedural analog vinyl crackle buffer
  private setupVinylLoop() {
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 4; // 4 second loop
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      // Gentle brown/pink noise floor
      const noise = (Math.random() * 2 - 1) * 0.04;
      // Random sporadic vinyl pops and crackles
      const isPop = Math.random() < 0.0007;
      const pop = isPop ? (Math.random() * 2 - 1) * 0.45 : 0;
      output[i] = noise + pop;
    }

    this.vinylGain = this.ctx.createGain();
    this.vinylGain.gain.setValueAtTime(this.vinylLevel * 0.25, this.ctx.currentTime);

    // Highpass filter for vinyl to eliminate muddy rumble
    const vinylFilter = this.ctx.createBiquadFilter();
    vinylFilter.type = 'highpass';
    vinylFilter.frequency.setValueAtTime(800, this.ctx.currentTime);

    this.vinylSource = this.ctx.createBufferSource();
    this.vinylSource.buffer = noiseBuffer;
    this.vinylSource.loop = true;
    this.vinylSource.connect(vinylFilter);
    vinylFilter.connect(this.vinylGain);
    this.vinylGain.connect(this.analyser!);
  }

  // Play a chord voiced with the active song's instrument synthesis profile
  private playChord(freqs: number[], duration: number) {
    if (!this.ctx || !this.mainFilter || !this.delayNode) return;
    const now = this.ctx.currentTime;
    const inst = MOOD_CONFIGS[this.currentMood].instrument;

    const oscType: OscillatorType =
      inst === 'synthpad' || inst === 'brass'
        ? 'sawtooth'
        : inst === 'koto' || inst === 'guitar' || inst === 'bassarp'
          ? 'triangle'
          : inst === 'flute' || inst === 'celesta' || inst === 'chime'
            ? 'sine'
            : 'triangle';

    const isPlucked = inst === 'koto' || inst === 'guitar' || inst === 'marimba' || inst === 'celesta';
    const strumDelay = inst === 'koto' || inst === 'guitar' ? 0.045 : inst === 'bassarp' ? 0.14 : 0.015;

    freqs.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = oscType;
      osc.frequency.setValueAtTime(freq, now);

      // Vibrato / tape flutter
      const vibrato = this.ctx.createOscillator();
      const vibratoGain = this.ctx.createGain();
      vibrato.frequency.setValueAtTime(inst === 'flute' ? 5.2 : 4.2 + idx * 0.2, now);
      vibratoGain.gain.setValueAtTime(inst === 'flute' ? 2.8 : 1.6, now);
      vibrato.connect(osc.frequency);
      vibrato.start(now);
      vibrato.stop(now + duration);

      const noteGain = this.ctx.createGain();
      const noteVolume = 0.085 / Math.sqrt(freqs.length);
      const startAt = now + idx * strumDelay;

      noteGain.gain.setValueAtTime(0.001, startAt);
      if (isPlucked) {
        noteGain.gain.exponentialRampToValueAtTime(noteVolume * 1.25, startAt + 0.025);
        noteGain.gain.exponentialRampToValueAtTime(noteVolume * 0.25, startAt + duration * 0.45);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
      } else if (inst === 'brass' || inst === 'synthpad') {
        noteGain.gain.exponentialRampToValueAtTime(noteVolume, startAt + 0.35);
        noteGain.gain.exponentialRampToValueAtTime(noteVolume * 0.8, startAt + duration * 0.75);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
      } else {
        noteGain.gain.exponentialRampToValueAtTime(noteVolume, startAt + 0.1);
        noteGain.gain.exponentialRampToValueAtTime(noteVolume * 0.65, startAt + duration * 0.6);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
      }

      osc.connect(noteGain);
      noteGain.connect(this.mainFilter!);
      noteGain.connect(this.delayNode!);

      osc.start(startAt);
      osc.stop(startAt + duration + 0.15);
    });

    // Subtle melodic top-note shimmer for flute / celesta / chime / koto / marimba
    if (inst === 'flute' || inst === 'celesta' || inst === 'chime' || inst === 'koto' || inst === 'marimba') {
      const topFreq = freqs[freqs.length - 1] * 2;
      const leadOsc = this.ctx.createOscillator();
      const leadGain = this.ctx.createGain();
      leadOsc.type = inst === 'koto' || inst === 'marimba' ? 'triangle' : 'sine';
      leadOsc.frequency.setValueAtTime(topFreq, now + duration * 0.35);
      leadGain.gain.setValueAtTime(0.001, now + duration * 0.35);
      leadGain.gain.exponentialRampToValueAtTime(0.032, now + duration * 0.42);
      leadGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.92);
      leadOsc.connect(leadGain);
      leadGain.connect(this.delayNode!);
      leadGain.connect(this.mainFilter!);
      leadOsc.start(now + duration * 0.35);
      leadOsc.stop(now + duration);
    }

    // Gentle sub bass thump on chord transition
    if (this.currentMood !== 'elevator') {
      const subOsc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(freqs[0] * 0.5, now);
      subGain.gain.setValueAtTime(0.09, now);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.7);
      subOsc.connect(subGain);
      subGain.connect(this.masterGain!);
      subOsc.start(now);
      subOsc.stop(now + duration * 0.8);
    }
  }

  // Start the procedural playback scheduler
  public async play(): Promise<void> {
    this.initContext();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;

    // Start vinyl loop
    try {
      if (this.vinylSource) {
        this.vinylSource.start(0);
      }
    } catch {
      // Re-setup if previously stopped
      this.setupVinylLoop();
      this.vinylSource?.start(0);
    }

    // Step scheduler loop
    this.step();
    this.notify();
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    try {
      this.vinylSource?.stop();
    } catch {
      // Ignore if not started
    }
    this.notify();
  }

  public toggle(): void {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  private step = () => {
    if (!this.isPlaying || !this.ctx) return;

    const moodConfig = MOOD_CONFIGS[this.currentMood];
    const chords = moodConfig.chords;
    const currentChord = chords[this.currentChordIndex];

    // Beat duration in seconds based on BPM
    // Each chord lasts 4 beats (1 measure)
    const beatDuration = 60 / this.bpm;
    const chordDuration = beatDuration * 4;

    this.playChord(currentChord, chordDuration);

    this.currentChordIndex = (this.currentChordIndex + 1) % chords.length;

    // Schedule next measure
    this.loopTimer = window.setTimeout(this.step, chordDuration * 1000 - 40);
  };

  // State Getters & Setters
  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getMood(): LoFiMood {
    return this.currentMood;
  }

  public setMood(mood: LoFiMood): void {
    this.currentMood = mood;
    this.currentChordIndex = 0;
    this.bpm = MOOD_CONFIGS[mood].defaultBpm;
    if (this.mainFilter && this.ctx) {
      this.mainFilter.frequency.setTargetAtTime(MOOD_CONFIGS[mood].filterCutoff, this.ctx.currentTime, 0.2);
    }
    this.notify();
  }

  public nextTrack(): LoFiMood {
    const idx = MOOD_ORDER.indexOf(this.currentMood);
    const next = MOOD_ORDER[(idx + 1) % MOOD_ORDER.length];
    this.setMood(next);
    return next;
  }

  public prevTrack(): LoFiMood {
    const idx = MOOD_ORDER.indexOf(this.currentMood);
    const prev = MOOD_ORDER[(idx - 1 + MOOD_ORDER.length) % MOOD_ORDER.length];
    this.setMood(prev);
    return prev;
  }

  public getBpm(): number {
    return this.bpm;
  }

  public setBpm(newBpm: number): void {
    this.bpm = Math.max(45, Math.min(120, newBpm));
    this.notify();
  }

  public getVinylLevel(): number {
    return this.vinylLevel;
  }

  public setVinylLevel(level: number): void {
    this.vinylLevel = Math.max(0, Math.min(1, level));
    if (this.vinylGain && this.ctx) {
      this.vinylGain.gain.setTargetAtTime(this.vinylLevel * 0.25, this.ctx.currentTime, 0.05);
    }
    this.notify();
  }

  public getReverbLevel(): number {
    return this.reverbLevel;
  }

  public setReverbLevel(level: number): void {
    this.reverbLevel = Math.max(0, Math.min(1, level));
    if (this.delayWetGain && this.ctx) {
      this.delayWetGain.gain.setTargetAtTime(this.reverbLevel * 0.6, this.ctx.currentTime, 0.05);
    }
    this.notify();
  }

  public getMasterVolume(): number {
    return this.masterVolume;
  }

  public setMasterVolume(vol: number): void {
    this.masterVolume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.masterVolume, this.ctx.currentTime, 0.05);
    }
    this.notify();
  }

  // Get real-time audio frequency data for visualizers / Three.js
  public getFrequencyData(): Uint8Array {
    if (!this.analyser) {
      return new Uint8Array(32);
    }
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    return data;
  }

  // Subscribe to changes
  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    this.listeners.forEach(fn => fn());
  }
}

export const lofiAudioEngine = new LoFiAudioEngine();
