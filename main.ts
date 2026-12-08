// Milo Animation Formula — entry writer for the make.fun bounty
// "Scene-Locked: The Milo Animation Formula" (program/v1).
// The program writes one formula text to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = `MILO LOCK — one cat, one sound, three scenes. CAT (copy verbatim in S1-S3): Milo, orange tabby, cream chest and belly, green eyes, pink nose, white tip left ear, tail 2/3 body, head:body 1:2.2. S1 RAIN STREET: CAT walks wet cobbles, lantern unlit in paw, rain sheets, 35mm wide, teal-blue night. S2 LANTERN LIT: CAT lifts lantern, flame catches 3200K gold, fur rim-lit, close-up, rain softens. S3 SHARED LIGHT: CAT shares umbrella with child, lantern between them, gold pool on cobbles, slow dolly-in. CHAIN: SDXL 1.0 + IPAdapter-Plus-SDXL 0.82 + AnimateDiff v3 motion 0.6, DPM++ 2M Karras 24 steps CFG 5, seed 13579, 576x1024 24fps, shutter 180deg, 96f/scene, rife-ncnn-vulkan 2x to 48fps. SOUND: rain loop -20dB, lantern hum 60Hz -26dB, meow -8dB, music-box 84 BPM, Fairlight 48kHz, master -16 LUFS. VOICE: no dialogue, meow only, child gasp -12dB in S3. CHECK: frame 1 vs 96 drift >2% = same seed, motion 0.4, re-run; peaks >-3dBFS = re-mix; grade LUT locked all scenes.`;

function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  for (const marker of ["S1 RAIN STREET", "S2 LANTERN LIT", "S3 SHARED LIGHT"]) {
    if (!text.includes(marker)) {
      throw new Error(`entry is missing scene marker: ${marker}`);
    }
  }
  for (const spec of ["seed 13579", "576x1024", "-16 LUFS", "DPM++ 2M Karras"]) {
    if (!text.includes(spec)) {
      throw new Error(`entry is missing rerun spec: ${spec}`);
    }
  }
}

function main(): void {
  const text = ENTRY.trim();
  checkEntry(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== text) {
    throw new Error("read-back mismatch after writing entry.txt");
  }
  const bytes = Buffer.byteLength(back, "utf8");
  console.log(`wrote /output/entry.txt (${text.length} chars, ${bytes} bytes)`);
}

main();
