import {getSurahMeta} from '../data/surahs';
import type {
  ReciterId,
  SurahAudioStats,
  TranslationPref,
  VerifiedAyah,
  VerifiedSurahRecord,
  VerseSearchResult,
} from '../types/app';
import {
  AUDIO_CACHE_NAME,
  getCachedSurah,
  listCachedSurahs,
  putCachedSurah,
  requestPersistentStorage,
  saveDownloadJob,
} from './storage';

const ARABIC_EDITION = 'quran-uthmani';

export const TRANSLATION_EDITIONS: Record<
  Exclude<TranslationPref, 'none'>,
  {
    identifier: string;
    labelHa: string;
    labelEn: string;
    translator: string;
    source: string;
  }
> = {
  gumi: {
    identifier: 'ha.gumi',
    labelHa: 'Hausa — Shaykh Abubakar Mahmoud Gumi',
    labelEn: 'Hausa — Shaykh Abubakar Mahmoud Gumi',
    translator: 'Shaykh Abubakar Mahmoud Gumi',
    source: 'AlQuran Cloud / Tanzil (ha.gumi, non-commercial use)',
  },
  qaribullah: {
    identifier: 'en.qaribullah',
    labelHa: 'Turanci — Qaribullah & Darwish',
    labelEn: 'English — Qaribullah & Darwish',
    translator: 'Shaykh Hasan al-Fatih Qaribullah & Ahmad Darwish',
    source: 'AlQuran Cloud / Tanzil (en.qaribullah, non-commercial use)',
  },
};

export const TRANSLATION_AUDIO_SOURCES = {
  en: {
    narrator: 'Ibrahim Walk (Sahih International)',
    source: 'everyayah.com/data/English/Sahih_Intnl_Ibrahim_Walk_192kbps',
    isHumanRecording: true,
    noteHa:
      'Rikodin muryar mutum ne na Sahih International (Ibrahim Walk) — rubutun da ke allo na Qaribullah & Darwish ne.',
    noteEn:
      'Authentic human narration by Ibrahim Walk (Sahih International); on-screen English text is Qaribullah & Darwish.',
  },
  ha: {
    narrator: 'Hausa Text-to-Speech (Muryar Na’ura)',
    source: 'Browser Web Speech Synthesis (ha.gumi text only)',
    isHumanRecording: false,
    noteHa:
      'Ba a sami rikodin muryar mutum na fassarar Hausa aya-ba-aya mai lasisi ba. Ana amfani da muryar na’ura (TTS) kan fassarar Shaykh Abubakar Gumi kaɗai.',
    noteEn:
      'No verified verse-by-verse human Hausa audio recording is available; using clearly labelled Hausa TTS on Shaykh Gumi text only.',
  },
} as const;

export const RECITERS: {id: ReciterId; labelHa: string; labelEn: string}[] = [
  {
    id: 'Husary_Muallim_128kbps',
    labelHa: 'Al-Husary (Muallim — koyarwa)',
    labelEn: 'Al-Husary (Muallim — teaching)',
  },
  {
    id: 'Husary_128kbps',
    labelHa: 'Al-Husary (Murattal)',
    labelEn: 'Al-Husary (Murattal)',
  },
];

export class QuranVerificationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'QuranVerificationError';
  }
}

