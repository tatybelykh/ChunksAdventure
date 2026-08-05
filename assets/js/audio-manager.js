(function () {
  const SETTINGS_KEY = "englishQuestAudioSettings";
  const DEFAULT_SETTINGS = {
    choiceMade: false,
    soundEnabled: false,
    musicVolume: 0.15,
    effectsVolume: 0.45,
  };

  const audioBase = document.body?.dataset.audioBase || "assets/audio/";
  const files = {
    music: "fantasy-main-theme.mp3",
    correct: "correct-answer.mp3",
    wrong: "wrong-answer.mp3",
    relic: "relic-unlocked.mp3",
    chestMechanical: "chest-mechanical.mp3",
    chestMagic: "chest-magic.mp3",
    chestFallback: "chest-opening.mp3",
  };

  let settings = loadAudioSettings();
  let music = null;
  let fading = null;
  let chestSequencePlaying = false;
  let chestSequenceTimer = null;
  const activeChestSounds = new Set();
  const effects = new Map();
  const lastPlayed = new Map();

  function pathFor(file) {
    return audioBase + file;
  }

  function loadAudioSettings() {
    try {
      return {
        ...DEFAULT_SETTINGS,
        ...JSON.parse(window.localStorage.getItem(SETTINGS_KEY) || "{}"),
      };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  function saveAudioSettings(nextSettings = settings) {
    settings = { ...DEFAULT_SETTINGS, ...nextSettings };
    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      return settings;
    }
    window.dispatchEvent(new CustomEvent("englishQuestAudioChange", { detail: settings }));
    return settings;
  }

  function getSettings() {
    return { ...settings };
  }

  function createMusic() {
    if (music) return music;
    music = new Audio(pathFor(files.music));
    music.loop = true;
    music.preload = "auto";
    music.volume = 0;
    music.addEventListener("error", () => console.warn("Audio file failed to load:", pathFor(files.music)));
    return music;
  }

  function getEffect(name) {
    if (effects.has(name)) return effects.get(name);
    const file = files[name];
    if (!file) return null;
    const audio = new Audio(pathFor(file));
    audio.preload = "auto";
    audio.addEventListener("error", () => console.warn("Audio file failed to load:", pathFor(file)));
    effects.set(name, audio);
    return audio;
  }

  function fadeTo(targetVolume, duration = 1200, afterFade) {
    const bgm = createMusic();
    window.clearInterval(fading);
    const start = bgm.volume;
    const startTime = performance.now();

    fading = window.setInterval(() => {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(1, elapsed / duration);
      bgm.volume = start + (targetVolume - start) * progress;
      if (progress >= 1) {
        window.clearInterval(fading);
        fading = null;
        bgm.volume = targetVolume;
        if (afterFade) afterFade();
      }
    }, 50);
  }

  function fadeInMusic() {
    if (!settings.soundEnabled) return;
    const bgm = createMusic();
    bgm.volume = Math.min(bgm.volume, settings.musicVolume);
    bgm
      .play()
      .then(() => fadeTo(settings.musicVolume, 1300))
      .catch(() => {
        document.addEventListener("pointerdown", startBackgroundMusic, { once: true });
        document.addEventListener("keydown", startBackgroundMusic, { once: true });
      });
  }

  function fadeOutMusic() {
    if (!music) return;
    fadeTo(0, 700, () => {
      music.pause();
    });
  }

  function startBackgroundMusic() {
    if (!settings.soundEnabled) return;
    fadeInMusic();
  }

  function stopBackgroundMusic() {
    fadeOutMusic();
  }

  function toggleSound(forceEnabled) {
    const enabled = typeof forceEnabled === "boolean" ? forceEnabled : !settings.soundEnabled;
    saveAudioSettings({ ...settings, choiceMade: true, soundEnabled: enabled });
    if (enabled) startBackgroundMusic();
    else stopBackgroundMusic();
    return getSettings();
  }

  function setMusicVolume(value) {
    const volume = clampVolume(value);
    saveAudioSettings({ ...settings, musicVolume: volume });
    if (music) music.volume = settings.soundEnabled ? volume : 0;
    return volume;
  }

  function setEffectsVolume(value) {
    const volume = clampVolume(value);
    saveAudioSettings({ ...settings, effectsVolume: volume });
    return volume;
  }

  function clampVolume(value) {
    const number = Number(value);
    if (Number.isNaN(number)) return 0;
    return Math.max(0, Math.min(1, number));
  }

  function playEffect(name, { throttle = 120, group = null } = {}) {
    if (!settings.soundEnabled) return Promise.resolve(false);
    const now = performance.now();
    if (now - (lastPlayed.get(name) || 0) < throttle) return Promise.resolve(false);
    lastPlayed.set(name, now);

    const source = getEffect(name);
    if (!source) return Promise.resolve(false);
    const sound = source.cloneNode(true);
    sound.volume = settings.effectsVolume;
    if (group === "chest") {
      activeChestSounds.add(sound);
      sound.addEventListener("ended", () => activeChestSounds.delete(sound), { once: true });
    }
    sound.addEventListener("error", () => console.warn("Audio file failed to load:", source.src));
    return sound.play().then(
      () => true,
      () => false,
    );
  }

  function playCorrectSound() {
    return playEffect("correct");
  }

  function playWrongSound() {
    return playEffect("wrong");
  }

  function playRelicSound() {
    return playEffect("relic", { throttle: 500 });
  }

  function duckBackgroundMusic(ratio = 0.3, duration = 450) {
    if (!settings.soundEnabled || !music) return;
    fadeTo(settings.musicVolume * ratio, duration);
  }

  function restoreBackgroundMusic(duration = 900) {
    if (!settings.soundEnabled || !music) return;
    fadeTo(settings.musicVolume, duration);
  }

  async function playChestSequence() {
    if (!settings.soundEnabled || chestSequencePlaying) return false;
    chestSequencePlaying = true;

    const mechanicalPlayed = await playEffect("chestMechanical", { throttle: 0, group: "chest" });
    if (!mechanicalPlayed) {
      await playEffect("chestFallback", { throttle: 0, group: "chest" });
      window.setTimeout(() => {
        chestSequencePlaying = false;
      }, 3100);
      return true;
    }

    chestSequenceTimer = window.setTimeout(async () => {
      chestSequenceTimer = null;
      const magicPlayed = await playEffect("chestMagic", { throttle: 0, group: "chest" });
      if (!magicPlayed) {
        await playEffect("chestFallback", { throttle: 0, group: "chest" });
      }
    }, 900);

    window.setTimeout(() => {
      chestSequencePlaying = false;
    }, 3100);

    return true;
  }

  function isChestSequencePlaying() {
    return chestSequencePlaying;
  }

  function stopChestSequence() {
    window.clearTimeout(chestSequenceTimer);
    chestSequenceTimer = null;
    activeChestSounds.forEach((sound) => {
      sound.pause();
      sound.currentTime = 0;
    });
    activeChestSounds.clear();
    chestSequencePlaying = false;
  }

  window.EnglishQuestAudio = {
    loadAudioSettings,
    saveAudioSettings,
    getSettings,
    startBackgroundMusic,
    stopBackgroundMusic,
    toggleSound,
    setMusicVolume,
    setEffectsVolume,
    playCorrectSound,
    playWrongSound,
    playRelicSound,
    playChestSequence,
    stopChestSequence,
    duckBackgroundMusic,
    restoreBackgroundMusic,
    fadeInMusic,
    fadeOutMusic,
    isChestSequencePlaying,
  };

  if (settings.soundEnabled && settings.choiceMade) {
    document.addEventListener("pointerdown", startBackgroundMusic, { once: true });
    document.addEventListener("keydown", startBackgroundMusic, { once: true });
  }
})();
