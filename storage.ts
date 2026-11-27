import type {AppSettings, ProfileMode, UserProfile, VerifiedSurahRecord, VoiceRecording} from '../types/app';

const SETTINGS_KEY = 'hq_settings_v1';
const PROFILES_KEY = 'hq_profiles_v1';
const DB_NAME = 'hasken_qurani_db';
const DB_VERSION = 1;
export const AUDIO_CACHE_NAME = 'hq-audio-v1';

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function defaultSettings(): AppSettings {
  return {
    lang: 'ha',
    translation: 'gumi',
    reciter: 'Husary_Muallim_128kbps',
    activeProfileId: 'default-adult',
    onboarded: false,
    spokenInstructions: false,
    readerLayout: 'stacked',
    audioSequenceMode: 'arabic-then-translation',
  };
}

export function defaultProfiles(): UserProfile[] {
  return [
    {
      id: 'default-adult',
      name: 'Babba / Adult',
      mode: 'adult',
      done: {},
      scores: {},
      quizHistory: [],
      lettersDone: {},
      pronunciationCount: 0,
      pronunciationKeys: {},
      streak: 0,
      lastActiveDate: '',
      bookmarks: [],
      hifz: {},
    },
    {
      id: 'default-child',
      name: 'Yaro / Child',
      mode: 'child',
      done: {},
      scores: {},
      quizHistory: [],
      lettersDone: {},
      pronunciationCount: 0,
      pronunciationKeys: {},
      streak: 0,
      lastActiveDate: '',
      bookmarks: [],
      hifz: {},
    },
  ];
}

function normalizeProfile(p: Partial<UserProfile>): UserProfile {
  return {
    id: p.id || `prof-${Date.now()}`,
    name: p.name || 'Makaranta',
    mode: p.mode === 'child' ? 'child' : 'adult',
    done: p.done || {},
    scores: p.scores || {},
    quizHistory: Array.isArray(p.quizHistory) ? p.quizHistory : [],
    lettersDone: p.lettersDone || {},
    pronunciationCount: typeof p.pronunciationCount === 'number' ? p.pronunciationCount : 0,
    pronunciationKeys: p.pronunciationKeys || {},
    streak: typeof p.streak === 'number' ? p.streak : 0,
    lastActiveDate: p.lastActiveDate || '',
    bookmarks: Array.isArray(p.bookmarks) ? p.bookmarks : [],
    listeningProgress: p.listeningProgress,
    hifz: p.hifz && typeof p.hifz === 'object' ? p.hifz : {},
  };
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaultSettings();
    return {...defaultSettings(), ...JSON.parse(raw)};
  } catch {
    return defaultSettings();
  }
}

export function saveSettings(s: AppSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}

export function loadProfiles(): UserProfile[] {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (!raw) return defaultProfiles();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed.map(normalizeProfile) : defaultProfiles();
  } catch {
    return defaultProfiles();
  }
}

export function saveProfiles(profiles: UserProfile[]): void {
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}

