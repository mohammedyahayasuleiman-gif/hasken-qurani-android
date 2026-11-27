export type Lang = 'ha' | 'en';
export type ProfileMode = 'adult' | 'child';
export type TranslationPref = 'gumi' | 'qaribullah' | 'none';
export type ReciterId = 'Husary_Muallim_128kbps' | 'Husary_128kbps';
export type ReaderLayout = 'stacked' | 'side-by-side';
export type AudioSequenceMode =
  | 'arabic-only'
  | 'arabic-then-translation'
  | 'repeat-after-reciter'
  | 'translation-only';

export interface QuizHistoryEntry {
  id: string;
  label: string;
  scorePct: number;
  date: string;
}

export interface BookmarkEntry {
  surahNumber: number;
  ayahNumber: number;
  savedAt: number;
}

export interface ListeningProgress {
  surahNumber: number;
  ayahNumber: number;
  sequenceMode: AudioSequenceMode;
  updatedAt: number;
}

export interface HifzEntry {
  surahNumber: number;
  verses: number[];
  updatedAt: number;
  lastReviewedAt: number;
}

export interface UserProfile {
  id: string;
  name: string;
  mode: ProfileMode;
  done: Record<string, boolean>;
  scores: Record<string, number>;
  quizHistory: QuizHistoryEntry[];
  lettersDone: Record<number, boolean>;
  pronunciationCount: number;
  pronunciationKeys: Record<string, number>;
  streak: number;
  lastActiveDate: string;
  bookmarks: BookmarkEntry[];
  listeningProgress?: ListeningProgress;
  hifz: Record<number, HifzEntry>;
}

export interface AppSettings {
  lang: Lang;
  translation: TranslationPref;
  reciter: ReciterId;
  activeProfileId: string;
  onboarded: boolean;
  spokenInstructions: boolean;
  readerLayout: ReaderLayout;
  audioSequenceMode: AudioSequenceMode;
}

export interface SurahMeta {
  number: number;
  arabic: string;
  name: string;
  revelation: 'Makkah' | 'Madinah';
  ayahCount: number;
}

export interface VerifiedAyah {
  numberInSurah: number;
  juz?: number;
  text: string;
  translation?: string;
  translations?: {
    gumi?: string;
    qaribullah?: string;
  };
}

export interface VerifiedSurahRecord {
  surahNumber: number;
  arabicEdition: string;
  translationEdition?: string;
  ayahCount: number;
  ayahs: VerifiedAyah[];
  checksum: string;
  checksumVersion?: 2;
  savedAt: number;
}

export interface VerseSearchResult {
  surahNumber: number;
  ayahNumber: number;
  juz?: number;
  arabicText: string;
  translationText: string;
  matchField: 'arabic' | 'gumi' | 'qaribullah';
}

export interface SurahDownloadJob {
  surahNumber: number;
  reciter: ReciterId;
  includeEnglishAudio: boolean;
  totalFiles: number;
  completedFiles: number;
  failedFiles: number;
  status: 'in-progress' | 'partial' | 'complete';
  updatedAt: number;
}

export interface SurahAudioStats {
  surahNumber: number;
  arabicVersesCached: number;
  englishVersesCached: number;
  totalVerses: number;
  bytesCached: number;
  cachedArabicAyahs: number[];
  cachedEnglishAyahs: number[];
}

export interface StorageSummary {
  totalAudioBytes: number;
  totalAudioFiles: number;
  perSurahBytes: Record<number, number>;
  usageBytes?: number;
  quotaBytes?: number;
  persisted?: boolean;
}

export interface LetterItem {
  index: number;
  glyph: string;
  nameAr: string;
  nameHa: string;
  nameEn: string;
  soundHa: string;
  soundEn: string;
  makhrajHa: string;
  makhrajEn: string;
  heavy: boolean;
  nonConnector: boolean;
  forms: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
  syllables: {
    fatha: string;
    kasra: string;
    damma: string;
    romFatha: string;
    romKasra: string;
    romDamma: string;
  };
}

export type LessonCategory = 'join' | 'harakat' | 'qaida' | 'tajweed';

export interface PracticeWord {
  arabic: string;
  letters: string[];
  translit: string;
  meaningHa: string;
  meaningEn: string;
}

export interface LessonItem {
  id: string;
  cat: LessonCategory;
  num: number;
  titleHa: string;
  titleEn: string;
  summaryHa: string;
  summaryEn: string;
  explanationHa: string;
  explanationEn: string;
  examples: { arabic: string; translit: string; noteHa: string; noteEn: string }[];
  interactive?: 'word-builder' | 'harakat-playground';
  marks?: string[];
  linkedSurah?: number;
}

export interface QuizQuestion {
  promptHa: string;
  promptEn: string;
  arabicPrompt?: string;
  options: string[];
  arabicOptions?: boolean;
  answer: number;
}

export interface VoiceRecording {
  key: string;
  label: string;
  isTeacherModel: boolean;
  mimeType: string;
  blob: Blob;
  createdAt: number;
}
