const SAVE_KEY = 'hydra_rheostat_g0553_save_v1';

const DEFAULT_SAVE = {
  bestScore: 0,
  bestTime: null,
  unlockedLevel: 0,
  muted: false,
  reducedMotion: false,
  difficulty: 'normal',
  themeIndex: 0,
};

export function loadSave() {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return { ...DEFAULT_SAVE };
    const parsed = JSON.parse(raw);
    return {
      bestScore: Number.isFinite(parsed.bestScore) ? parsed.bestScore : 0,
      bestTime: Number.isFinite(parsed.bestTime) ? parsed.bestTime : null,
      unlockedLevel: Number.isFinite(parsed.unlockedLevel) ? parsed.unlockedLevel : 0,
      muted: Boolean(parsed.muted),
      reducedMotion: Boolean(parsed.reducedMotion),
      difficulty: typeof parsed.difficulty === 'string' ? parsed.difficulty : 'normal',
      themeIndex: Number.isFinite(parsed.themeIndex) ? parsed.themeIndex : 0,
    };
  } catch {
    return { ...DEFAULT_SAVE };
  }
}

export function writeSave(data) {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or private mode failures
  }
}