export function createProfile(name: string, mode: ProfileMode): UserProfile {
  return normalizeProfile({
    id: `prof-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim() || (mode === 'child' ? 'Yaro' : 'Makaranta'),
    mode,
  });
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('surahs')) {
        db.createObjectStore('surahs', {keyPath: 'surahNumber'});
      }
      if (!db.objectStoreNames.contains('recordings')) {
        db.createObjectStore('recordings', {keyPath: 'key'});
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function getCachedSurah(surahNumber: number): Promise<VerifiedSurahRecord | null> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('surahs', 'readonly');
    const req = tx.objectStore('surahs').get(surahNumber);
    req.onsuccess = () => resolve((req.result as VerifiedSurahRecord) || null);
    req.onerror = () => reject(req.error);
  });
}

export async function putCachedSurah(record: VerifiedSurahRecord): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('surahs', 'readwrite');
    tx.objectStore('surahs').put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function listCachedSurahs(): Promise<VerifiedSurahRecord[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('surahs', 'readonly');
    const req = tx.objectStore('surahs').getAll();
    req.onsuccess = () => resolve((req.result as VerifiedSurahRecord[]) || []);
    req.onerror = () => reject(req.error);
  });
}

export async function deleteSurahAudioOnly(surahNumber: number): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    const keys = await cache.keys();
    const sss = String(surahNumber).padStart(3, '0');
    await Promise.all(
      keys.filter((r) => new RegExp(`/${sss}\\d{3}\\.mp3$`).test(r.url)).map((r) => cache.delete(r)),
    );
  } catch {
    // Ignore cache cleanup errors
  }
  removeDownloadJob(surahNumber);
}

export async function deleteSingleVerseAudio(
  surahNumber: number,
  ayahNumber: number,
): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    const keys = await cache.keys();
    const sss = String(surahNumber).padStart(3, '0');
    const aaa = String(ayahNumber).padStart(3, '0');
    await Promise.all(
      keys.filter((r) => r.url.endsWith(`/${sss}${aaa}.mp3`)).map((r) => cache.delete(r)),
    );
  } catch {
    // Ignore cache cleanup errors
  }
}

export async function deleteCachedSurah(surahNumber: number): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction('surahs', 'readwrite');
    tx.objectStore('surahs').delete(surahNumber);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  await deleteSurahAudioOnly(surahNumber);
}

const DOWNLOAD_JOBS_KEY = 'hq_download_jobs_v1';

export function loadDownloadJobs(): Record<number, import('../types/app').SurahDownloadJob> {
  try {
    const raw = localStorage.getItem(DOWNLOAD_JOBS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) || {};
  } catch {
    return {};
  }
}

export function saveDownloadJob(job: import('../types/app').SurahDownloadJob): void {
  try {
    const all = loadDownloadJobs();
    all[job.surahNumber] = job;
    localStorage.setItem(DOWNLOAD_JOBS_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota issues for status metadata
  }
}

export function removeDownloadJob(surahNumber: number): void {
  try {
    const all = loadDownloadJobs();
    delete all[surahNumber];
    localStorage.setItem(DOWNLOAD_JOBS_KEY, JSON.stringify(all));
  } catch {
    // Ignore
  }
}

export async function requestPersistentStorage(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) return false;
  try {
    const already = await navigator.storage.persisted?.();
    if (already) return true;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

export async function getAudioStorageSummary(): Promise<import('../types/app').StorageSummary> {
  const perSurahBytes: Record<number, number> = {};
  let totalAudioBytes = 0;
  let totalAudioFiles = 0;

  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      const keys = await cache.keys();
      for (const req of keys) {
        const match = req.url.match(/\/(\d{3})(\d{3})\.mp3$/);
        if (!match) continue;
        const surahNum = Number(match[1]);
        const res = await cache.match(req);
        if (!res) continue;
        let size = Number(res.headers.get('content-length') || 0);
        if (!size) {
          const blob = await res.clone().blob();
          size = blob.size;
        }
        totalAudioFiles += 1;
        totalAudioBytes += size;
        perSurahBytes[surahNum] = (perSurahBytes[surahNum] || 0) + size;
      }
    } catch {
      // Ignore cache read failures
    }
  }

  let usageBytes: number | undefined;
  let quotaBytes: number | undefined;
  let persisted: boolean | undefined;

  if (typeof navigator !== 'undefined' && navigator.storage) {
    try {
      const est = await navigator.storage.estimate?.();
      usageBytes = est?.usage;
      quotaBytes = est?.quota;
      persisted = await navigator.storage.persisted?.();
    } catch {
      // Ignore
    }
  }

  return {
    totalAudioBytes,
    totalAudioFiles,
    perSurahBytes,
    usageBytes,
    quotaBytes,
    persisted,
  };
}

export function formatBytes(bytes: number): string {
  if (bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export async function saveRecording(rec: VoiceRecording): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('recordings', 'readwrite');
    tx.objectStore('recordings').put(rec);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getRecording(key: string): Promise<VoiceRecording | null> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('recordings', 'readonly');
    const req = tx.objectStore('recordings').get(key);
    req.onsuccess = () => resolve((req.result as VoiceRecording) || null);
    req.onerror = () => reject(req.error);
  });
}

export async function listRecordings(): Promise<VoiceRecording[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('recordings', 'readonly');
    const req = tx.objectStore('recordings').getAll();
    req.onsuccess = () => resolve((req.result as VoiceRecording[]) || []);
    req.onerror = () => reject(req.error);
  });
}

export async function deleteRecording(key: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('recordings', 'readwrite');
    tx.objectStore('recordings').delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
