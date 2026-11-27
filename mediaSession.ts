/**
 * Background playback & lock-screen controls helper using standard Web MediaSession API
 * plus a reusable HTMLAudioElement reference for Android/mobile browser continuity.
 */

export interface MediaMetadataOptions {
  title: string;
  artist: string;
  album?: string;
}

export interface MediaSessionHandlers {
  onPlay?: () => void;
  onPause?: () => void;
  onStop?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
}

export function isMediaSessionSupported(): boolean {
  return typeof navigator !== 'undefined' && 'mediaSession' in navigator;
}

export function updateMediaSessionMetadata(opts: MediaMetadataOptions): void {
  if (!isMediaSessionSupported()) return;
  try {
    const artwork: MediaImage[] = [
      {src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png'},
      {src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png'},
    ];
    navigator.mediaSession.metadata = new MediaMetadata({
      title: opts.title,
      artist: opts.artist,
      album: opts.album || "Hasken Qur'ani",
      artwork,
    });
  } catch {
    // Ignore browsers with partial MediaMetadata support
  }
}

export function setMediaSessionPlaybackState(state: 'none' | 'paused' | 'playing'): void {
  if (!isMediaSessionSupported()) return;
  try {
    navigator.mediaSession.playbackState = state;
  } catch {
    // Ignore
  }
}

export function bindMediaSessionHandlers(handlers: MediaSessionHandlers): () => void {
  if (!isMediaSessionSupported()) return () => {};
  const ms = navigator.mediaSession;
  const entries: [MediaSessionAction, (() => void) | null][] = [
    ['play', handlers.onPlay || null],
    ['pause', handlers.onPause || null],
    ['stop', handlers.onStop || null],
    ['previoustrack', handlers.onPrevious || null],
    ['nexttrack', handlers.onNext || null],
  ];

  for (const [action, fn] of entries) {
    try {
      ms.setActionHandler(action, fn);
    } catch {
      // Action not supported by this browser/WebView
    }
  }

  return () => {
    for (const [action] of entries) {
      try {
        ms.setActionHandler(action, null);
      } catch {
        // Ignore cleanup errors
      }
    }
    setMediaSessionPlaybackState('none');
  };
}

interface WakeLockSentinelLike {
  released?: boolean;
  release: () => Promise<void>;
}

let activeWakeLock: WakeLockSentinelLike | null = null;

export async function acquireScreenWakeLock(): Promise<boolean> {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as unknown as {
    wakeLock?: {request: (type: 'screen') => Promise<WakeLockSentinelLike>};
  };
  if (!nav.wakeLock?.request) return false;
  try {
    if (activeWakeLock && !activeWakeLock.released) return true;
    activeWakeLock = await nav.wakeLock.request('screen');
    return true;
  } catch {
    return false;
  }
}

export async function releaseScreenWakeLock(): Promise<void> {
  if (!activeWakeLock) return;
  try {
    await activeWakeLock.release();
  } catch {
    // Ignore release failures
  } finally {
    activeWakeLock = null;
  }
}