export async function computeSha256(payload: string): Promise<string> {
  const bytes = new TextEncoder().encode(payload);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function serializeForChecksumV1(
  surahNumber: number,
  arabicEdition: string,
  translationEdition: string | undefined,
  ayahs: VerifiedAyah[],
): string {
  return JSON.stringify({
    surahNumber,
    arabicEdition,
    translationEdition: translationEdition || '',
    ayahs: ayahs.map((a) => [a.numberInSurah, a.text, a.translation || '']),
  });
}

function serializeForChecksumV2(
  surahNumber: number,
  arabicEdition: string,
  translationEdition: string | undefined,
  ayahs: VerifiedAyah[],
): string {
  return JSON.stringify({
    v: 2,
    surahNumber,
    arabicEdition,
    translationEdition: translationEdition || '',
    ayahs: ayahs.map((a) => [
      a.numberInSurah,
      a.juz ?? 0,
      a.text,
      a.translations?.gumi || '',
      a.translations?.qaribullah || '',
      a.translation || '',
    ]),
  });
}

export async function verifyRecordIntegrity(rec: VerifiedSurahRecord): Promise<boolean> {
  const meta = getSurahMeta(rec.surahNumber);
  if (!meta) return false;
  if (rec.arabicEdition !== ARABIC_EDITION) return false;
  if (rec.ayahCount !== meta.ayahCount || rec.ayahs.length !== meta.ayahCount) return false;
  const payload =
    rec.checksumVersion === 2
      ? serializeForChecksumV2(rec.surahNumber, rec.arabicEdition, rec.translationEdition, rec.ayahs)
      : serializeForChecksumV1(rec.surahNumber, rec.arabicEdition, rec.translationEdition, rec.ayahs);
  const expectedHash = await computeSha256(payload);
  return expectedHash === rec.checksum;
}

interface AlQuranCloudResponse {
  data?: {
    number?: number;
    edition?: {identifier?: string};
    ayahs?: {numberInSurah?: number; juz?: number; text?: string}[];
  };
}

interface FetchedAyah {
  numberInSurah: number;
  juz?: number;
  text: string;
}

async function fetchEdition(surahNumber: number, edition: string): Promise<FetchedAyah[]> {
  const meta = getSurahMeta(surahNumber);
  if (!meta) throw new QuranVerificationError(`Invalid surah number: ${surahNumber}`);

  const url = `https://api.alquran.cloud/v1/surah/${surahNumber}/${edition}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new QuranVerificationError(`Source returned HTTP ${res.status} for ${edition}`);
  }
  const json = (await res.json()) as AlQuranCloudResponse;
  const data = json?.data;
  if (!data) {
    throw new QuranVerificationError(`Empty response from source for ${edition}`);
  }
  if (data.number !== surahNumber) {
    throw new QuranVerificationError(`Surah mismatch: expected ${surahNumber}, got ${data.number}`);
  }
  if (data.edition?.identifier !== edition) {
    throw new QuranVerificationError(
      `Edition mismatch: expected ${edition}, got ${data.edition?.identifier || 'unknown'}`,
    );
  }
  if (!Array.isArray(data.ayahs) || data.ayahs.length !== meta.ayahCount) {
    throw new QuranVerificationError(
      `Verse count mismatch: expected ${meta.ayahCount}, got ${Array.isArray(data.ayahs) ? data.ayahs.length : 0}`,
    );
  }
  return data.ayahs.map((a, idx) => {
    if (typeof a.text !== 'string' || !a.text.length) {
      throw new QuranVerificationError(`Missing verse text at verse ${idx + 1}`);
    }
    return {
      numberInSurah: typeof a.numberInSurah === 'number' ? a.numberInSurah : idx + 1,
      juz: typeof a.juz === 'number' && a.juz >= 1 && a.juz <= 30 ? a.juz : undefined,
      text: a.text,
    };
  });
}

export function getAyahTranslationText(ayah: VerifiedAyah, pref: TranslationPref): string {
  if (pref === 'none') return '';
  if (pref === 'gumi') return ayah.translations?.gumi ?? ayah.translation ?? '';
  if (pref === 'qaribullah') return ayah.translations?.qaribullah ?? ayah.translation ?? '';
  return ayah.translation ?? '';
}

export function getSurahJuzRange(record: VerifiedSurahRecord | null): {min: number; max: number} | null {
  if (!record || record.ayahs.length === 0) return null;
  const juzNums = record.ayahs
    .map((a) => a.juz)
    .filter((j): j is number => typeof j === 'number' && j >= 1 && j <= 30);
  if (juzNums.length === 0) return null;
  return {min: Math.min(...juzNums), max: Math.max(...juzNums)};
}

function projectRecordForPref(
  rec: VerifiedSurahRecord,
  translationPref: TranslationPref,
): VerifiedSurahRecord {
  if (translationPref === 'none') return rec;
  const targetEdition = TRANSLATION_EDITIONS[translationPref].identifier;
  return {
    ...rec,
    translationEdition: targetEdition,
    ayahs: rec.ayahs.map((a) => ({
      ...a,
      translation: a.translations?.[translationPref] ?? a.translation,
    })),
  };
}

export async function loadVerifiedSurah(
  surahNumber: number,
  translationPref: TranslationPref,
): Promise<{record: VerifiedSurahRecord; fromCache: boolean}> {
  const targetEdition =
    translationPref !== 'none' ? TRANSLATION_EDITIONS[translationPref].identifier : undefined;
  const cached = await getCachedSurah(surahNumber);

  let validCached: VerifiedSurahRecord | null = null;
  if (cached) {
    const valid = await verifyRecordIntegrity(cached);
    if (!valid) {
      throw new QuranVerificationError('Saved surah failed SHA-256 integrity verification');
    }
    validCached = cached;
    const hasJuz = typeof cached.ayahs[0]?.juz === 'number';
    const hasRequestedTranslation =
      !targetEdition ||
      cached.translationEdition === targetEdition ||
      (translationPref !== 'none' && Boolean(cached.ayahs[0]?.translations?.[translationPref]));

    if (hasRequestedTranslation && (hasJuz || (typeof navigator !== 'undefined' && !navigator.onLine))) {
      return {record: projectRecordForPref(cached, translationPref), fromCache: true};
    }
  }

  let arabicAyahs: FetchedAyah[];
  if (validCached && typeof validCached.ayahs[0]?.juz === 'number') {
    arabicAyahs = validCached.ayahs.map((a) => ({
      numberInSurah: a.numberInSurah,
      juz: a.juz,
      text: a.text,
    }));
  } else {
    arabicAyahs = await fetchEdition(surahNumber, ARABIC_EDITION);
  }

  let fetchedTr: FetchedAyah[] | null = null;
  if (
    targetEdition &&
    !(
      validCached &&
      translationPref !== 'none' &&
      (validCached.translationEdition === targetEdition ||
        Boolean(validCached.ayahs[0]?.translations?.[translationPref]))
    )
  ) {
    fetchedTr = await fetchEdition(surahNumber, targetEdition);
  }

  const combined: VerifiedAyah[] = arabicAyahs.map((a, idx) => {
    const prev = validCached?.ayahs[idx];
    const prevTranslations = {
      ...(prev?.translations || {}),
      ...(validCached?.translationEdition === 'ha.gumi' && prev?.translation
        ? {gumi: prev.translation}
        : {}),
      ...(validCached?.translationEdition === 'en.qaribullah' && prev?.translation
        ? {qaribullah: prev.translation}
        : {}),
    };

    if (fetchedTr && translationPref !== 'none') {
      prevTranslations[translationPref] = fetchedTr[idx]?.text;
    }

    const activeTrText =
      translationPref !== 'none'
        ? prevTranslations[translationPref] ?? prev?.translation
        : prev?.translation;

    return {
      numberInSurah: a.numberInSurah,
      juz: a.juz ?? prev?.juz,
      text: a.text,
      translation: activeTrText,
      translations: prevTranslations,
    };
  });

  const trEdition = targetEdition || validCached?.translationEdition;
  const checksum = await computeSha256(
    serializeForChecksumV2(surahNumber, ARABIC_EDITION, trEdition, combined),
  );

  const record: VerifiedSurahRecord = {
    surahNumber,
    arabicEdition: ARABIC_EDITION,
    translationEdition: trEdition,
    ayahCount: combined.length,
    ayahs: combined,
    checksum,
    checksumVersion: 2,
    savedAt: Date.now(),
  };

  await putCachedSurah(record);
  return {record: projectRecordForPref(record, translationPref), fromCache: false};
}

export function ayahAudioUrl(reciter: ReciterId, surahNumber: number, ayahNumber: number): string {
  const sss = String(surahNumber).padStart(3, '0');
  const aaa = String(ayahNumber).padStart(3, '0');
  return `https://everyayah.com/data/${reciter}/${sss}${aaa}.mp3`;
}

export function englishTranslationAudioUrl(surahNumber: number, ayahNumber: number): string {
  const sss = String(surahNumber).padStart(3, '0');
  const aaa = String(ayahNumber).padStart(3, '0');
  return `https://everyayah.com/data/English/Sahih_Intnl_Ibrahim_Walk_192kbps/${sss}${aaa}.mp3`;
}

const MIN_VALID_AUDIO_BYTES = 512;
const activeDownloadLocks = new Set<number>();

export function isSurahDownloadActive(surahNumber: number): boolean {
  return activeDownloadLocks.has(surahNumber);
}

async function readValidCachedAudioBlob(cache: Cache, url: string): Promise<Blob | null> {
  try {
    const match = await cache.match(url);
    if (!match || !match.ok) return null;
    const blob = await match.blob();
    if (blob.size < MIN_VALID_AUDIO_BYTES) {
      await cache.delete(url);
      return null;
    }
    return blob;
  } catch {
    return null;
  }
}

async function fetchAndVerifyAudioIntoCache(
  cache: Cache,
  url: string,
  signal?: AbortSignal,
): Promise<boolean> {
  const existing = await readValidCachedAudioBlob(cache, url);
  if (existing) return true;

  const res = await fetch(url, {signal});
  if (!res.ok) return false;
  const blob = await res.clone().blob();
  if (blob.size < MIN_VALID_AUDIO_BYTES) return false;
  await cache.put(url, res);
  return true;
}

export interface AudioPlayabilityResult {
  available: boolean;
  fromCache: boolean;
  url?: string;
  revoke?: () => void;
  offlineMissing?: boolean;
}

async function resolveAudioPlayability(
  remoteUrl: string,
  isOnline: boolean,
): Promise<AudioPlayabilityResult> {
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      const blob = await readValidCachedAudioBlob(cache, remoteUrl);
      if (blob) {
        const objectUrl = URL.createObjectURL(blob);
        return {
          available: true,
          fromCache: true,
          url: objectUrl,
          revoke: () => URL.revokeObjectURL(objectUrl),
        };
      }
    } catch {
      // Check online fallback
    }
  }

  if (!isOnline) {
    return {
      available: false,
      fromCache: false,
      offlineMissing: true,
    };
  }

  return {
    available: true,
    fromCache: false,
    url: remoteUrl,
  };
}

