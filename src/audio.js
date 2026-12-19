import { narrationAudio } from './data/audioManifest.js';

let muted = false;
let currentAudio = null;
let generation = 0;

const textToAudio = new Map(Object.entries(narrationAudio).map(([key, value]) => [value.text, `/assets/audio/${key}.mp3?v=2`]));
const elevenLabsCache = new Map();

export function say(text, style = 'normal') { return { text, style }; }
export function ask(text) { return { text, style: 'question' }; }
export function cheer(text) { return { text, style: 'encouragement' }; }
export function think(text) { return { text, style: 'thinking' }; }
export function emphasize(text) { return { text, style: 'emphasis' }; }
export function setMuted(value) {
  muted = Boolean(value);
  if (muted) stopNarration();
}
export function isMuted() { return muted; }

export function stopNarration() {
  generation += 1;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
}

function speakWithBrowser(text) {
  return new Promise(resolve => {
    if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      resolve();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.94;
    utterance.pitch = 1.02;
    utterance.lang = 'en-IN';
    utterance.onend = resolve;
    utterance.onerror = resolve;
    utterance.oncancel = resolve;
    window.speechSynthesis.speak(utterance);
  });
}

async function playMp3(url) {
  return new Promise(resolve => {
    const audio = new Audio(url);
    currentAudio = audio;
    const finish = () => {
      if (currentAudio === audio) currentAudio = null;
      resolve();
    };
    audio.addEventListener('ended', finish, { once: true });
    audio.addEventListener('error', finish, { once: true });
    audio.play().catch(finish);
  });
}

async function fetchElevenLabsAudio(text) {
  if (elevenLabsCache.has(text)) return elevenLabsCache.get(text);
  const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
  const voiceId = import.meta.env.VITE_ELEVENLABS_VOICE_ID;
  const modelId = import.meta.env.VITE_ELEVENLABS_MODEL_ID || 'eleven_multilingual_v2';
  if (!apiKey || !voiceId) return null;

  try {
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text,
        model_id: modelId,
        voice_settings: { stability: 0.45, similarity_boost: 0.8 },
      }),
    });
    if (!response.ok) return null;
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    elevenLabsCache.set(text, url);
    return url;
  } catch {
    return null;
  }
}

export async function narrate(segments, enabled = true) {
  if (!enabled || muted || typeof window === 'undefined') return;
  stopNarration();
  const run = generation;
  const list = Array.isArray(segments) ? segments : [segments];
  for (const segment of list) {
    if (muted || run !== generation || !segment?.text) break;
    const mp3 = textToAudio.get(segment.text);
    if (mp3) {
      // A missing MP3 falls back gracefully until the ElevenLabs clips are generated.
      const response = await fetch(mp3, { method: 'HEAD' }).catch(() => null);
      if (muted || run !== generation) break;
      if (response?.ok) {
        await playMp3(mp3);
        continue;
      }
    }
    const dynamicUrl = await fetchElevenLabsAudio(segment.text);
    if (muted || run !== generation) break;
    if (dynamicUrl) await playMp3(dynamicUrl);
    else await speakWithBrowser(segment.text);
  }
}

export function preloadNarration() {}
