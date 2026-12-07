import { EasterEggSnippet } from '../types/game';

export const EASTER_EGGS: EasterEggSnippet[] = [
  {
    id: 'rust-modder',
    title: 'Universal Modder Memory Scanner',
    filename: 'universal_modder/src/scanner.rs',
    language: 'rust',
    tag: 'Rust • Systems Engineering',
    descriptionEn: 'Core binary pattern scanner and memory signature hook written in Rust with memory safety guarantees and zero runtime allocation.',
    descriptionVi: 'Trình quét mẫu nhị phân (binary pattern) và hook bộ nhớ viết bằng Rust, đảm bảo an toàn bộ nhớ và tối ưu chi phí phân bổ bộ nhớ.',
    code: `//! Universal Modder Core Engine - Pattern Scanner & Memory Hook
use std::error::Error;
use std::fmt;

#[derive(Debug, Clone, PartialEq)]
pub struct PatternSig {
    pub pattern: Vec<Option<u8>>,
    pub mask: String,
}

impl PatternSig {
    /// Compiles an IDA-style signature string (e.g. "48 89 5C 24 ?? 48 89 74")
    pub fn from_ida(signature: &str) -> Result<Self, Box<dyn Error>> {
        let mut pattern = Vec::new();
        let mut mask = String::new();

        for token in signature.split_whitespace() {
            if token == "?" || token == "??" {
                pattern.push(None);
                mask.push('?');
            } else {
                let byte = u8::from_str_radix(token, 16)?;
                pattern.push(Some(byte));
                mask.push('x');
            }
        }
        Ok(Self { pattern, mask })
    }

    /// Scans a memory slice for byte sequence match with zero-copy iteration
    pub fn scan(&self, buffer: &[u8]) -> Option<usize> {
        let sig_len = self.pattern.len();
        if buffer.len() < sig_len {
            return None;
        }

        buffer.windows(sig_len).position(|window| {
            window.iter().zip(&self.pattern).all(|(byte, expected)| {
                match expected {
                    Some(val) => *byte == *val,
                    None => true, // wildcard matched
                }
            })
        })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_signature_resolution() {
        let sig = PatternSig::from_ida("48 8B ?? 55 48 89 E5").unwrap();
        let memory_dump = [0x90, 0x90, 0x48, 0x8B, 0x05, 0x55, 0x48, 0x89, 0xE5, 0xC3];
        let offset = sig.scan(&memory_dump);
        assert_eq!(offset, Some(2));
    }
}`
  },
  {
    id: 'python-hyperframes',
    title: 'Headless Studio Video Orchestrator',
    filename: 'pipelines/studio_orchestrator.py',
    language: 'python',
    tag: 'Python • FFmpeg • Whisper • Edge-TTS • SQLite WAL',
    descriptionEn: 'Production pipeline powering 550+ studio videos: SQLite WAL hash deduplication, Edge-TTS neural voice, Whisper karaoke .ass sync, HyperFrames 60fps renders, and FFmpeg -14 LUFS mastering.',
    descriptionVi: 'Pipeline thực tế đã sản xuất 550+ video: chống trùng lặp SQLite WAL, giọng đọc Edge-TTS, phụ đề karaoke Whisper .ass, HyperFrames 60fps và hậu kỳ FFmpeg -14 LUFS.',
    code: `import sqlite3, subprocess, whisper, edge_tts
from pathlib import Path

DB = sqlite3.connect("global_video_registry.db", isolation_level=None)
DB.execute("PRAGMA journal_mode=WAL;")

async def build_master_video(clip_path: Path, script: str, sha256: str) -> Path:
    if DB.execute("SELECT 1 FROM assets WHERE sha256=?", (sha256,)).fetchone():
        raise RuntimeError("Duplicate asset blocked by SQLite WAL registry")

    voice_mp3 = Path("build/voice.mp3")
    await edge_tts.Communicate(script, "en-GB-RyanNeural").save(str(voice_mp3))

    words = whisper.load_model("base").transcribe(str(voice_mp3), word_timestamps=True)
    ass_path = write_karaoke_ass(words["segments"], style="HormoziGold")

    subprocess.run(["npx", "hyperframes", "render", "--fps", "60"], check=True)
    out_mp4 = Path("dist/master_16x9_and_9x16.mp4")
    subprocess.run([
        "ffmpeg", "-y", "-i", str(clip_path), "-i", str(voice_mp3),
        "-vf", f"ass={ass_path}", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
        "-c:v", "libx264", "-crf", "18", str(out_mp4)
    ], check=True)
    DB.execute("INSERT INTO assets(sha256, output) VALUES (?, ?)", (sha256, str(out_mp4)))
    return out_mp4`
  },
  {
    id: 'antigravity-workflow',
    title: 'AntiGravity IDE Toolchain Configuration',
    filename: '.antigravity/workflows/video_factory.yaml',
    language: 'yaml',
    tag: 'AntiGravity • CLI Pipelines',
    descriptionEn: 'AntiGravity IDE workflow declaration orchestrating prompt compilation, voice synthesis, hyperframes rendering, and git-ops publishing.',
    descriptionVi: 'Cấu hình quy trình AntiGravity IDE điều phối việc tổng hợp prompt, đồng bộ giọng nói, dựng video tự động qua Hyperframes và xuất bản tự động.',
    code: `name: ai-creator-video-factory
version: "2.5.0"
runtime: python-3.11-rust-nightly

triggers:
  - event: content.schedule.daily
    cron: "0 9 * * 1-5"
  - event: manual.dispatch
    inputs:
      topic: string
      target_channel: "youtube_shorts"

jobs:
  synthesize_content:
    steps:
      - name: Generate Content Outline
        run: antigravity run llm-prompt --template prompt_pillars.jinja2
      - name: Audio Voice Clone Synthesis
        run: python scripts/elevenlabs_clone.py --style dynamic_narrator
      - name: Programmatic Hyperframes Render
        run: hyperframes batch --scenes ./workspace/scenes.json --concurrency 4
      - name: Concat & Color Grade
        run: concat --input-list ./workspace/render_manifest.txt --preset youtube_hdr
      - name: Automated Quality Verification
        run: |
          cargo run --bin visual_inspector -- --file ./dist/final_shorts.mp4 --min-score 95`
  }
];
