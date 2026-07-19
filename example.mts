#!/usr/bin/env npx tsx
/**
 * Create output/speech.mp3 with the ElevenLabs SDK.
 *
 * Put your key in .env, then run:
 *   npx tsx example.mts
 */

import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import "dotenv/config";
import { mkdir, writeFile } from "node:fs/promises";

if (
  !process.env.ELEVENLABS_API_KEY ||
  process.env.ELEVENLABS_API_KEY === "<your_api_key_here>"
) {
  throw new Error("Missing ELEVENLABS_API_KEY in .env");
}

const elevenlabs = new ElevenLabsClient();
const audio = await elevenlabs.textToSpeech.convert(
  "JBFqnCBsd6RMkjVDRZzb", // George
  {
    text: "Hi, my name is Alex and this is a first try of ElevenLabs.",
    modelId: "eleven_flash_v2_5",
    outputFormat: "mp3_44100_128",
  },
);

const outputPath = "output/speech.mp3";
const audioBuffer = Buffer.from(await new Response(audio).arrayBuffer());
await mkdir("output", { recursive: true });
await writeFile(outputPath, audioBuffer);

console.log(`Wrote ${outputPath}`);