export async function getPlayableAudioSrc(
  reciter: ReciterId,
  surahNumber: number,
  ayahNumber: number,
  isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true,
): Promise<AudioPlayabilityResult> {
  return resolveAudioPlayability(ayahAudioUrl(reciter, surahNumber, ayahNumber), isOnline);
}

export async function getPlayableEnglishTranslationAudioSrc(
  surahNumber: number,
  ayahNumber: number,
  isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true,
): Promise<AudioPlayabilityResult> {
  return resolveAudioPlayability(englishTranslationAudioUrl(surahNumber, ayahNumber), isOnline);
}

export async function getSurahAudioStats(
  surahNumber: number,
  reciter: ReciterId,
): Promise<SurahAudioStats> {
  const meta = getSurahMeta(surahNumber);
  const totalVerses = meta?.ayahCount || 0;
  const cachedArabicAyahs: number[] = [];
  const cachedEnglishAyahs: number[] = [];
  let bytesCached = 0;

  if (typeof window !== 'undefined' && 'caches' in window && meta) {
    try {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      const sss = String(surahNumber).padStart(3, '0');
      const keys = await cache.keys();
      const surahRequests = keys.filter((r) => new RegExp(`/${sss}\\d{3}\\.mp3$`).test(r.url));

      for (const req of surahRequests) {
        const match = req.url.match(new RegExp(`/${sss}(\\d{3})\\.mp3$`));
        const ayahNum = match ? Number(match[1]) : 0;
        const res = await cache.match(req);
        if (!res || !res.ok) continue;
        let size = Number(res.headers.get('content-length') || 0);
        if (!size) {
          const blob = await res.clone().blob();
          size = blob.size;
        }
        if (size < MIN_VALID_AUDIO_BYTES) continue;
        bytesCached += size;
        if (ayahNum >= 1 && ayahNum <= totalVerses) {
          if (req.url.includes(`/${reciter}/`)) {
            cachedArabicAyahs.push(ayahNum);
          } else if (req.url.includes('/Sahih_Intnl_Ibrahim_Walk_192kbps/')) {
            cachedEnglishAyahs.push(ayahNum);
          }
        }
      }
    } catch {
      // Ignore cache read failures
    }
  }

  cachedArabicAyahs.sort((a, b) => a - b);
  cachedEnglishAyahs.sort((a, b) => a - b);

  return {
    surahNumber,
    arabicVersesCached: cachedArabicAyahs.length,
    englishVersesCached: cachedEnglishAyahs.length,
    totalVerses,
    bytesCached,
    cachedArabicAyahs,
    cachedEnglishAyahs,
  };
}

