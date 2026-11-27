import type {Lang, LessonCategory, LessonItem, LetterItem, PracticeWord, QuizQuestion} from '../types/app';

export const TEACHER_NOTICE = {
  ha: 'Yana buƙatar duba na malami — Waɗannan bayanan an rubuta su don wannan manhaja kuma malami bai gama tantance su ba tukunna.',
  en: 'Needs teacher verification — These lesson notes and drills were written for this app and have not yet been verified by a qualified teacher.',
};

export const UI_TEXT = {
  ha: {
    appName: "Hasken Qur'ani",
    subtitle: 'Koyon karatun Al-Qur’ani mataki-mataki',
    home: 'Gida',
    letters: 'Haruffa',
    quran: "Al-Qur'ani",
    practice: 'Gwaji',
    more: 'Ƙari',
    join: 'Haɗawa',
    harakat: 'Wasula',
    qaida: "Qa'ida",
    tajweed: 'Tajwidi',
    audio: 'Sauraro',
    quizzes: 'Gwaje-gwaje',
    match: 'Wasan Daidaitawa',
    speak: 'Muryarka',
    progress: 'Ci gaba',
    offline: 'Ajiyar Offline',
    settings: 'Saituna',
    todayLessons: 'Darasin yau',
    imAdult: 'Ni babba ne',
    imChild: 'Yaro ne',
    switchProfile: 'Sauya yanayi',
    startQuiz: 'Fara gwaji',
    next: 'Na gaba',
    seeResult: 'Duba sakamako',
    back: 'Koma',
    translationLabel: 'Fassara',
    translationGumi: 'Hausa — Shaykh Abubakar Gumi',
    translationQaribullah: 'Turanci — Qaribullah & Darwish',
    translationNone: 'Larabci kawai',
    reciterLabel: 'Mai karatu',
    play: 'Saurara',
    pause: 'Dakata',
    prevVerse: 'Baya',
    nextVerse: 'Gaba',
    repeatLabel: 'Maimaitawa',
    speedLabel: 'Gudu',
    downloadOffline: 'Sauke domin rashin yanar gizo',
    downloading: 'Ana saukewa...',
    downloadDone: 'An gama saukewa',
    searchSurah: 'Nemo sura (suna ko lamba)...',
    markLearned: 'An kammala wannan harafi',
    learned: 'An koya',
    isolated: 'Shi kaɗai',
    initial: 'Farko',
    medial: 'Tsakiya',
    final: 'Ƙarshe',
    heavyLetter: 'Harafi mai nauyi (Tafkheem)',
    lightLetter: 'Harafi mai sauƙi (Tarqeeq)',
    nonConnector: 'Ba ya haɗuwa da na bayansa',
    recordVoice: 'Ɗauki muryarka',
    stopRecord: 'Tsayar da rikodi',
    playMine: 'Ji muryarka',
    saveTeacher: 'Ajiye a matsayin samfurin malami',
    playTeacher: 'Ji samfurin malami',
    importTeacher: 'Shigar da rikodin malami',
    listenRepeat: 'Saurara & Maimaita',
    compareVoices: 'Gwada: Malami sannan Nawa',
    tajweedDisclaimer: 'Malami ne kaɗai ke iya tabbatar da ingancin Tajwidi; wannan manhaja ko AI ba sa ba da shaidar Tajwidi.',
    voiceAssistantTitle: 'Mataimakin Murya',
    voiceListenBtn: 'Magana (Umarni)',
    voiceListening: 'Ana saurare...',
    voicePlaceholder: 'Rubuta umarni (misali: "buɗe haruffa", "sura 1", "saurara", "dakata")...',
    voiceRun: 'Aiwatar',
    spokenInstructionsLabel: 'Karanta umarnin koyo (Hausa / English kawai)',
    noMic: 'Ba a sami izinin makirufo ba ko na’urar ba ta goyan baya. Yi amfani da rubutu a ƙasa.',
    offlineMode: 'Babu yanar gizo — Ana amfani da bayanan da aka ajiye.',
    adultGateTitle: 'Tabbatar da babba',
    adultGatePrompt: 'Don fita daga yanayin yara, amsa wannan lissafi:',
    adultGateWrong: 'Amsar ba daidai ba ce. Za a ci gaba a yanayin yara.',
    confirm: 'Tabbatar',
    cancel: 'Soke',
    notFound: 'Ba a samu shafin ba.',
    verifyFailed: 'Ba a iya tantance sahihancin rubutun Al-Qur’ani daga tushe ba. Ba za a nuna rubutun ba.',
    loading: 'Ana lodawa...',
    retry: 'Sake gwadawa',
    replay: 'Sake',
    resumeAudio: 'Ci gaba',
    listenTranslation: 'Ji fassara',
    listenArabic: 'Tilawa',
    layoutStacked: 'Ƙasa da ƙasa',
    layoutSideBySide: 'Gefe da gefe (Larabci + Fassara)',
    bookmarkSave: 'Ajiye aya',
    bookmarkSaved: 'An ajiye',
    bookmarksTitle: 'Ayoyin da aka ajiye',
    continueListening: 'Ci gaba da sauraro',
    stopAudio: 'Tsayar',
    repeatSurah: 'Maimaita Sura',
    offlineMissingAudio: 'Babu yanar gizo kuma ba a sauke sautin wannan aya ba.',
    cancelDownload: 'Dakatar da saukewa',
    resumeDownload: 'Ci gaba da saukewa',
    deleteAudioOnly: 'Share sauti kawai',
  },
  en: {
    appName: "Hasken Qur'ani",
    subtitle: 'Step-by-step Quran reading companion',
    home: 'Home',
    letters: 'Letters',
    quran: "Qur'an",
    practice: 'Practice',
    more: 'More',
    join: 'Joining',
    harakat: 'Harakat',
    qaida: 'Qaida',
    tajweed: 'Tajweed',
    audio: 'Audio',
    quizzes: 'Quizzes',
    match: 'Matching',
    speak: 'Speak',
    progress: 'Progress',
    offline: 'Offline',
    settings: 'Settings',
    todayLessons: 'Today’s lessons',
    imAdult: 'I am an adult',
    imChild: 'Child mode',
    switchProfile: 'Switch mode',
    startQuiz: 'Start quiz',
    next: 'Next',
    seeResult: 'See result',
    back: 'Back',
    translationLabel: 'Translation',
    translationGumi: 'Hausa — Shaykh Abubakar Gumi',
    translationQaribullah: 'English — Qaribullah & Darwish',
    translationNone: 'Arabic only',
    reciterLabel: 'Reciter',
    play: 'Listen',
    pause: 'Pause',
    prevVerse: 'Prev',
    nextVerse: 'Next',
    repeatLabel: 'Repeat',
    speedLabel: 'Speed',
    downloadOffline: 'Download for offline use',
    downloading: 'Downloading...',
    downloadDone: 'Download complete',
    searchSurah: 'Search surah or saved verses...',
    markLearned: 'Mark letter learned',
    learned: 'Learned',
    isolated: 'Isolated',
    initial: 'Initial',
    medial: 'Medial',
    final: 'Final',
    heavyLetter: 'Heavy letter (Tafkheem)',
    lightLetter: 'Light letter (Tarqeeq)',
    nonConnector: 'Does not join to the following letter',
    recordVoice: 'Record your voice',
    stopRecord: 'Stop recording',
    playMine: 'Play yours',
    saveTeacher: 'Save as teacher model',
    playTeacher: 'Play teacher model',
    importTeacher: 'Import teacher audio',
    listenRepeat: 'Listen & Repeat',
    compareVoices: 'Compare: Teacher then Mine',
    tajweedDisclaimer: 'Only a qualified human teacher can certify Tajweed; neither this app nor AI certifies Tajweed.',
    voiceAssistantTitle: 'Voice Assistant',
    voiceListenBtn: 'Speak command',
    voiceListening: 'Listening...',
    voicePlaceholder: 'Type a command (e.g. "open letters", "surah 1", "play", "pause")...',
    voiceRun: 'Run',
    spokenInstructionsLabel: 'Spoken learning guidance (Hausa / English only)',
    noMic: 'Microphone permission unavailable or unsupported. Use the text command box below.',
    offlineMode: 'Offline mode — Using locally saved data.',
    adultGateTitle: 'Grown-up check',
    adultGatePrompt: 'To leave child mode, answer this sum:',
    adultGateWrong: 'Incorrect answer. Staying in child mode.',
    confirm: 'Confirm',
    cancel: 'Cancel',
    notFound: 'Page not found.',
    verifyFailed: 'Could not verify authentic Quran source text. Verse text is hidden.',
    loading: 'Loading...',
    retry: 'Retry',
    replay: 'Replay',
    resumeAudio: 'Resume',
    listenTranslation: 'Translation',
    listenArabic: 'Recite',
    layoutStacked: 'Stacked',
    layoutSideBySide: 'Side by side (Arabic + Translation)',
    bookmarkSave: 'Bookmark',
    bookmarkSaved: 'Saved',
    bookmarksTitle: 'Bookmarked verses',
    continueListening: 'Continue listening',
    stopAudio: 'Stop',
    repeatSurah: 'Loop Surah',
    offlineMissingAudio: 'You are offline and this verse audio has not been downloaded.',
    cancelDownload: 'Pause download',
    resumeDownload: 'Resume download',
    deleteAudioOnly: 'Delete audio only',
  },
};

export function t(lang: Lang, key: keyof typeof UI_TEXT.ha): string {
  return UI_TEXT[lang][key] || UI_TEXT.ha[key];
}

