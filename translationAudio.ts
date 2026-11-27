/**
 * Translation audio helper.
 * STRICT RULE:
 * - Arabic Quran recitation MUST NEVER use speechSynthesis / AI TTS.
 * - Authentic human English translation audio uses Ibrahim Walk (everyayah.com).
 * - Hausa translation audio uses Web Speech API TTS strictly on verified ha.gumi text
 *   as a clearly labelled fallback because no open human verse-by-verse Hausa audio exists.
 */

export interface TtsSupportInfo {
  speechSupported: boolean;
  hasHausaVoice: boolean;
  voiceLabel: string;
}

function pickHausaVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  return (
    voices.find((v) => v.lang.toLowerCase().startsWith('ha')) ||
    voices.find((v) => v.name.toLowerCase().includes('hausa')) ||
    null
  );
}

export function getHausaTtsSupport(): TtsSupportInfo {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return {speechSupported: false, hasHausaVoice: false, voiceLabel: ''};
  }
  const hausaVoice = pickHausaVoice();
  return {
    speechSupported: true,
    hasHausaVoice: Boolean(hausaVoice),
    voiceLabel: hausaVoice ? `${hausaVoice.name} (${hausaVoice.lang})` : 'Default system TTS (ha-NG)',
  };
}

export function containsArabicScript(text: string): boolean {
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(text);
}

export function stripArabicScript(text: string): string {
  return text.replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+/g, '').replace(/\s{2,}/g, ' ').trim();
}

export interface SpeakTranslationOptions {
  text: string;
  speed: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: string) => void;
}

export function speakHausaTranslation(opts: SpeakTranslationOptions): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    opts.onError?.('Speech synthesis is unavailable in this browser.');
    return false;
  }

  // Safety guard: never feed Arabic Quran script to speechSynthesis
  const cleanText = containsArabicScript(opts.text) ? stripArabicScript(opts.text) : opts.text.trim();
  if (!cleanText) {
    opts.onError?.('No translation text available to speak.');
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(cleanText);
    const voice = pickHausaVoice();
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = 'ha-NG';
    }
    utter.rate = Math.max(0.6, Math.min(1.5, opts.speed));
    utter.onstart = () => opts.onStart?.();
    utter.onend = () => opts.onEnd?.();
    utter.onerror = (ev) => {
      // 'interrupted' or 'canceled' happens normally when stop/next is pressed
      if (ev.error === 'interrupted' || ev.error === 'canceled') return;
      opts.onError?.(ev.error || 'TTS playback failed');
    };
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    opts.onError?.('Unable to start Hausa text-to-speech.');
    return false;
  }
}

export function pauseHausaTranslation(): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.pause();
    return true;
  } catch {
    return false;
  }
}

export function resumeHausaTranslation(): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function stopHausaTranslation(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore cleanup errors
  }
}