export async function downloadSingleVerseAudio(
  surahNumber: number,
  ayahNumber: number,
  reciter: ReciterId,
  includeEnglishAudio = false,
): Promise<{arabicSaved: boolean; englishSaved: boolean}> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return {arabicSaved: false, englishSaved: false};
  }
  await requestPersistentStorage();
  const cache = await caches.open(AUDIO_CACHE_NAME);
  let arabicSaved = false;
  let englishSaved = false;

  try {
    arabicSaved = await fetchAndVerifyAudioIntoCache(
      cache,
      ayahAudioUrl(reciter, surahNumber, ayahNumber),
    );
  } catch {
    arabicSaved = false;
  }

  if (includeEnglishAudio) {
    try {
      englishSaved = await fetchAndVerifyAudioIntoCache(
        cache,
        englishTranslationAudioUrl(surahNumber, ayahNumber),
      );
    } catch {
      englishSaved = false;
    }
  }

  return {arabicSaved, englishSaved};
}

export async function downloadSurahForOffline(
  surahNumber: number,
  reciter: ReciterId,
  onProgress: (done: number, total: number, failedCount?: number) => void,
  translationPref: TranslationPref = 'gumi',
  includeEnglishAudio = false,
  signal?: AbortSignal,
): Promise<{record: VerifiedSurahRecord; completedFiles: number; totalFiles: number; failedFiles: number}> {
  const meta = getSurahMeta(surahNumber);
  if (!meta) throw new QuranVerificationError(`Invalid surah ${surahNumber}`);

  if (activeDownloadLocks.has(surahNumber)) {
    throw new QuranVerificationError(`Download already in progress for surah ${surahNumber}`);
  }

  activeDownloadLocks.add(surahNumber);
  try {
    await requestPersistentStorage();
    const totalFiles = includeEnglishAudio ? meta.ayahCount * 2 : meta.ayahCount;
    const totalSteps = 2 + totalFiles;
    onProgress(0, totalSteps, 0);

    // Cache both Hausa (ha.gumi) and English (en.qaribullah) verified translations offline
    await loadVerifiedSurah(surahNumber, 'gumi');
    onProgress(1, totalSteps, 0);

    let record: VerifiedSurahRecord;
    try {
      const res = await loadVerifiedSurah(surahNumber, 'qaribullah');
      record =
        translationPref === 'gumi'
          ? (await loadVerifiedSurah(surahNumber, 'gumi')).record
          : res.record;
    } catch {
      record = (
        await loadVerifiedSurah(
          surahNumber,
          translationPref === 'none' ? 'gumi' : translationPref,
        )
      ).record;
    }
    onProgress(2, totalSteps, 0);

    let completedSteps = 2;
    let completedAudioFiles = 0;
    let failedFiles = 0;

    saveDownloadJob({
      surahNumber,
      reciter,
      includeEnglishAudio,
      totalFiles,
      completedFiles: 0,
      failedFiles: 0,
      status: 'in-progress',
      updatedAt: Date.now(),
    });

    if (typeof window !== 'undefined' && 'caches' in window) {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      for (let i = 1; i <= meta.ayahCount; i++) {
        if (signal?.aborted) {
          saveDownloadJob({
            surahNumber,
            reciter,
            includeEnglishAudio,
            totalFiles,
            completedFiles: completedAudioFiles,
            failedFiles: totalFiles - completedAudioFiles,
            status: 'partial',
            updatedAt: Date.now(),
          });
          throw new DOMException('Download aborted', 'AbortError');
        }

        const url = ayahAudioUrl(reciter, surahNumber, i);
        try {
          const ok = await fetchAndVerifyAudioIntoCache(cache, url, signal);
          if (ok) completedAudioFiles += 1;
          else failedFiles += 1;
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') {
            saveDownloadJob({
              surahNumber,
              reciter,
              includeEnglishAudio,
              totalFiles,
              completedFiles: completedAudioFiles,
              failedFiles: totalFiles - completedAudioFiles,
              status: 'partial',
              updatedAt: Date.now(),
            });
            throw err;
          }
          failedFiles += 1;
        }
        completedSteps += 1;
        onProgress(completedSteps, totalSteps, failedFiles);

        if (includeEnglishAudio) {
          const enUrl = englishTranslationAudioUrl(surahNumber, i);
          try {
            const okEn = await fetchAndVerifyAudioIntoCache(cache, enUrl, signal);
            if (okEn) completedAudioFiles += 1;
            else failedFiles += 1;
          } catch (err) {
            if (err instanceof DOMException && err.name === 'AbortError') {
              saveDownloadJob({
                surahNumber,
                reciter,
                includeEnglishAudio,
                totalFiles,
                completedFiles: completedAudioFiles,
                failedFiles: totalFiles - completedAudioFiles,
                status: 'partial',
                updatedAt: Date.now(),
              });
              throw err;
            }
            failedFiles += 1;
          }
          completedSteps += 1;
          onProgress(completedSteps, totalSteps, failedFiles);
        }

        if (i % 5 === 0 || i === meta.ayahCount) {
          saveDownloadJob({
            surahNumber,
            reciter,
            includeEnglishAudio,
            totalFiles,
            completedFiles: completedAudioFiles,
            failedFiles,
            status: i === meta.ayahCount && failedFiles === 0 ? 'complete' : 'in-progress',
            updatedAt: Date.now(),
          });
        }
      }
    } else {
      onProgress(totalSteps, totalSteps, totalFiles);
      failedFiles = totalFiles;
    }

    saveDownloadJob({
      surahNumber,
      reciter,
      includeEnglishAudio,
      totalFiles,
      completedFiles: completedAudioFiles,
      failedFiles,
      status: failedFiles === 0 && completedAudioFiles >= totalFiles ? 'complete' : 'partial',
      updatedAt: Date.now(),
    });

    return {record, completedFiles: completedAudioFiles, totalFiles, failedFiles};
  } finally {
    activeDownloadLocks.delete(surahNumber);
  }
}