export const LETTERS: LetterItem[] = [
  {
    index: 0, glyph: 'ا', nameAr: 'ألف', nameHa: 'Alif', nameEn: 'Alif',
    soundHa: 'Madaidaicin sauti mai buɗewa kamar "a" idan yana da hamza, ko tsawaita sautin fatha.',
    soundEn: 'Lengthens the "a" vowel, or carries hamza for a glottal stop.',
    makhrajHa: 'Sararin baki (Al-Jawf) wajen ja', makhrajEn: 'Empty space of mouth & throat (Al-Jawf)',
    heavy: false, nonConnector: true,
    forms: {isolated: 'ا', initial: 'ا', medial: 'ـا', final: 'ـا'},
    syllables: {fatha: 'أَ', kasra: 'إِ', damma: 'أُ', romFatha: 'a', romKasra: 'i', romDamma: 'u'},
  },
  {
    index: 1, glyph: 'ب', nameAr: 'باء', nameHa: 'Ba', nameEn: 'Ba',
    soundHa: 'Kamar "b" a Hausa; leɓuna biyu suna haɗuwa da ƙarfi.',
    soundEn: 'Soft "b" sound produced by closing both lips together.',
    makhrajHa: 'Tsakanin leɓuna biyu (Ash-Shafatan)', makhrajEn: 'Both lips pressed together',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب'},
    syllables: {fatha: 'بَ', kasra: 'بِ', damma: 'بُ', romFatha: 'ba', romKasra: 'bi', romDamma: 'bu'},
  },
  {
    index: 2, glyph: 'ت', nameAr: 'تاء', nameHa: 'Ta', nameEn: 'Ta',
    soundHa: 'Kamar "t" mai laushi da ɗan iska kaɗan a ƙarshe.',
    soundEn: 'Light "t" with tip of tongue against upper front teeth gums.',
    makhrajHa: 'Tsini na harshe da tushen haƙoran gaba na sama', makhrajEn: 'Tip of tongue against upper front incisors',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت'},
    syllables: {fatha: 'تَ', kasra: 'تِ', damma: 'تُ', romFatha: 'ta', romKasra: 'ti', romDamma: 'tu'},
  },
  {
    index: 3, glyph: 'ث', nameAr: 'ثاء', nameHa: 'Tha', nameEn: 'Tha',
    soundHa: 'Ana sanya tsini na harshe a tsakanin haƙoran gaba kamar "th" a Turanci ("think").',
    soundEn: 'Soft "th" as in "think", tongue tip lightly between front teeth.',
    makhrajHa: 'Tsini na harshe da gefen haƙoran gaba na sama', makhrajEn: 'Tip of tongue at edges of upper front teeth',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ث', initial: 'ثـ', medial: 'ـثـ', final: 'ـث'},
    syllables: {fatha: 'ثَ', kasra: 'ثِ', damma: 'ثُ', romFatha: 'tha', romKasra: 'thi', romDamma: 'thu'},
  },
  {
    index: 4, glyph: 'ج', nameAr: 'جيم', nameHa: 'Jim', nameEn: 'Jeem',
    soundHa: 'Kamar "j" a Hausa ("ja"), tsakiyar harshe ya taɓa saman baki.',
    soundEn: 'Crisp "j" as in "jar", middle of tongue touching hard palate.',
    makhrajHa: 'Tsakiyar harshe da rufin baki', makhrajEn: 'Middle of tongue & hard palate',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ج', initial: 'جـ', medial: 'ـجـ', final: 'ـج'},
    syllables: {fatha: 'جَ', kasra: 'جِ', damma: 'جُ', romFatha: 'ja', romKasra: 'ji', romDamma: 'ju'},
  },
  {
    index: 5, glyph: 'ح', nameAr: 'حاء', nameHa: 'Ha (mai sanyi)', nameEn: 'Ha (sharp pharyngeal)',
    soundHa: 'Sautin "h" mai tsarki daga tsakiyar maƙogwaro kamar numfashi mai ɗumi.',
    soundEn: 'Smooth breathy "h" from the middle throat without friction.',
    makhrajHa: 'Tsakiyar maƙogwaro (Wasat al-Halq)', makhrajEn: 'Middle of the throat',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ح', initial: 'حـ', medial: 'ـحـ', final: 'ـح'},
    syllables: {fatha: 'حَ', kasra: 'حِ', damma: 'حُ', romFatha: 'ḥa', romKasra: 'ḥi', romDamma: 'ḥu'},
  },
  {
    index: 6, glyph: 'خ', nameAr: 'خاء', nameHa: 'Kha', nameEn: 'Kha',
    soundHa: 'Sauti mai nauyi da gurnani kaɗan daga saman maƙogwaro.',
    soundEn: 'Heavy raspy "kh" from the upper throat (near soft palate).',
    makhrajHa: 'Saman maƙogwaro (Adna al-Halq)', makhrajEn: 'Uppermost part of throat',
    heavy: true, nonConnector: false,
    forms: {isolated: 'خ', initial: 'خـ', medial: 'ـخـ', final: 'ـخ'},
    syllables: {fatha: 'خَ', kasra: 'خِ', damma: 'خُ', romFatha: 'kha', romKasra: 'khi', romDamma: 'khu'},
  },
  {
    index: 7, glyph: 'د', nameAr: 'دال', nameHa: 'Dal', nameEn: 'Dal',
    soundHa: 'Kamar "d" a Hausa mai laushi.',
    soundEn: 'Clear "d" sound; tongue tip against upper front tooth ridge.',
    makhrajHa: 'Tsini na harshe da tushen haƙoran gaba na sama', makhrajEn: 'Tongue tip against upper front gum ridge',
    heavy: false, nonConnector: true,
    forms: {isolated: 'د', initial: 'د', medial: 'ـد', final: 'ـد'},
    syllables: {fatha: 'دَ', kasra: 'دِ', damma: 'دُ', romFatha: 'da', romKasra: 'di', romDamma: 'du'},
  },
  {
    index: 8, glyph: 'ذ', nameAr: 'ذال', nameHa: 'Dhal', nameEn: 'Dhal',
    soundHa: 'Kamar "th" mai murya ("this"), tsini na harshe a tsakanin haƙora.',
    soundEn: 'Voiced "th" as in "this", tongue tip between front teeth.',
    makhrajHa: 'Tsini na harshe da gefen haƙoran gaba', makhrajEn: 'Tongue tip at edge of upper front teeth',
    heavy: false, nonConnector: true,
    forms: {isolated: 'ذ', initial: 'ذ', medial: 'ـذ', final: 'ـذ'},
    syllables: {fatha: 'ذَ', kasra: 'ذِ', damma: 'ذُ', romFatha: 'dha', romKasra: 'dhi', romDamma: 'dhu'},
  },
  {
    index: 9, glyph: 'ر', nameAr: 'راء', nameHa: 'Ra', nameEn: 'Ra',
    soundHa: 'Kamar "r" mai taɓawa sau ɗaya, tana yin nauyi da fatha/damma, laushi da kasra.',
    soundEn: 'Light tapped "r"; pronounced heavy with fatha/damma and light with kasra.',
    makhrajHa: 'Tsini na harshe kusa da saman dasashi', makhrajEn: 'Top edge of tongue tip near upper gums',
    heavy: false, nonConnector: true,
    forms: {isolated: 'ر', initial: 'ر', medial: 'ـر', final: 'ـر'},
    syllables: {fatha: 'رَ', kasra: 'رِ', damma: 'رُ', romFatha: 'ra', romKasra: 'ri', romDamma: 'ru'},
  },
  {
    index: 10, glyph: 'ز', nameAr: 'زاي', nameHa: 'Zay', nameEn: 'Zay',
    soundHa: 'Kamar "z" a Hausa ("zaki") mai ƙara.',
    soundEn: 'Clear buzzing "z" as in "zoo".',
    makhrajHa: 'Tsini na harshe kusa da haƙoran gaba na ƙasa', makhrajEn: 'Tip of tongue near lower front incisors',
    heavy: false, nonConnector: true,
    forms: {isolated: 'ز', initial: 'ز', medial: 'ـز', final: 'ـز'},
    syllables: {fatha: 'زَ', kasra: 'زِ', damma: 'زُ', romFatha: 'za', romKasra: 'zi', romDamma: 'zu'},
  },
  {
    index: 11, glyph: 'س', nameAr: 'سين', nameHa: 'Sin', nameEn: 'Seen',
    soundHa: 'Kamar "s" a Hausa ("sama") mai laushi.',
    soundEn: 'Light crisp "s" as in "sun".',
    makhrajHa: 'Tsini na harshe kusa da haƙoran ƙasa', makhrajEn: 'Tip of tongue behind lower front teeth',
    heavy: false, nonConnector: false,
    forms: {isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس'},
    syllables: {fatha: 'سَ', kasra: 'سِ', damma: 'سُ', romFatha: 'sa', romKasra: 'si', romDamma: 'su'},
  },
  {
    index: 12, glyph: 'ش', nameAr: 'شين', nameHa: 'Shin', nameEn: 'Sheen',
    soundHa: 'Kamar "sh" a Hausa ("shayi").',
    soundEn: '"sh" as in "shine", middle of tongue raised.',
    makhrajHa: 'Tsakiyar harshe da rufin baki', makhrajEn: 'Middle of tongue toward hard palate',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ش', initial: 'شـ', medial: 'ـشـ', final: 'ـش'},
    syllables: {fatha: 'شَ', kasra: 'شِ', damma: 'شُ', romFatha: 'sha', romKasra: 'shi', romDamma: 'shu'},
  },
  {
    index: 13, glyph: 'ص', nameAr: 'صاد', nameHa: 'Sad', nameEn: 'Sad',
    soundHa: 'Harafi mai nauyi: "s" mai cika baki, baya na harshe ya ɗaga sama.',
    soundEn: 'Heavy emphatic "s" with back of tongue raised.',
    makhrajHa: 'Tsini na harshe da haƙoran ƙasa tare da ɗaga tushen harshe', makhrajEn: 'Tip near lower teeth with back of tongue elevated',
    heavy: true, nonConnector: false,
    forms: {isolated: 'ص', initial: 'صـ', medial: 'ـصـ', final: 'ـص'},
    syllables: {fatha: 'صَ', kasra: 'صِ', damma: 'صُ', romFatha: 'ṣa', romKasra: 'ṣi', romDamma: 'ṣu'},
  },
  {
    index: 14, glyph: 'ض', nameAr: 'ضاد', nameHa: 'Dad', nameEn: 'Dad',
    soundHa: 'Harafi mai nauyi na musamman: gefen harshe yana taɓa haƙoran gaba na sama (gefe).',
    soundEn: 'Heavy emphatic "d" produced from side edge of tongue against upper molars.',
    makhrajHa: 'Gefen harshe da haƙoran gefe na sama', makhrajEn: 'Side edge of tongue against upper molars',
    heavy: true, nonConnector: false,
    forms: {isolated: 'ض', initial: 'ضـ', medial: 'ـضـ', final: 'ـض'},
    syllables: {fatha: 'ضَ', kasra: 'ضِ', damma: 'ضُ', romFatha: 'ḍa', romKasra: 'ḍi', romDamma: 'ḍu'},
  },
  {
    index: 15, glyph: 'ط', nameAr: 'طاء', nameHa: 'Ta (mai nauyi)', nameEn: 'Ta (heavy)',
    soundHa: 'Harafi mai nauyi: "t" mai cika baki da ƙarfi.',
    soundEn: 'Heavy emphatic "t" with back of tongue raised.',
    makhrajHa: 'Tsini na harshe da tushen haƙoran gaba na sama', makhrajEn: 'Tongue tip at upper incisors, back raised',
    heavy: true, nonConnector: false,
    forms: {isolated: 'ط', initial: 'طـ', medial: 'ـطـ', final: 'ـط'},
    syllables: {fatha: 'طَ', kasra: 'طِ', damma: 'طُ', romFatha: 'ṭa', romKasra: 'ṭi', romDamma: 'ṭu'},
  },
  {
    index: 16, glyph: 'ظ', nameAr: 'ظاء', nameHa: 'Za (mai nauyi)', nameEn: 'Za (heavy)',
    soundHa: 'Harafi mai nauyi: kamar "dh" mai cika baki, tsini na harshe a tsakanin haƙora.',
    soundEn: 'Heavy emphatic voiced "th" with back of tongue raised.',
    makhrajHa: 'Tsini na harshe da gefen haƙoran gaba na sama', makhrajEn: 'Tongue tip at upper front teeth edges, back raised',
    heavy: true, nonConnector: false,
    forms: {isolated: 'ظ', initial: 'ظـ', medial: 'ـظـ', final: 'ـظ'},
    syllables: {fatha: 'ظَ', kasra: 'ظِ', damma: 'ظُ', romFatha: 'ẓa', romKasra: 'ẓi', romDamma: 'ẓu'},
  },
  {
    index: 17, glyph: 'ع', nameAr: 'عين', nameHa: 'Ayn', nameEn: 'Ayn',
    soundHa: 'Sauti mai zurfi daga tsakiyar maƙogwaro.',
    soundEn: 'Deep voiced pharyngeal sound from the middle throat.',
    makhrajHa: 'Tsakiyar maƙogwaro (Wasat al-Halq)', makhrajEn: 'Middle throat constriction',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ع', initial: 'عـ', medial: 'ـعـ', final: 'ـع'},
    syllables: {fatha: 'عَ', kasra: 'عِ', damma: 'عُ', romFatha: "'a", romKasra: "'i", romDamma: "'u"},
  },
  {
    index: 18, glyph: 'غ', nameAr: 'غين', nameHa: 'Ghayn', nameEn: 'Ghayn',
    soundHa: 'Sauti mai nauyi da gurnani mai murya daga saman maƙogwaro.',
    soundEn: 'Heavy voiced gargled sound from upper throat.',
    makhrajHa: 'Saman maƙogwaro (Adna al-Halq)', makhrajEn: 'Upper throat near soft palate',
    heavy: true, nonConnector: false,
    forms: {isolated: 'غ', initial: 'غـ', medial: 'ـغـ', final: 'ـغ'},
    syllables: {fatha: 'غَ', kasra: 'غِ', damma: 'غُ', romFatha: 'gha', romKasra: 'ghi', romDamma: 'ghu'},
  },
  {
    index: 19, glyph: 'ف', nameAr: 'فاء', nameHa: 'Fa', nameEn: 'Fa',
    soundHa: 'Kamar "f" a Hausa; haƙoran gaba na sama suna taɓa cikin leɓen ƙasa.',
    soundEn: '"f" as in "fair", upper front teeth lightly on lower lip.',
    makhrajHa: 'Haƙoran sama da cikin leɓen ƙasa', makhrajEn: 'Upper teeth on inner lower lip',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ف', initial: 'فـ', medial: 'ـفـ', final: 'ـف'},
    syllables: {fatha: 'فَ', kasra: 'فِ', damma: 'فُ', romFatha: 'fa', romKasra: 'fi', romDamma: 'fu'},
  },
  {
    index: 20, glyph: 'ق', nameAr: 'قاف', nameHa: 'Qaf', nameEn: 'Qaf',
    soundHa: 'Harafi mai nauyi: "k" mai zurfi daga tushen harshe.',
    soundEn: 'Heavy deep "q" from the very back of tongue against soft palate.',
    makhrajHa: 'Tushen harshe da rufin baki mai laushi', makhrajEn: 'Deep back of tongue & soft palate',
    heavy: true, nonConnector: false,
    forms: {isolated: 'ق', initial: 'قـ', medial: 'ـقـ', final: 'ـق'},
    syllables: {fatha: 'قَ', kasra: 'قِ', damma: 'قُ', romFatha: 'qa', romKasra: 'qi', romDamma: 'qu'},
  },
  {
    index: 21, glyph: 'ك', nameAr: 'كاف', nameHa: 'Kaf', nameEn: 'Kaf',
    soundHa: 'Kamar "k" a Hausa ("karatu") mai laushi.',
    soundEn: 'Light "k" as in "kite", just forward of Qaf.',
    makhrajHa: 'Tushen harshe gaba da Qaf', makhrajEn: 'Back of tongue forward of Qaf',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك'},
    syllables: {fatha: 'كَ', kasra: 'كِ', damma: 'كُ', romFatha: 'ka', romKasra: 'ki', romDamma: 'ku'},
  },
  {
    index: 22, glyph: 'ل', nameAr: 'لام', nameHa: 'Lam', nameEn: 'Lam',
    soundHa: 'Kamar "l" a Hausa ("littafi").',
    soundEn: 'Clear "l" sound from front edge of tongue against upper gums.',
    makhrajHa: 'Gefen gaban harshe da dasashin sama', makhrajEn: 'Front edge of tongue & upper gums',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ل', initial: 'لـ', medial: 'ـلـ', final: 'ـل'},
    syllables: {fatha: 'لَ', kasra: 'لِ', damma: 'لُ', romFatha: 'la', romKasra: 'li', romDamma: 'lu'},
  },
  {
    index: 23, glyph: 'م', nameAr: 'ميم', nameHa: 'Mim', nameEn: 'Meem',
    soundHa: 'Kamar "m" a Hausa ("malami"), leɓuna biyu suna rufe.',
    soundEn: '"m" sound made by gently closing both lips.',
    makhrajHa: 'Leɓuna biyu (Ash-Shafatan)', makhrajEn: 'Both lips closed gently',
    heavy: false, nonConnector: false,
    forms: {isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم'},
    syllables: {fatha: 'مَ', kasra: 'مِ', damma: 'مُ', romFatha: 'ma', romKasra: 'mi', romDamma: 'mu'},
  },
  {
    index: 24, glyph: 'ن', nameAr: 'نون', nameHa: 'Nun', nameEn: 'Noon',
    soundHa: 'Kamar "n" a Hausa ("noma"), tare da ɗan sautin hanci.',
    soundEn: '"n" sound with gentle nasal resonance.',
    makhrajHa: 'Tsini na harshe da dasashin sama', makhrajEn: 'Tongue tip at upper gums + nasal cavity',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن'},
    syllables: {fatha: 'نَ', kasra: 'نِ', damma: 'نُ', romFatha: 'na', romKasra: 'ni', romDamma: 'nu'},
  },
  {
    index: 25, glyph: 'ه', nameAr: 'هاء', nameHa: 'Ha (mai sauƙi)', nameEn: 'Ha (soft)',
    soundHa: 'Kamar "h" a Hausa ("hanya"), daga ƙasan maƙogwaro.',
    soundEn: 'Soft "h" as in "home", from the lowest part of the throat.',
    makhrajHa: 'Ƙasan maƙogwaro (Aqsa al-Halq)', makhrajEn: 'Deepest part of the throat',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ه', initial: 'هـ', medial: 'ـهـ', final: 'ـه'},
    syllables: {fatha: 'هَ', kasra: 'هِ', damma: 'هُ', romFatha: 'ha', romKasra: 'hi', romDamma: 'hu'},
  },
  {
    index: 26, glyph: 'و', nameAr: 'واو', nameHa: 'Waw', nameEn: 'Waw',
    soundHa: 'Kamar "w" a Hausa ("wata"), ana zagaya leɓuna.',
    soundEn: '"w" sound made by rounding both lips.',
    makhrajHa: 'Zagayawar leɓuna biyu', makhrajEn: 'Rounding of both lips',
    heavy: false, nonConnector: true,
    forms: {isolated: 'و', initial: 'و', medial: 'ـو', final: 'ـو'},
    syllables: {fatha: 'وَ', kasra: 'وِ', damma: 'وُ', romFatha: 'wa', romKasra: 'wi', romDamma: 'wu'},
  },
  {
    index: 27, glyph: 'ي', nameAr: 'ياء', nameHa: 'Ya', nameEn: 'Ya',
    soundHa: 'Kamar "y" a Hausa ("yaro").',
    soundEn: '"y" as in "yes", middle of tongue rising toward palate.',
    makhrajHa: 'Tsakiyar harshe', makhrajEn: 'Middle of tongue raised toward palate',
    heavy: false, nonConnector: false,
    forms: {isolated: 'ي', initial: 'يـ', medial: 'ـيـ', final: 'ـي'},
    syllables: {fatha: 'يَ', kasra: 'يِ', damma: 'يُ', romFatha: 'ya', romKasra: 'yi', romDamma: 'yu'},
  },
];

export const MARKS = [
  {id: 'fatha', symbol: 'ـَ', char: '\u064E', nameHa: 'Fatha (wasali a sama)', nameEn: 'Fatha (above)', sound: 'a'},
  {id: 'kasra', symbol: 'ـِ', char: '\u0650', nameHa: 'Kasra (wasali a ƙasa)', nameEn: 'Kasra (below)', sound: 'i'},
  {id: 'damma', symbol: 'ـُ', char: '\u064F', nameHa: 'Damma (rufa a sama)', nameEn: 'Damma (loop)', sound: 'u'},
  {id: 'sukun', symbol: 'ـْ', char: '\u0652', nameHa: 'Sukun (tsayawa)', nameEn: 'Sukun (still)', sound: '(stop)'},
  {id: 'shadda', symbol: 'ـّ', char: '\u0651\u064E', nameHa: 'Shadda (ninka harafi)', nameEn: 'Shadda (doubling)', sound: 'double'},
  {id: 'tanween_fath', symbol: 'ـً', char: '\u064B', nameHa: 'Tanween Fath (-an)', nameEn: 'Tanween Fath (-an)', sound: 'an'},
  {id: 'tanween_kasr', symbol: 'ـٍ', char: '\u064D', nameHa: 'Tanween Kasr (-in)', nameEn: 'Tanween Kasr (-in)', sound: 'in'},
  {id: 'tanween_damm', symbol: 'ـٌ', char: '\u064C', nameHa: 'Tanween Damm (-un)', nameEn: 'Tanween Damm (-un)', sound: 'un'},
];

export const PRACTICE_WORDS: PracticeWord[] = [
  {arabic: 'كَتَبَ', letters: ['ك', 'ت', 'ب'], translit: 'kataba', meaningHa: 'ya rubuta', meaningEn: 'he wrote'},
  {arabic: 'قَرَأَ', letters: ['ق', 'ر', 'أ'], translit: "qara'a", meaningHa: 'ya karanta', meaningEn: 'he read'},
  {arabic: 'عَلِمَ', letters: ['ع', 'ل', 'م'], translit: "'alima", meaningHa: 'ya sani', meaningEn: 'he knew'},
  {arabic: 'سَمِعَ', letters: ['س', 'م', 'ع'], translit: "sami'a", meaningHa: 'ya ji', meaningEn: 'he heard'},
  {arabic: 'فَتَحَ', letters: ['ف', 'ت', 'ح'], translit: 'fataḥa', meaningHa: 'ya buɗe', meaningEn: 'he opened'},
  {arabic: 'نَصَرَ', letters: ['ن', 'ص', 'ر'], translit: 'naṣara', meaningHa: 'ya taimaka', meaningEn: 'he helped'},
  {arabic: 'ذَهَبَ', letters: ['ذ', 'ه', 'ب'], translit: 'dhahaba', meaningHa: 'ya tafi', meaningEn: 'he went'},
  {arabic: 'شَكَرَ', letters: ['ش', 'ك', 'ر'], translit: 'shakara', meaningHa: 'ya gode', meaningEn: 'he thanked'},
];

export const LESSONS: Record<string, LessonItem> = {
  // JOINING (6 lessons)
  'join:1': {
    id: 'join:1', cat: 'join', num: 1,
    titleHa: 'Haruffan da ba sa haɗuwa da na bayansu',
    titleEn: 'Non-connecting letters (6 letters)',
    summaryHa: 'ا د ذ ر ز و — suna haɗuwa ta dama amma ba sa haɗuwa ta hagu.',
    summaryEn: 'ا د ذ ر ز و connect to the letter before them, never to the letter after.',
    explanationHa: 'A rubutun Larabci ana rubutawa daga dama zuwa hagu. Waɗannan haruffa shida (ا د ذ ر ز و) ba su da hannun hagu; idan sun zo a kalma, harafin da ke bayansu yana farawa sabo.',
    explanationEn: 'Arabic is written right-to-left. Six letters (ا د ذ ر ز و) connect on their right side only and leave a small break before the next letter.',
    examples: [
      {arabic: 'دَار', translit: 'dār', noteHa: 'د da ا ba sa haɗuwa da ر', noteEn: 'د and ا do not join forward'},
      {arabic: 'وَرَدَ', translit: 'warada', noteHa: 'Dukkan haruffan uku a ware suke', noteEn: 'All three are non-connectors'},
      {arabic: 'زَيْد', translit: 'zayd', noteHa: 'ز ba ya haɗuwa da ي', noteEn: 'ز stays separate from ي'},
    ],
  },
  'join:2': {
    id: 'join:2', cat: 'join', num: 2,
    titleHa: 'Haɗa haruffa biyu (Farko da Ƙarshe)',
    titleEn: 'Joining two letters (Initial & Final)',
    summaryHa: 'Yadda siffar harafi ke canzawa idan aka haɗa shi da wani.',
    summaryEn: 'How a letter trims its tail when starting a connection.',
    explanationHa: 'Yawancin haruffa suna riƙe saman su ko ɗigonsu, amma suna miƙa hannu zuwa hagu a farko (misali بـ، سـ، كـ) sannan su rufe da cikakkiyar siffa a ƙarshe.',
    explanationEn: 'Most letters keep their head and dots while extending a joining stroke to the left in initial position, then return to their full curve at the end.',
    examples: [
      {arabic: 'بَ + تَ ← بَتَ', translit: 'ba + ta → bata', noteHa: 'ب ya miƙa hannu zuwa ت', noteEn: 'ب extends left to join ت'},
      {arabic: 'مَ + نْ ← مَنْ', translit: 'ma + n → man', noteHa: 'م a farko, ن a ƙarshe', noteEn: 'Initial م, final ن'},
      {arabic: 'قَ + لَ ← قَلَ', translit: 'qa + la → qala', noteHa: 'ق ya haɗu da ل', noteEn: 'ق joins cleanly to ل'},
    ],
  },
  'join:3': {
    id: 'join:3', cat: 'join', num: 3,
    titleHa: 'Siffar Tsakiya (Haruffa uku)',
    titleEn: 'Medial shapes in 3-letter words',
    summaryHa: 'Siffar harafi idan ya shiga tsakanin haruffa biyu.',
    summaryEn: 'Recognizing letters with arms on both sides in medial position.',
    explanationHa: 'Wasu haruffa kamar هـ (ـهـ) da ع (ـعـ) da ك (ـكـ) suna canza siffa sosai a tsakiyar kalma. Ka riƙe ƙidayar ɗigo da siffar kai.',
    explanationEn: 'Letters such as ه (ـهـ), ع (ـعـ), and ك (ـكـ) change visibly in the middle of a word. Watch the dots and loops carefully.',
    examples: [
      {arabic: 'نَعَمْ', translit: "na'am", noteHa: 'ـعـ a tsakiya rufe yake', noteEn: 'Medial ـعـ forms a closed loop'},
      {arabic: 'فَهْم', translit: 'fahm', noteHa: 'ـهـ mai idanu biyu a tsakiya', noteEn: 'Medial ـهـ has two loops'},
      {arabic: 'مَكْتَب', translit: 'maktab', noteHa: 'ـكـ a tsakiya', noteEn: 'Medial ـكـ'},
    ],
  },
  'join:4': {
    id: 'join:4', cat: 'join', num: 4,
    titleHa: 'Lam-Alif (لا) da Ta Marbuta (ة)',
    titleEn: 'Lam-Alif (لا) and Ta Marbuta (ة)',
    summaryHa: 'Haɗuwa ta musamman tsakanin Lam da Alif da kuma ƙarshen kalma.',
    summaryEn: 'Special ligature لا and feminine ending ة.',
    explanationHa: 'Idan ل ta haɗu da ا sai su zama لا (ko ـلا). Haka kuma ة tana zuwa a ƙarshen kalma kamar ه mai ɗigo biyu a sama.',
    explanationEn: 'When ل is followed by ا they intertwine as لا. Ta Marbuta (ة) appears only at the end of a word.',
    examples: [
      {arabic: 'لا', translit: 'lā', noteHa: 'ل + ا sun haɗu', noteEn: 'ل + ا ligature'},
      {arabic: 'قَلا', translit: 'qalā', noteHa: 'ـلا bayan ق', noteEn: 'Connected ـلا'},
      {arabic: 'رَحْمَة', translit: 'raḥmah', noteHa: 'ة a ƙarshen kalma', noteEn: 'Final ة'},
    ],
  },
  'join:5': {
    id: 'join:5', cat: 'join', num: 5,
    titleHa: 'Gina Kalma (Aiki da Hannu)',
    titleEn: 'Interactive Word Builder',
    summaryHa: 'Zaɓi haruffa a jere domin haɗa kalmomin Larabci.',
    summaryEn: 'Tap Arabic letter chips in order to assemble connected words.',
    explanationHa: 'Danna haruffan da suka dace daga dama zuwa hagu domin gina kowace kalma. Za ka ga yadda suke haɗuwa nan take.',
    explanationEn: 'Tap the letter tiles in right-to-left order to construct each target word and see how they join.',
    interactive: 'word-builder',
    examples: [
      {arabic: 'كَتَبَ', translit: 'kataba', noteHa: 'ك + ت + ب', noteEn: 'k + t + b'},
      {arabic: 'سَمِعَ', translit: "sami'a", noteHa: 'س + م + ع', noteEn: 's + m + ayn'},
    ],
  },
  'join:6': {
    id: 'join:6', cat: 'join', num: 6,
    titleHa: 'Gwajin Karanta Kalmomi Haɗaɗɗu',
    titleEn: 'Reading Connected Words',
    summaryHa: 'Gane kowane harafi a cikin kalma haɗaɗɗiya.',
    summaryEn: 'Identify every component letter inside connected Arabic words.',
    explanationHa: 'Kafin mu shiga wasula masu zurfi, gwada ware haruffan da suka gina kalma mai tsayi da nazarin ɗigon su.',
    explanationEn: 'Practice breaking full connected words back into their individual base letters by spotting dots and strokes.',
    examples: [
      {arabic: 'شَكَرَ', translit: 'shakara', noteHa: 'ش + ك + ر', noteEn: 'ش + ك + ر'},
      {arabic: 'نَصَرَ', translit: 'naṣara', noteHa: 'ن + ص + ر', noteEn: 'ن + ص + ر'},
      {arabic: 'فَتَحَ', translit: 'fataḥa', noteHa: 'ف + ت + ح', noteEn: 'ف + ت + ح'},
    ],
  },

  // HARAKAT (6 lessons)
  'harakat:1': {
    id: 'harakat:1', cat: 'harakat', num: 1,
    titleHa: 'Fatha (ـَ) da Filin Gwaji',
    titleEn: 'Fatha (ـَ) & Syllable Playground',
    summaryHa: 'Ƙaramin layi a saman harafi yana ba da sautin "a".',
    summaryEn: 'A short diagonal stroke above a letter gives an "a" vowel.',
    explanationHa: 'Fatha tana buɗe baki kaɗan. Yi amfani da filin gwajin da ke ƙasa ka zaɓi kowane harafi da wasali ka ga yadda yake haɗuwa.',
    explanationEn: 'Fatha opens the mouth gently. Use the interactive playground below to combine any Arabic letter with marks.',
    interactive: 'harakat-playground',
    marks: ['fatha', 'kasra', 'damma', 'sukun'],
    examples: [
      {arabic: 'بَ تَ ثَ', translit: 'ba ta tha', noteHa: 'Wasalin Fatha a sama', noteEn: 'Short "a" sound'},
      {arabic: 'جَ حَ خَ', translit: 'ja ḥa kha', noteHa: 'Kula da خ mai nauyi', noteEn: 'Notice heavy خ'},
    ],
  },
  'harakat:2': {
    id: 'harakat:2', cat: 'harakat', num: 2,
    titleHa: 'Kasra (ـِ) da Damma (ـُ)',
    titleEn: 'Kasra (ـِ) and Damma (ـُ)',
    summaryHa: 'Kasra tana ƙasa ("i"), Damma tana sama mai lanƙwasa ("u").',
    summaryEn: 'Kasra sits below ("i") and Damma curls above ("u").',
    explanationHa: 'Idan aka sanya Kasra a ƙasan harafi sautin yana sauka zuwa "i". Idan aka sanya Damma a sama leɓuna suna zagayawa zuwa "u".',
    explanationEn: 'Lower the jaw slightly for Kasra ("i") and round both lips cleanly for Damma ("u").',
    marks: ['fatha', 'kasra', 'damma'],
    examples: [
      {arabic: 'بَ بِ بُ', translit: 'ba bi bu', noteHa: 'Bambancin wasula uku', noteEn: 'Three short vowels'},
      {arabic: 'سَ سِ سُ', translit: 'sa si su', noteHa: 'Sautin s mai laushi', noteEn: 'Light s vowels'},
      {arabic: 'كُتِبَ', translit: 'kutiba', noteHa: 'Damma + Kasra + Fatha', noteEn: 'Mixed vowels'},
    ],
  },
  'harakat:3': {
    id: 'harakat:3', cat: 'harakat', num: 3,
    titleHa: 'Sukun (ـْ) — Tsayawa kan harafi',
    titleEn: 'Sukun (ـْ) — Still consonant',
    summaryHa: 'Ƙaramar da’ira a sama tana nuna babu wasali; yana haɗuwa da na gabansa.',
    summaryEn: 'A small circle above means no vowel; read together with the previous letter.',
    explanationHa: 'Harafi mai Sukun ba a iya karanta shi shi kaɗai; dole ne a jawo shi daga harafin da ke gabansa mai wasali.',
    explanationEn: 'A letter carrying Sukun cannot be pronounced alone—bind it to the preceding vowelled letter in one syllable.',
    marks: ['sukun'],
    examples: [
      {arabic: 'أَبْ', translit: 'ab', noteHa: 'أَ + بْ', noteEn: 'Vowelled + Sukun'},
      {arabic: 'مِنْ', translit: 'min', noteHa: 'مِ + نْ', noteEn: 'mi + n'},
      {arabic: 'قُلْ', translit: 'qul', noteHa: 'قُ + لْ', noteEn: 'qu + l'},
    ],
  },
  'harakat:4': {
    id: 'harakat:4', cat: 'harakat', num: 4,
    titleHa: 'Tanween (ـً ـٍ ـٌ)',
    titleEn: 'Tanween (Double vowels)',
    summaryHa: 'Wasula biyu a ƙarshen kalma suna ƙara sautin "n" (an, in, un).',
    summaryEn: 'Doubled vowels at the end of a word add an "-n" sound (-an, -in, -un).',
    explanationHa: 'Tanween yana zuwa ne kawai a ƙarshen suna: Fathatayn (-an), Kasratayn (-in), Dammatayn (-un).',
    explanationEn: 'Tanween occurs at the end of nouns and sounds like a short vowel followed by a light "n".',
    marks: ['tanween_fath', 'tanween_kasr', 'tanween_damm'],
    examples: [
      {arabic: 'كِتَابًا', translit: 'kitāban', noteHa: 'Tanween Fath (-an)', noteEn: '-an ending'},
      {arabic: 'كِتَابٍ', translit: 'kitābin', noteHa: 'Tanween Kasr (-in)', noteEn: '-in ending'},
      {arabic: 'كِتَابٌ', translit: 'kitābun', noteHa: 'Tanween Damm (-un)', noteEn: '-un ending'},
    ],
  },
  'harakat:5': {
    id: 'harakat:5', cat: 'harakat', num: 5,
    titleHa: 'Shadda (ـّ) — Ninka harafi',
    titleEn: 'Shadda (ـّ) — Doubled letter',
    summaryHa: 'Alamar "w" ƙarama tana ninka harafi sau biyu (mai sukun + mai wasali).',
    summaryEn: 'Shadda doubles a consonant: first silent (Sukun), then vowelled.',
    explanationHa: 'Idan harafi yana da Shadda, ana tsayawa a kansa kaɗan sannan a sake furta shi da wasalin da ke tare da shi.',
    explanationEn: 'Hold the consonant briefly before releasing it with its accompanying vowel (Fatha, Kasra, or Damma).',
    marks: ['shadda'],
    examples: [
      {arabic: 'رَبَّ', translit: 'rabba', noteHa: 'رَبْ + بَ', noteEn: 'rab + ba'},
      {arabic: 'حَقُّ', translit: 'ḥaqqu', noteHa: 'حَقْ + قُ', noteEn: 'ḥaq + qu'},
      {arabic: 'أُمِّي', translit: 'ummī', noteHa: 'م + Shadda + Kasra (tsaya kaɗan)', noteEn: 'Hold the doubled م'},
    ],
  },
  'harakat:6': {
    id: 'harakat:6', cat: 'harakat', num: 6,
    titleHa: 'Haruffan Ja (Madd Tabi’i: ا و ي)',
    titleEn: 'Long Vowels (Natural Madd: ا و ي)',
    summaryHa: 'Jan sautin wasula har zuwa ma’auni biyu (harakat 2).',
    summaryEn: 'Lengthening a vowel smoothly for two counts.',
    explanationHa: 'Fatha + Alif (ا) = ā; Kasra + Ya (ي) = ī; Damma + Waw (و) = ū. Kowane ɗaya ana jan sa a daidai harakat biyu.',
    explanationEn: 'Alif after Fatha, Ya Sukun after Kasra, and Waw Sukun after Damma each extend the vowel cleanly for 2 counts.',
    examples: [
      {arabic: 'قَالَ', translit: 'qāla', noteHa: 'Jan Alif (2 counts)', noteEn: 'Long ā'},
      {arabic: 'قِيلَ', translit: 'qīla', noteHa: 'Jan Ya (2 counts)', noteEn: 'Long ī'},
      {arabic: 'يَقُولُ', translit: 'yaqūlu', noteHa: 'Jan Waw (2 counts)', noteEn: 'Long ū'},
    ],
  },

  // QAIDA-STYLE (10 lessons — explicitly marked as generated combinations, not published Noorani Qaida)
  'qaida:1': {
    id: 'qaida:1', cat: 'qaida', num: 1,
    titleHa: "Qa'ida 1: Haruffa masu Fatha",
    titleEn: 'Qaida 1: Single Letters with Fatha',
    summaryHa: 'Maimaita karanta haruffan Larabci da Fatha ba tare da ja ba.',
    summaryEn: 'Crisp single-count reading of letters carrying Fatha.',
    explanationHa: 'Lura: Waɗannan atisayen an haɗa su ne don koyarwa a wannan manhaja (ba littafin Noorani Qaida na bugu ba ne), kuma suna buƙatar duba na malami.',
    explanationEn: 'Note: These are generated combination drills for practice (not the published Noorani Qaida), pending teacher verification.',
    examples: [
      {arabic: 'أَ بَ تَ ثَ جَ حَ خَ', translit: 'a ba ta tha ja ḥa kha', noteHa: 'Kada a ja sauti', noteEn: 'Keep each short (1 count)'},
      {arabic: 'دَ ذَ رَ زَ سَ شَ صَ', translit: 'da dha ra za sa sha ṣa', noteHa: 'Raba ص mai nauyi da س', noteEn: 'Contrast heavy ṣa vs light sa'},
    ],
  },
  'qaida:2': {
    id: 'qaida:2', cat: 'qaida', num: 2,
    titleHa: "Qa'ida 2: Haruffa biyu masu Fatha",
    titleEn: 'Qaida 2: Two-Letter Fatha Drills',
    summaryHa: 'Gaggauta haɗa sauti biyu masu buɗewa.',
    summaryEn: 'Reading joined two-letter combinations smoothly.',
    explanationHa: 'Karanta kowace maƙala a madaidaicin gudu ba tare da katsewa a tsakiya ba.',
    explanationEn: 'Join both letters cleanly without pausing between them.',
    examples: [
      {arabic: 'بَتَ ثَجَ حَخَ دَذَ', translit: 'bata thaja ḥakha dadha', noteHa: 'Haɗin farko', noteEn: 'Paired syllables'},
      {arabic: 'سَشَ صَضَ طَظَ عَغَ', translit: "sasha ṣaḍa ṭaẓa 'agha", noteHa: 'Kula da haruffan maƙogwaro', noteEn: 'Mind throat & heavy pairs'},
    ],
  },
  'qaida:3': {
    id: 'qaida:3', cat: 'qaida', num: 3,
    titleHa: "Qa'ida 3: Kalmomi masu haruffa 3 (Fatha)",
    titleEn: 'Qaida 3: Three-Letter Fatha Words',
    summaryHa: 'Karanta kalmomi masu Fatha uku.',
    summaryEn: 'Three-letter open-vowel words.',
    explanationHa: 'Kula da siffar harafi a farko, tsakiya, da ƙarshe yayin karanta Fatha.',
    explanationEn: 'Read each three-letter word steadily at one beat per letter.',
    examples: [
      {arabic: 'كَتَبَ — فَتَحَ — ذَهَبَ', translit: 'kataba — fataḥa — dhahaba', noteHa: 'Kalmomi masu ma’ana', noteEn: 'Classic 3-letter words'},
      {arabic: 'قَرَأَ — شَكَرَ — نَصَرَ', translit: "qara'a — shakara — naṣara", noteHa: 'A kula da ق da ص masu nauyi', noteEn: 'Watch heavy ق and ص'},
    ],
  },
  'qaida:4': {
    id: 'qaida:4', cat: 'qaida', num: 4,
    titleHa: "Qa'ida 4: Haɗin Kasra da Damma",
    titleEn: 'Qaida 4: Mixing Kasra & Damma',
    summaryHa: 'Sauya wasula cikin kalma ɗaya.',
    summaryEn: 'Alternating a, i, and u inside single words.',
    explanationHa: 'Sauya leɓuna da harshe da sauri tsakanin Fatha, Kasra, da Damma.',
    explanationEn: 'Shift tongue and lip shape cleanly for each vowel.',
    examples: [
      {arabic: 'عَلِمَ — سَمِعَ — حَمِدَ', translit: "'alima — sami'a — ḥamida", noteHa: 'Fatha + Kasra + Fatha', noteEn: 'a - i - a pattern'},
      {arabic: 'كُتِبَ — قُرِئَ — نُصِرَ', translit: "kutiba — quri'a — nuṣira", noteHa: 'Damma + Kasra + Fatha', noteEn: 'u - i - a pattern'},
    ],
  },
  'qaida:5': {
    id: 'qaida:5', cat: 'qaida', num: 5,
    titleHa: "Qa'ida 5: Atisayen Sukun",
    titleEn: 'Qaida 5: Sukun Cluster Drills',
    summaryHa: 'Tsayawa a kan harafi mai Sukun ba tare da ƙara wasali ba.',
    summaryEn: 'Stopping cleanly on Sukun without adding an extra vowel.',
    explanationHa: 'Kada a furta "bə" ko "tə" a wurin Sukun; a rufe sautin harafin nan take.',
    explanationEn: 'Avoid inserting a phantom vowel after Sukun.',
    examples: [
      {arabic: 'مَنْ — عَنْ — كَمْ', translit: "man — 'an — kam", noteHa: 'Sukun a ƙarshe', noteEn: 'Final Sukun'},
      {arabic: 'يَكْتُبُ — يَفْتَحُ', translit: 'yaktubu — yaftaḥu', noteHa: 'Sukun a tsakiya', noteEn: 'Medial Sukun'},
    ],
  },
  'qaida:6': {
    id: 'qaida:6', cat: 'qaida', num: 6,
    titleHa: "Qa'ida 6: Madd (Jan Sauti)",
    titleEn: 'Qaida 6: Natural Madd Drills',
    summaryHa: 'Bambanta tsakanin gajeren wasali da mai ja.',
    summaryEn: 'Contrasting 1-count short vowels with 2-count Madd.',
    explanationHa: 'Gwada karanta kalma mai gajeren wasali sannan mai tsawo don ganin bambanci.',
    explanationEn: 'Keep short vowels crisp (1 count) and Madd vowels even (2 counts).',
    examples: [
      {arabic: 'قَلَ / قَالَ', translit: 'qala / qāla', noteHa: '1 vs 2 counts', noteEn: 'Short vs long a'},
      {arabic: 'سِرَ / سِيرَ', translit: 'sira / sīra', noteHa: '1 vs 2 counts', noteEn: 'Short vs long i'},
      {arabic: 'نُرَ / نُورَ', translit: 'nura / nūra', noteHa: '1 vs 2 counts', noteEn: 'Short vs long u'},
    ],
  },
  'qaida:7': {
    id: 'qaida:7', cat: 'qaida', num: 7,
    titleHa: "Qa'ida 7: Atisayen Tanween",
    titleEn: 'Qaida 7: Tanween Ending Drills',
    summaryHa: 'Karanta ƙarshen kalmomi masu -an, -in, -un.',
    summaryEn: 'Reading words ending with double Fatha, Kasra, and Damma.',
    explanationHa: 'Lura cewa Tanween Fath yawanci yana ɗaukar Alif a bayansa (sai bayan ة ko ء).',
    explanationEn: 'Tanween Fath usually carries a silent trailing Alif, except after ة or ء.',
    examples: [
      {arabic: 'عِلْمًا — عِلْمٍ — عِلْمٌ', translit: "'ilman — 'ilmin — 'ilmun", noteHa: 'Dukkan nau’ukan Tanween', noteEn: 'All 3 Tanween forms'},
      {arabic: 'رَحْمَةً — مَاءً', translit: "raḥmatan — mā'an", noteHa: 'Babu Alif bayan ة da ء', noteEn: 'No extra Alif after ة or ء'},
    ],
  },
  'qaida:8': {
    id: 'qaida:8', cat: 'qaida', num: 8,
    titleHa: "Qa'ida 8: Atisayen Shadda",
    titleEn: 'Qaida 8: Shadda Emphasis Drills',
    summaryHa: 'Ninka harafi a tsakiya da ƙarshen kalma.',
    summaryEn: 'Doubling consonants cleanly in words.',
    explanationHa: 'Dakata a kan harafin farko na Shadda ka saki na biyu da wasalinsa.',
    explanationEn: 'Pause briefly on the doubled consonant before releasing its vowel.',
    examples: [
      {arabic: 'عَلَّمَ — سَبَّحَ', translit: "'allama — sabbaḥa", noteHa: 'Shadda + Fatha', noteEn: 'Doubled middle letter'},
      {arabic: 'مُحَمَّدٌ — جَنَّةٌ', translit: 'Muḥammadun — jannatun', noteHa: 'Shadda + Tanween (kula da غنة a نّ)', noteEn: 'Hold نّ with nasal sound'},
    ],
  },
  'qaida:9': {
    id: 'qaida:9', cat: 'qaida', num: 9,
    titleHa: "Qa'ida 9: Haruffan Leen (وَْ / يَْ)",
    titleEn: 'Qaida 9: Soft Diphthongs (Leen)',
    summaryHa: 'Fatha tare da وْ ko يْ (aw / ay).',
    summaryEn: 'Fatha followed by Waw Sukun (aw) or Ya Sukun (ay).',
    explanationHa: 'Idan وْ ko يْ suka biyo bayan Fatha, sautin yana zama mai laushi kamar "aw" da "ay".',
    explanationEn: 'Pronounce "aw" and "ay" smoothly without stretching unless stopping.',
    examples: [
      {arabic: 'خَوْفٍ — يَوْمٌ', translit: 'khawfin — yawmun', noteHa: 'Fatha + وْ', noteEn: 'aw sound'},
      {arabic: 'بَيْتٍ — خَيْرٌ', translit: 'baytin — khayrun', noteHa: 'Fatha + يْ', noteEn: 'ay sound'},
    ],
  },
  'qaida:10': {
    id: 'qaida:10', cat: 'qaida', num: 10,
    titleHa: "Qa'ida 10: Haɗaɗɗen Karatu (Dukkan Ka’idoji)",
    titleEn: 'Qaida 10: Mixed Fluency Drills',
    summaryHa: 'Haɗa Sukun, Shadda, Madd, da Tanween wuri guda.',
    summaryEn: 'Combining Sukun, Shadda, Madd, and Tanween in longer words.',
    explanationHa: 'Wannan mataki yana shirya ka don karanta Al-Qur’ani kai tsaye tare da malaminka.',
    explanationEn: 'This final drill prepares you to transition smoothly into reading surahs with a teacher.',
    examples: [
      {arabic: 'مُسْتَقِيمٍ', translit: 'mustaqīmin', noteHa: 'Sukun + Madd + Tanween', noteEn: 'Sukun + Long ī + -in'},
      {arabic: 'مُتَّقِينَ', translit: 'muttaqīna', noteHa: 'Shadda + Madd', noteEn: 'Doubled ت + Long ī'},
    ],
  },

  // TAJWEED (10 lessons — Hafs 'an 'Asim, referencing external Surahs rather than embedding Quran verses)
  'tajweed:1': {
    id: 'tajweed:1', cat: 'tajweed', num: 1,
    titleHa: 'Tajwidi 1: Makharij (Guraren fitar haruffa)',
    titleEn: 'Tajweed 1: Articulation Points (Makharij)',
    summaryHa: 'Rukuni biyar na fitar haruffan Larabci (Hafs ’an ’Asim).',
    summaryEn: 'The five major articulation areas in Hafs ’an ’Asim.',
    explanationHa: '1. Al-Jawf (sararin baki: ا و ي na ja) · 2. Al-Halq (maƙogwaro: ء ه ع ح غ خ) · 3. Al-Lisan (harshe) · 4. Ash-Shafatan (leɓuna: ف ب م و) · 5. Al-Khayshum (hanci: Ghunnah).',
    explanationEn: '1. Jawf (empty space) · 2. Halq (throat: ء ه ع ح غ خ) · 3. Lisan (tongue) · 4. Shafatan (lips: ف ب م و) · 5. Khayshum (nasal passage for Ghunnah).',
    linkedSurah: 1,
    examples: [
      {arabic: 'ء ه — ع ح — غ خ', translit: 'Throat levels', noteHa: 'Ƙasa, tsakiya, sama na maƙogwaro', noteEn: 'Deep, middle, upper throat'},
    ],
  },
  'tajweed:2': {
    id: 'tajweed:2', cat: 'tajweed', num: 2,
    titleHa: 'Tajwidi 2: Ghunnah (نّ da مّ)',
    titleEn: 'Tajweed 2: Ghunnah on Noon & Meem Shadda',
    summaryHa: 'Rike sautin hanci har zuwa harakat 2 a kan نّ ko مّ.',
    summaryEn: 'Hold a clear 2-count nasal resonance whenever نّ or مّ appears.',
    explanationHa: 'Duk inda ka ga نّ ko مّ mai Shadda, dole ne a rike sautin a cikin hanci (Al-Khayshum) tsawon harakat biyu. Duba misalai a Suratul-Nas (114).',
    explanationEn: 'Whenever Noon or Meem has a Shadda (نّ / مّ), sustain the nasal tone for 2 beats. Open Surah An-Nas (114) in the reader to hear it.',
    linkedSurah: 114,
    examples: [
      {arabic: 'نّ — مّ', translit: '2-count nasal hold', noteHa: 'Saurari Suratul-Nas don misali', noteEn: 'Listen in Surah 114'},
    ],
  },
  'tajweed:3': {
    id: 'tajweed:3', cat: 'tajweed', num: 3,
    titleHa: 'Tajwidi 3: Izhar Halqi (Bayyana Nun Sukun)',
    titleEn: 'Tajweed 3: Izhar (Clear Noon Sakinah / Tanween)',
    summaryHa: 'Idan ء ه ع ح غ خ suka biyo bayan نْ ko Tanween.',
    summaryEn: 'Pronounce Noon clearly without extra nasal hold before the 6 throat letters.',
    explanationHa: 'Haruffan Izhar shida su ne haruffan maƙogwaro: ء ه ع ح غ خ. Idan ɗaya ya zo bayan نْ ko Tanween, ana furta Nun a sarari ba tare da ɓoyewa ba.',
    explanationEn: 'When نْ or Tanween is followed by ء ه ع ح غ خ, articulate the "n" clearly and crisply.',
    linkedSurah: 113,
    examples: [
      {arabic: 'ء ه ع ح غ خ', translit: '6 Izhar throat letters', noteHa: 'Duba Suratul-Falaq (113)', noteEn: 'Check Surah 113 in reader'},
    ],
  },
  'tajweed:4': {
    id: 'tajweed:4', cat: 'tajweed', num: 4,
    titleHa: 'Tajwidi 4: Idgham (Shigar da Nun cikin harafi)',
    titleEn: 'Tajweed 4: Idgham (Merging Noon Sakinah)',
    summaryHa: 'Haruffan "Yarmaloon" (ي ر م ل و ن) bayan نْ ko Tanween.',
    summaryEn: 'Merging نْ or Tanween into ي ر م ل و ن.',
    explanationHa: 'Idgham ya kasu biyu: Tare da Ghunnah (ي ن م و) inda ake narke Nun tare da sautin hanci, da kuma Ba tare da Ghunnah ba (ل ر).',
    explanationEn: 'With Ghunnah for ي ن م و (2-count nasal merge) and without Ghunnah for ل and ر (complete merge).',
    linkedSurah: 112,
    examples: [
      {arabic: 'ي ن م و (مع الغنة) · ل ر (بلا غنة)', translit: 'Yarmaloon', noteHa: 'Duba Suratul-Ikhlas (112)', noteEn: 'Check Surah 112 in reader'},
    ],
  },
  'tajweed:5': {
    id: 'tajweed:5', cat: 'tajweed', num: 5,
    titleHa: 'Tajwidi 5: Iqlab (ب) da Ikhfa (haruffa 15)',
    titleEn: 'Tajweed 5: Iqlab & Ikhfa',
    summaryHa: 'Juya Nun zuwa Mim kafin ب, ko ɓoye ta kafin sauran haruffa 15.',
    summaryEn: 'Convert Noon to Meem before ب, or conceal it before 15 Ikhfa letters.',
    explanationHa: 'Iqlab: idan ب ta zo bayan نْ ko Tanween sai a mayar da ita Mim mai Ghunnah. Ikhfa: ɓoye sautin Nun tsakanin Izhar da Idgham kafin ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك.',
    explanationEn: 'Iqlab turns نْ into a gentle Meem before ب. Ikhfa conceals the nasal tone for 2 beats before the remaining 15 letters.',
    linkedSurah: 105,
    examples: [
      {arabic: 'ب (إقلاب)', translit: 'Iqlab letter', noteHa: 'Mayar da Nun zuwa Mim mai Ghunnah', noteEn: 'Light lip touch'},
      {arabic: 'ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك', translit: '15 Ikhfa letters', noteHa: 'Duba Suratul-Fil (105)', noteEn: 'Practice with Surah 105'},
    ],
  },
  'tajweed:6': {
    id: 'tajweed:6', cat: 'tajweed', num: 6,
    titleHa: 'Tajwidi 6: Hukuncin Mim Sukun (مْ)',
    titleEn: 'Tajweed 6: Rules of Meem Sakinah (مْ)',
    summaryHa: 'Ikhfa Shafawi (ب), Idgham Shafawi (م), da Izhar Shafawi.',
    summaryEn: 'Three rules for مْ: before ب, before م, and before all other letters.',
    explanationHa: '1. Kafin ب: Ikhfa Shafawi (ɓoye Mim da Ghunnah) · 2. Kafin م: Idgham Shafawi (haɗa Mim biyu da Ghunnah) · 3. Kafin sauran haruffa: Izhar Shafawi (bayyana Mim, musamman kafin و da ف).',
    explanationEn: '1. Before ب: conceal with Ghunnah · 2. Before م: merge with Ghunnah · 3. Before all else: pronounce clearly (be extra careful before و and ف).',
    linkedSurah: 106,
    examples: [
      {arabic: 'مْ + ب · مْ + م · مْ + غيرهما', translit: '3 Meem rules', noteHa: 'Duba Suratu Quraysh (106)', noteEn: 'Check Surah 106'},
    ],
  },
  'tajweed:7': {
    id: 'tajweed:7', cat: 'tajweed', num: 7,
    titleHa: 'Tajwidi 7: Qalqalah (ق ط ب ج د)',
    titleEn: 'Tajweed 7: Qalqalah (Echoing bounce)',
    summaryHa: 'Haruffan "Qutb Jad" (ق ط ب ج د) idan suna da Sukun.',
    summaryEn: 'Crisp echoing release on ق ط ب ج د when carrying Sukun.',
    explanationHa: 'Idan ɗaya daga haruffan ق ط ب ج د yana da Sukun ko aka tsaya a kansa, ana sakin gurinsa da ɗan amo mai kyau ba tare da mayar da shi Fatha ba.',
    explanationEn: 'Qalqalah prevents these five stops from vanishing silently on Sukun—small bounce inside a word, stronger bounce when stopping at verse end.',
    linkedSurah: 112,
    examples: [
      {arabic: 'قُطْبُ جَدٍّ (ق ط ب ج د)', translit: 'Qutb Jad', noteHa: 'Karanta Suratul-Ikhlas (112) tare da Muallim', noteEn: 'Hear clear Qalqalah in Surah 112'},
    ],
  },
  'tajweed:8': {
    id: 'tajweed:8', cat: 'tajweed', num: 8,
    titleHa: 'Tajwidi 8: Tafkheem da Tarqeeq (Nauyi da Sauƙi)',
    titleEn: 'Tajweed 8: Heavy (Tafkheem) & Light (Tarqeeq)',
    summaryHa: 'Haruffa 7 masu nauyi koyaushe: خ ص ض غ ط ق ظ.',
    summaryEn: 'Seven letters always pronounced heavy: خ ص ض غ ط ق ظ.',
    explanationHa: 'Haruffan Isti’la (خ ص ض غ ط ق ظ) suna cika baki koyaushe. Haka kuma ر tana nauyi da Fatha/Damma, laushi da Kasra; kalmar Allah (الله) tana nauyi bayan Fatha/Damma.',
    explanationEn: 'Raise the back of the tongue for خ ص ض غ ط ق ظ. Ra (ر) and the Lam of Allah vary based on the preceding vowel.',
    linkedSurah: 110,
    examples: [
      {arabic: 'خُصَّ ضَغْطٍ قِظْ', translit: 'Khussa daghtin qidh', noteHa: 'Haruffa 7 masu nauyi', noteEn: 'Mnemonic for 7 heavy letters'},
    ],
  },
  'tajweed:9': {
    id: 'tajweed:9', cat: 'tajweed', num: 9,
    titleHa: 'Tajwidi 9: Lam Shamsiyyah da Qamariyyah',
    titleEn: 'Tajweed 9: Sun & Moon Lam (ال)',
    summaryHa: 'Yaushe ake karanta "L" a cikin ال da yaushe ake shigar da ita.',
    summaryEn: 'When the Lam of ال is pronounced vs assimilated.',
    explanationHa: 'Qamariyyah: Ana karanta ل kafin "ابغ حجك وخف عقيمه". Shamsiyyah: Ana tsallake ل a ninka harafin da ke biye da Shadda (kamar الشمس).',
    explanationEn: 'Moon letters pronounce the Lam clearly; Sun letters double the following letter and skip the Lam.',
    linkedSurah: 91,
    examples: [
      {arabic: 'الْقَمَر (قمري) · الشَّمْس (شمسي)', translit: 'al-qamar · ash-shams', noteHa: 'Duba Suratush-Shams (91)', noteEn: 'See Surah 91 in reader'},
    ],
  },
  'tajweed:10': {
    id: 'tajweed:10', cat: 'tajweed', num: 10,
    titleHa: 'Tajwidi 10: Nau’ukan Madd (Jan Sauti)',
    titleEn: 'Tajweed 10: Ahkam Al-Madd (Elongation)',
    summaryHa: 'Madd Tabi’i (2) da Madd Muttasil/Munfasil (4-5) da Madd Lazim (6).',
    summaryEn: 'Natural 2-count Madd, 4–5 count Hamza Madds, and 6-count Madd Lazim.',
    explanationHa: 'Madd na asali harakat 2 ne. Idan Hamza (ء) ya biyo baya a kalma ɗaya (Muttasil) ko biyu (Munfasil) a Hafs ana jan harakat 4–5. Idan Sukun ko Shadda na asali ya biyo baya (Lazim) harakat 6.',
    explanationEn: 'Natural Madd is 2 counts. Before Hamza in Hafs, extend 4–5 counts. Before permanent Sukun/Shadda (e.g. end of Surah 1), extend 6 counts.',
    linkedSurah: 1,
    examples: [
      {arabic: '2 (طبيعي) · 4-5 (همزة) · 6 (لازم)', translit: '2 / 4–5 / 6 counts', noteHa: 'Saurari Al-Fatihah (1) don Madd Lazim', noteEn: 'Hear 6-count Madd in Surah 1'},
    ],
  },
};

export function getLessonsByCategory(cat: LessonCategory): LessonItem[] {
  return Object.values(LESSONS)
    .filter((l) => l.cat === cat)
    .sort((a, b) => a.num - b.num);
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildUniqueOptions(correct: string, pool: string[], count = 4): {options: string[]; answer: number} {
  const distractors = shuffle(Array.from(new Set(pool.filter((x) => x !== correct)))).slice(0, count - 1);
  const options = shuffle([correct, ...distractors]);
  return {options, answer: options.indexOf(correct)};
}

export function generateLetterQuiz(count = 6): QuizQuestion[] {
  const picked = shuffle(LETTERS).slice(0, count);
  return picked.map((ltr, idx) => {
    if (idx % 2 === 0) {
      const {options, answer} = buildUniqueOptions(
        ltr.nameHa,
        LETTERS.map((l) => l.nameHa),
      );
      return {
        promptHa: 'Wane harafi ne wannan?',
        promptEn: 'Which letter is this?',
        arabicPrompt: ltr.glyph,
        options,
        answer,
      };
    } else {
      const {options, answer} = buildUniqueOptions(
        ltr.glyph,
        LETTERS.map((l) => l.glyph),
      );
      return {
        promptHa: `Zaɓi harafin "${ltr.nameHa}"`,
        promptEn: `Pick the letter "${ltr.nameEn}"`,
        options,
        arabicOptions: true,
        answer,
      };
    }
  });
}

export function generateJoinQuiz(lessonId?: string): QuizQuestion[] {
  const bank: QuizQuestion[] = [
    {
      promptHa: 'Waɗanne haruffa ne ba sa haɗuwa da na bayansu?',
      promptEn: 'Which group are the 6 non-connecting letters?',
      options: ['ا د ذ ر ز و', 'ب ت ث ج ح خ', 'س ش ص ض ط ظ', 'ك ل م ن ه ي'],
      arabicOptions: true,
      answer: 0,
    },
    {
      promptHa: 'Wace siffa ce ta tsakiya ga harafin ع؟',
      promptEn: 'Which is the medial form of ع?',
      options: ['ـعـ', 'عـ', 'ـع', 'ع'],
      arabicOptions: true,
      answer: 0,
    },
    {
      promptHa: 'Idan ل da ا suka haɗu suna zama:',
      promptEn: 'When ل joins with ا they become:',
      options: ['لا', 'لى', 'لـو', 'آل'],
      arabicOptions: true,
      answer: 0,
    },
    {
      promptHa: 'Waɗanne haruffa ne suka gina kalmar كَتَبَ؟',
      promptEn: 'Which letters form كَتَبَ?',
      options: ['ك + ت + ب', 'ق + ت + ب', 'ك + ث + ن', 'ل + ت + ب'],
      arabicOptions: true,
      answer: 0,
    },
    {
      promptHa: 'Wace siffa ce ta farkon kalma ga harafin ه؟',
      promptEn: 'Which is the initial form of ه?',
      options: ['هـ', 'ـهـ', 'ـه', 'ة'],
      arabicOptions: true,
      answer: 0,
    },
  ];
  return shuffle(bank).map((q) => {
    const correct = q.options[q.answer];
    const {options, answer} = buildUniqueOptions(correct, q.options);
    return {...q, options, answer};
  }).slice(0, lessonId ? 4 : 5);
}

export function generateHarakatQuiz(): QuizQuestion[] {
  const sampleLetters = shuffle(LETTERS.filter((l) => l.index > 0)).slice(0, 5);
  return sampleLetters.map((ltr, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const target = ltr.syllables.fatha;
      const pool = [ltr.syllables.fatha, ltr.syllables.kasra, ltr.syllables.damma, `${ltr.glyph}\u0652`];
      const {options, answer} = buildUniqueOptions(target, pool);
      return {
        promptHa: `Zaɓi "${ltr.nameHa}" mai Fatha (${ltr.syllables.romFatha})`,
        promptEn: `Pick "${ltr.nameEn}" with Fatha (${ltr.syllables.romFatha})`,
        options,
        arabicOptions: true,
        answer,
      };
    }
    if (mode === 1) {
      const target = ltr.syllables.kasra;
      const pool = [ltr.syllables.fatha, ltr.syllables.kasra, ltr.syllables.damma, `${ltr.glyph}\u0652`];
      const {options, answer} = buildUniqueOptions(target, pool);
      return {
        promptHa: `Zaɓi "${ltr.nameHa}" mai Kasra (${ltr.syllables.romKasra})`,
        promptEn: `Pick "${ltr.nameEn}" with Kasra (${ltr.syllables.romKasra})`,
        options,
        arabicOptions: true,
        answer,
      };
    }
    const target = ltr.syllables.damma;
    const pool = [ltr.syllables.fatha, ltr.syllables.kasra, ltr.syllables.damma, `${ltr.glyph}\u0652`];
    const {options, answer} = buildUniqueOptions(target, pool);
    return {
      promptHa: `Zaɓi "${ltr.nameHa}" mai Damma (${ltr.syllables.romDamma})`,
      promptEn: `Pick "${ltr.nameEn}" with Damma (${ltr.syllables.romDamma})`,
      options,
      arabicOptions: true,
      answer,
    };
  });
}

export function generateQaidaQuiz(): QuizQuestion[] {
  const bank: QuizQuestion[] = [
    {
      promptHa: 'Wane harafi ne ake karantawa a gajeren sauti (harakat 1)?',
      promptEn: 'Which word has only short 1-count vowels?',
      options: ['كَتَبَ', 'قَالَ', 'قِيلَ', 'يَقُولُ'],
      arabicOptions: true,
      answer: 0,
    },
    {
      promptHa: 'Menene ma’anar Shadda (ـّ)?',
      promptEn: 'What does Shadda (ـّ) mean?',
      options: ['Ninka harafi sau biyu', 'Tsawaita harafi 6', 'Share harafi', 'Sanya sautin -an'],
      answer: 0,
    },
    {
      promptHa: 'Wane sauti Tanween Kasr (ـٍ) ke ƙarawa a ƙarshen kalma?',
      promptEn: 'What sound does Tanween Kasr (ـٍ) add?',
      options: ['-in', '-an', '-un', '-aa'],
      answer: 0,
    },
    {
      promptHa: 'Wace kalma ke da Sukun a tsakiya?',
      promptEn: 'Which word has a medial Sukun?',
      options: ['يَكْتُبُ', 'سَمِعَ', 'شَكَرَ', 'نَصَرَ'],
      arabicOptions: true,
      answer: 0,
    },
  ];
  return shuffle(bank).map((q) => {
    const correct = q.options[q.answer];
    const {options, answer} = buildUniqueOptions(correct, q.options);
    return {...q, options, answer};
  });
}

export function generateTajweedQuiz(): QuizQuestion[] {
  const bank: QuizQuestion[] = [
    {
      promptHa: 'Waɗanne haruffa ne haruffan Qalqalah?',
      promptEn: 'Which are the 5 Qalqalah letters?',
      options: ['ق ط ب ج د', 'ء ه ع ح غ خ', 'ي ر م ل و ن', 'خ ص ض غ ط ق ظ'],
      arabicOptions: true,
      answer: 0,
    },
    {
      promptHa: 'Nawa ne ma’aunin Ghunnah a kan نّ da مّ?',
      promptEn: 'How long is Ghunnah held on نّ and مّ?',
      options: ['Harakat 2', 'Harakat 6', 'Babu tsayawa', 'Harakat 1'],
      answer: 0,
    },
    {
      promptHa: 'Waɗanne haruffa ne na Izhar Halqi?',
      promptEn: 'Which group are the Izhar throat letters?',
      options: ['ء ه ع ح غ خ', 'ق ط ب ج د', 'ت ث ج د ذ', 'ي ر م ل و ن'],
      arabicOptions: true,
      answer: 0,
    },
    {
      promptHa: 'Wane harafi ne kawai yake da hukuncin Iqlab?',
      promptEn: 'Which single letter triggers Iqlab?',
      options: ['ب', 'م', 'ن', 'و'],
      arabicOptions: true,
      answer: 0,
    },
    {
      promptHa: 'Waɗanne haruffa ne masu nauyi koyaushe (Isti’la)?',
      promptEn: 'Which 7 letters are always heavy (Tafkheem)?',
      options: ['خ ص ض غ ط ق ظ', 'ا ب ت ث ج ح', 'س ش ع ف ك ل', 'ي و ه ن م'],
      arabicOptions: true,
      answer: 0,
    },
  ];
  return shuffle(bank).map((q) => {
    const correct = q.options[q.answer];
    const {options, answer} = buildUniqueOptions(correct, q.options);
    return {...q, options, answer};
  });
}

export function generateQuizForLesson(lesson: LessonItem): QuizQuestion[] {
  if (lesson.cat === 'join') return generateJoinQuiz(lesson.id);
  if (lesson.cat === 'harakat') return generateHarakatQuiz();
  if (lesson.cat === 'qaida') return generateQaidaQuiz();
  return generateTajweedQuiz();
}
