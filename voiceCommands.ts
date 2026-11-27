import {LETTERS} from '../data/curriculum';
import {SURAHS} from '../data/surahs';
import type {Lang} from '../types/app';
import type {VoiceActionType} from '../context/AppContext';

export type ParsedVoiceCommand =
  | {kind: 'navigate'; route: string; feedbackHa: string; feedbackEn: string}
  | {kind: 'back'; feedbackHa: string; feedbackEn: string}
  | {kind: 'action'; action: VoiceActionType; feedbackHa: string; feedbackEn: string}
  | {kind: 'unknown'; feedbackHa: string; feedbackEn: string};

function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[.,!?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseVoiceCommand(raw: string): ParsedVoiceCommand {
  const q = normalize(raw);
  if (!q) {
    return {
      kind: 'unknown',
      feedbackHa: 'Ban ji umarni ba. Gwada "buɗe haruffa", "sura 1", ko "saurara".',
      feedbackEn: 'No command heard. Try "open letters", "surah 1", or "play".',
    };
  }

  // 1. Playback & Exercise Actions
  if (/^(play|listen|start audio|saurara|kunna|karanta)$/.test(q) || /\b(play audio|saurari|kunna sauti)\b/.test(q)) {
    return {
      kind: 'action',
      action: 'play',
      feedbackHa: 'Ana kunna sauti.',
      feedbackEn: 'Playing audio.',
    };
  }
  if (/^(pause|stop|dakata|tsaya|tsayar)$/.test(q) || /\b(pause audio|stop audio|dakatar)\b/.test(q)) {
    return {
      kind: 'action',
      action: 'pause',
      feedbackHa: 'An dakatar da sauti.',
      feedbackEn: 'Paused audio.',
    };
  }
  if (/^(repeat|again|restart|maimaita|sake|sake yi)$/.test(q) || /\b(repeat exercise|maimaita darasi|maimaita aya)\b/.test(q)) {
    return {
      kind: 'action',
      action: 'repeat',
      feedbackHa: 'Ana maimaitawa.',
      feedbackEn: 'Repeating exercise or verse.',
    };
  }
  if (/^(next|gaba|na gaba)$/.test(q) || /\b(next verse|next lesson|ayan gaba|darasi na gaba)\b/.test(q)) {
    return {
      kind: 'action',
      action: 'next',
      feedbackHa: 'Zuwa na gaba.',
      feedbackEn: 'Moving to next.',
    };
  }
  if (/^(prev|previous|baya)$/.test(q)) {
    return {
      kind: 'action',
      action: 'prev',
      feedbackHa: 'Komawa baya.',
      feedbackEn: 'Moving to previous.',
    };
  }

  // 2. Specific Surah by number or well-known name
  const surahNumMatch = q.match(/\b(?:surah|sura|suratul)\s+(\d{1,3})\b/);
  if (surahNumMatch) {
    const n = Number(surahNumMatch[1]);
    if (n >= 1 && n <= 114) {
      const meta = SURAHS[n - 1];
      return {
        kind: 'navigate',
        route: `surah/${n}`,
        feedbackHa: `An buɗe Sura ${n}: ${meta.name}.`,
        feedbackEn: `Opened Surah ${n}: ${meta.name}.`,
      };
    }
  }
  for (const s of SURAHS) {
    const sNorm = normalize(s.name).replace(/^al-|^an-|^ar-|^as-|^ash-|^at-|^az-|^adh-/, '');
    if (
      q.includes(normalize(s.name)) ||
      (sNorm.length >= 4 && new RegExp(`\\b${sNorm}\\b`).test(q) && /\b(sura|surah|open|bude|read|karanta)\b/.test(q))
    ) {
      return {
        kind: 'navigate',
        route: `surah/${s.number}`,
        feedbackHa: `An buɗe Sura ${s.number}: ${s.name}.`,
        feedbackEn: `Opened Surah ${s.number}: ${s.name}.`,
      };
    }
  }

  // 3. Specific Letter by number or name
  const letterNumMatch = q.match(/\b(?:letter|harafi|harafin)\s+(\d{1,2})\b/);
  if (letterNumMatch) {
    const idx = Number(letterNumMatch[1]) - 1;
    if (idx >= 0 && idx < 28) {
      return {
        kind: 'navigate',
        route: `letter/${idx}`,
        feedbackHa: `An buɗe harafin ${LETTERS[idx].nameHa}.`,
        feedbackEn: `Opened letter ${LETTERS[idx].nameEn}.`,
      };
    }
  }
  if (/\b(letter|harafi|harafin)\b/.test(q)) {
    for (const ltr of LETTERS) {
      const haName = normalize(ltr.nameHa.split('(')[0]);
      const enName = normalize(ltr.nameEn.split('(')[0]);
      if (new RegExp(`\\b(${haName}|${enName})\\b`).test(q)) {
        return {
          kind: 'navigate',
          route: `letter/${ltr.index}`,
          feedbackHa: `An buɗe harafin ${ltr.nameHa}.`,
          feedbackEn: `Opened letter ${ltr.nameEn}.`,
        };
      }
    }
  }

  // 4. Numbered Lessons
  const lessonCatMatch = q.match(/\b(join|joining|hada|hadawa|harakat|wasula|qaida|tajweed|tajwidi)\b.*?(\d{1,2})/);
  if (lessonCatMatch) {
    const rawCat = lessonCatMatch[1];
    const num = Number(lessonCatMatch[2]);
    const cat =
      rawCat.startsWith('had') || rawCat.startsWith('join')
        ? 'join'
        : rawCat.startsWith('har') || rawCat.startsWith('was')
          ? 'harakat'
          : rawCat.startsWith('qai')
            ? 'qaida'
            : 'tajweed';
    return {
      kind: 'navigate',
      route: `lesson/${cat}/${num}`,
      feedbackHa: `An buɗe darasi na ${num}.`,
      feedbackEn: `Opened lesson ${num}.`,
    };
  }

  // 5. Top-level routes
  if (/\b(home|gida|dashboard|farko)\b/.test(q)) {
    return {kind: 'navigate', route: '', feedbackHa: 'An koma gida.', feedbackEn: 'Opened home.'};
  }
  if (/\b(letters|alphabet|haruffa|baki)\b/.test(q)) {
    return {kind: 'navigate', route: 'letters', feedbackHa: 'An buɗe haruffa 28.', feedbackEn: 'Opened 28 letters.'};
  }
  if (/\b(join|joining|hada|hadawa)\b/.test(q)) {
    return {kind: 'navigate', route: 'join', feedbackHa: 'An buɗe haɗa haruffa.', feedbackEn: 'Opened joining lessons.'};
  }
  if (/\b(harakat|wasula|vowels)\b/.test(q)) {
    return {kind: 'navigate', route: 'harakat', feedbackHa: 'An buɗe wasula.', feedbackEn: 'Opened harakat lessons.'};
  }
  if (/\b(qaida|kaida)\b/.test(q)) {
    return {kind: 'navigate', route: 'qaida', feedbackHa: "An buɗe Qa'ida.", feedbackEn: 'Opened Qaida drills.'};
  }
  if (/\b(tajweed|tajwidi)\b/.test(q)) {
    return {kind: 'navigate', route: 'tajweed', feedbackHa: 'An buɗe Tajwidi.', feedbackEn: 'Opened Tajweed lessons.'};
  }
  if (/\b(quran|qurani|alqurani|mushaf)\b/.test(q)) {
    return {kind: 'navigate', route: 'quran', feedbackHa: "An buɗe Al-Qur'ani.", feedbackEn: 'Opened Quran reader.'};
  }
  if (/\b(audio|sauraro)\b/.test(q)) {
    return {kind: 'navigate', route: 'audio', feedbackHa: 'An buɗe ɗakin sauraro.', feedbackEn: 'Opened audio studio.'};
  }
  if (/\b(quiz|quizzes|gwaji|gwaje)\b/.test(q)) {
    return {kind: 'navigate', route: 'quizzes', feedbackHa: 'An buɗe gwaje-gwaje.', feedbackEn: 'Opened quizzes.'};
  }
  if (/\b(match|matching|daidaita|wasa)\b/.test(q)) {
    return {kind: 'navigate', route: 'match', feedbackHa: 'An buɗe wasan daidaitawa.', feedbackEn: 'Opened matching game.'};
  }
  if (/\b(speak|voice|murya|muryarka|pronunciation|rikodi)\b/.test(q)) {
    return {kind: 'navigate', route: 'speak', feedbackHa: 'An buɗe ɗakin murya.', feedbackEn: 'Opened voice practice.'};
  }
  if (/\b(progress|badges|ci gaba|lambobi)\b/.test(q)) {
    return {kind: 'navigate', route: 'progress', feedbackHa: 'An buɗe ci gaba.', feedbackEn: 'Opened progress.'};
  }
  if (/\b(offline|sauke|ajiyar)\b/.test(q)) {
    return {kind: 'navigate', route: 'offline', feedbackHa: 'An buɗe ajiyar offline.', feedbackEn: 'Opened offline manager.'};
  }
  if (/\b(settings|saituna)\b/.test(q)) {
    return {kind: 'navigate', route: 'settings', feedbackHa: 'An buɗe saituna.', feedbackEn: 'Opened settings.'};
  }
  if (/\b(go back|koma baya)\b/.test(q)) {
    return {kind: 'back', feedbackHa: 'Ana komawa baya.', feedbackEn: 'Going back.'};
  }

  return {
    kind: 'unknown',
    feedbackHa: `Ban gane "${raw}" ba. Gwada: "haruffa", "sura 1", "tajwidi", "saurara", ko "dakata".`,
    feedbackEn: `Did not recognize "${raw}". Try: "open letters", "surah 1", "tajweed", "play", or "pause".`,
  };
}

// Speaks ONLY Hausa/English UI guidance. Never speaks Arabic script or Quran verses.
export function speakUiGuidance(text: string, lang: Lang, enabled: boolean): void {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const cleaned = text.replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g, '').trim();
  if (!cleaned) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = lang === 'ha' ? 'ha-NG' : 'en-US';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors on unsupported browsers
  }
}