export async function searchCachedVerses(
  query: string,
  limit = 40,
): Promise<{results: VerseSearchResult[]; searchedSurahs: number}> {
  const q = query.trim().toLowerCase();
  const cached = await listCachedSurahs();
  if (!q || cached.length === 0) {
    return {results: [], searchedSurahs: cached.length};
  }

  const sorted = [...cached].sort((a, b) => a.surahNumber - b.surahNumber);
  const results: VerseSearchResult[] = [];
  let verifiedCount = 0;

  for (const rec of sorted) {
    const valid = await verifyRecordIntegrity(rec);
    if (!valid) continue;
    verifiedCount += 1;

    for (const ayah of rec.ayahs) {
      const gumi = ayah.translations?.gumi ?? (rec.translationEdition === 'ha.gumi' ? ayah.translation : '') ?? '';
      const qaribullah =
        ayah.translations?.qaribullah ?? (rec.translationEdition === 'en.qaribullah' ? ayah.translation : '') ?? '';

      let matchField: VerseSearchResult['matchField'] | null = null;
      let translationText = gumi || qaribullah || '';

      if (gumi.toLowerCase().includes(q)) {
        matchField = 'gumi';
        translationText = gumi;
      } else if (qaribullah.toLowerCase().includes(q)) {
        matchField = 'qaribullah';
        translationText = qaribullah;
      } else if (ayah.text.includes(query.trim())) {
        matchField = 'arabic';
      }

      if (matchField) {
        results.push({
          surahNumber: rec.surahNumber,
          ayahNumber: ayah.numberInSurah,
          juz: ayah.juz,
          arabicText: ayah.text,
          translationText,
          matchField,
        });
        if (results.length >= limit) {
          return {results, searchedSurahs: verifiedCount};
        }
      }
    }
  }

  return {results, searchedSurahs: verifiedCount};
}
