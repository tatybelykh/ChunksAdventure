const chunkBuilderData = [
  {
    id: 1,
    words: ["looking", "I’m", "to", "the weekend", "forward"],
    answer: "I’m looking forward to the weekend.",
    translation: "Я с нетерпением жду выходных.",
  },
  {
    id: 2,
    words: ["make up", "I", "my mind", "can’t"],
    answer: "I can’t make up my mind.",
    translation: "Я не могу определиться.",
  },
  {
    id: 3,
    words: ["not", "my kind", "It’s", "of thing"],
    answer: "It’s not my kind of thing.",
    translation: "Это не моё.",
  },
  {
    id: 4,
    words: ["used to", "every weekend", "I", "play football"],
    answer: "I used to play football every weekend.",
    translation: "Раньше я играл в футбол каждые выходные.",
  },
  {
    id: 5,
    words: ["depends", "the weather", "It", "on"],
    answer: "It depends on the weather.",
    translation: "Это зависит от погоды.",
  },
  {
    id: 6,
    words: ["interested", "modern art", "I’m not", "in"],
    answer: "I’m not interested in modern art.",
    translation: "Я не интересуюсь современным искусством.",
  },
  {
    id: 7,
    words: ["rather", "tonight", "stay at home", "I’d"],
    answer: "I’d rather stay at home tonight.",
    translation: "Я бы предпочёл сегодня остаться дома.",
  },
  {
    id: 8,
    words: ["good at", "new people", "She’s", "talking to"],
    answer: "She’s good at talking to new people.",
    translation: "Она хорошо умеет общаться с новыми людьми.",
  },
  {
    id: 9,
    words: ["time", "We", "at the beach", "had a great"],
    answer: "We had a great time at the beach.",
    translation: "Мы отлично провели время на пляже.",
  },
  {
    id: 10,
    words: ["get used to", "working online", "It took me a while", "to"],
    answer: "It took me a while to get used to working online.",
    translation: "Мне потребовалось время, чтобы привыкнуть к работе онлайн.",
  },
  {
    id: 11,
    words: ["plans", "What are", "for the weekend", "your"],
    answer: "What are your plans for the weekend?",
    translation: "Какие у тебя планы на выходные?",
  },
  {
    id: 12,
    words: ["ever", "Have you", "abroad", "studied"],
    answer: "Have you ever studied abroad?",
    translation: "Ты когда-нибудь учился за границей?",
  },
];

const impostorData = [
  {
    id: 1,
    instruction: "Find the incorrect collocation.",
    options: ["make a decision", "reach a decision", "change a decision", "do a decision"],
    correctAnswer: 3,
    explanation: "We say “make a decision”, not “do a decision”.",
  },
  {
    id: 2,
    instruction: "Find the incorrect phrase.",
    options: ["interested in music", "good at cooking", "afraid of spiders", "interested on art"],
    correctAnswer: 3,
    explanation: "We say “interested in”, not “interested on”.",
  },
  {
    id: 3,
    instruction: "Find the incorrect sentence.",
    options: [
      "I’m looking forward to seeing you.",
      "I’m looking forward to the weekend.",
      "I’m looking forward to my holiday.",
      "I’m looking forward to see you.",
    ],
    correctAnswer: 3,
    explanation: "After “look forward to”, use a noun or an -ing form: “seeing you”.",
  },
  {
    id: 4,
    instruction: "Find the incorrect collocation.",
    options: ["do your homework", "do the housework", "do an exercise", "make your homework"],
    correctAnswer: 3,
    explanation: "We say “do your homework”, not “make your homework”.",
  },
  {
    id: 5,
    instruction: "Find the incorrect phrase.",
    options: ["have a good time", "have a break", "have a shower", "make a good time"],
    correctAnswer: 3,
    explanation: "We say “have a good time”.",
  },
  {
    id: 6,
    instruction: "Find the incorrect sentence.",
    options: [
      "It depends on the weather.",
      "It depends on the price.",
      "It depends on how I feel.",
      "It depends from the weather.",
    ],
    correctAnswer: 3,
    explanation: "Use “depend on”, not “depend from”.",
  },
  {
    id: 7,
    instruction: "Find the incorrect phrase.",
    options: ["take a photo", "take a break", "take responsibility", "make a photo"],
    correctAnswer: 3,
    explanation: "In standard English, we normally say “take a photo”.",
  },
  {
    id: 8,
    instruction: "Find the incorrect sentence.",
    options: [
      "I used to play tennis.",
      "I used to live near the sea.",
      "I used to be very shy.",
      "I used to playing tennis.",
    ],
    correctAnswer: 3,
    explanation: "After “used to”, use the base form: “used to play”.",
  },
  {
    id: 9,
    instruction: "Find the incorrect phrase.",
    options: ["spend time with friends", "waste time", "save time", "pass time with friends"],
    correctAnswer: 3,
    explanation: "For this meaning, “spend time with friends” is the natural phrase.",
  },
  {
    id: 10,
    instruction: "Find the incorrect sentence.",
    options: [
      "She’s good at drawing.",
      "He’s bad at remembering names.",
      "I’m interested in learning Spanish.",
      "She’s good in playing chess.",
    ],
    correctAnswer: 3,
    explanation: "Use “good at”, not “good in”, when talking about skills.",
  },
  {
    id: 11,
    instruction: "Find the incorrect phrase.",
    options: ["miss the bus", "catch the bus", "wait for the bus", "lose the bus"],
    correctAnswer: 3,
    explanation: "We say “miss the bus”, not “lose the bus”.",
  },
  {
    id: 12,
    instruction: "Find the incorrect sentence.",
    options: ["I agree with you.", "I don’t agree with that.", "I completely agree.", "I am agree with you."],
    correctAnswer: 3,
    explanation: "“Agree” is a verb, so we say “I agree”, not “I am agree”.",
  },
];

const matchItRounds = [
  {
    round: 1,
    pairs: [
      { id: "r1-p1", english: "I can’t make up my mind.", russian: "Я не могу определиться." },
      { id: "r1-p2", english: "It’s not my kind of thing.", russian: "Это не по мне / не в моём вкусе." },
      { id: "r1-p3", english: "It depends on the weather.", russian: "Это зависит от погоды." },
      { id: "r1-p4", english: "I’m looking forward to it.", russian: "Я с нетерпением этого жду." },
      { id: "r1-p5", english: "That sounds like a good idea.", russian: "Звучит как хорошая идея." },
      { id: "r1-p6", english: "I’d rather stay at home.", russian: "Я бы предпочёл / предпочла остаться дома." },
    ],
  },
  {
    round: 2,
    pairs: [
      { id: "r2-p1", english: "Let me think about it.", russian: "Дай подумать." },
      { id: "r2-p2", english: "I’m not sure about that.", russian: "Я в этом не уверен / не уверена." },
      { id: "r2-p3", english: "It’s worth a try.", russian: "Стоит попробовать." },
      { id: "r2-p4", english: "I didn’t mean to upset you.", russian: "Я не хотел / не хотела тебя расстраивать." },
      { id: "r2-p5", english: "What do you mean?", russian: "Что ты имеешь в виду?" },
      { id: "r2-p6", english: "It doesn’t matter.", russian: "Это не имеет значения." },
    ],
  },
  {
    round: 3,
    pairs: [
      { id: "r3-p1", english: "That makes sense.", russian: "Это логично." },
      { id: "r3-p2", english: "I haven’t decided yet.", russian: "Я ещё не решил / не решила." },
      { id: "r3-p3", english: "I’m used to working from home.", russian: "Я привык / привыкла работать из дома." },
      { id: "r3-p4", english: "It’s up to you.", russian: "Решать тебе." },
      { id: "r3-p5", english: "I don’t feel like going out.", russian: "Мне не хочется никуда идти." },
      { id: "r3-p6", english: "As far as I know, it’s free.", russian: "Насколько я знаю, это бесплатно." },
    ],
  },
];

const KNOWLEDGE_SCROLL_KEY = "englishQuestKnowledgeScroll";
const KNOWLEDGE_SCROLL_MAX_USES = 2;

const missionScrollText = [
  "BRAVE ADVENTURER",
  "Brave adventurer, you have entered a forgotten realm where words hold ancient power.",
  "Three trials stand between you and the sealed chest. You must rebuild the lost fragments, expose the false clue, and restore the true meanings.",
  "The Scroll of Knowledge may guide you on your journey. Within it lies a list of the English chunks hidden across all three trials. Yet its magic is limited: you may open the scroll only twice. When it is opened for the second time, the parchment will burn, and its secrets will be lost forever.",
  "Complete the trials, claim the three relics, and the English Vault shall open.",
];

const allKnowledgeChunks = [
  ...chunkBuilderData.map((task) => task.answer),
  ...impostorData.flatMap((task) => task.options.filter((option, index) => index !== task.correctAnswer)),
  ...matchItRounds.flatMap((round) => round.pairs.map((pair) => pair.english)),
];

const alphabeticalKnowledgeChunks = uniqueChunksForDisplay(allKnowledgeChunks).sort((first, second) =>
  stripOpeningQuotes(first).localeCompare(stripOpeningQuotes(second), "en", {
    sensitivity: "base",
    ignorePunctuation: true,
  }),
);

const gameMeta = {
  chunk: {
    kicker: "Build the chunk",
    title: "Chunk Builder",
    subtitle: "Arrange the fragments and forge a natural English sentence.",
    themeClass: "game-page--chunk-builder",
    rewardId: "chunkBuilder",
  },
  impostor: {
    kicker: "Expose the false clue",
    title: "Find the Impostor",
    subtitle: "Find the phrase that sounds wrong, unnatural or suspicious.",
    themeClass: "game-page--impostor",
    rewardId: "findTheImpostor",
  },
  match: {
    kicker: "Unlock the true meaning",
    title: "Match It!",
    subtitle: "Connect each English chunk with its correct meaning.",
    themeClass: "game-page--match-it",
    rewardId: "matchIt",
  },
};

const rewardMeta = {
  chunkBuilder: {
    gameKey: "chunk",
    title: "Wordsmith",
    relic: "Wordsmith Crystal",
    gameName: "Chunk Builder",
    description: "You restored the lost sentences and mastered the order of English words.",
    type: "crystal",
    image: "assets/reward-wordsmith-crystal.png",
  },
  findTheImpostor: {
    gameKey: "impostor",
    title: "Error Hunter",
    relic: "Hunter's Crest",
    gameName: "Find the Impostor",
    description: "You uncovered false phrases and exposed unnatural English.",
    type: "crest",
    image: "assets/reward-hunters-crest.png",
  },
  matchIt: {
    gameKey: "match",
    title: "Keeper of Meaning",
    relic: "Key of Meaning",
    gameName: "Match It!",
    description: "You connected English chunks with their true meanings.",
    type: "key",
    image: "assets/reward-key-of-meaning.png",
  },
};

const tierRank = {
  none: 0,
  bronze: 1,
  silver: 2,
  gold: 3,
};

const rewardMessages = {
  gold: "A flawless victory. Your command of English grows stronger.",
  silver: "An impressive result. The relic has recognised your skill.",
  bronze: "The quest is complete. Return to strengthen your reward.",
};

const state = {
  score: 0,
  bestScore: loadBestScore(),
  correctAnswers: 0,
  rewardResult: null,
  currentGame: null,
  tasks: [],
  taskIndex: 0,
  selectedWords: [],
  answerChecked: false,
  activeMatch: null,
  matched: new Set(),
  currentRound: 0,
  totalMatched: 0,
  firstAttemptMisses: new Set(),
  matchFeedbackLocked: false,
};

const homeView = document.querySelector("#home-view");
const gameView = document.querySelector("#game-view");
const gameStage = document.querySelector("#game-stage");
const gameTitle = document.querySelector("#game-title");
const gameKicker = document.querySelector("#game-kicker");
const gameSubtitle = document.querySelector("#game-subtitle");
const score = document.querySelector("#score");
const toast = document.querySelector("#toast");
const sectionLinks = [...document.querySelectorAll("[data-section-link]")];
const homepageSections = [...document.querySelectorAll(".homepage-section")];
const rewardGrid = document.querySelector("#reward-grid");
const relicProgress = document.querySelector("#relic-progress");
const vaultPanel = document.querySelector("#vault-panel");
const vaultStatus = document.querySelector("#vault-status");
const vaultCopy = document.querySelector("#vault-copy");
const vaultSlots = document.querySelector("#vault-slots");
const championPanel = document.querySelector("#champion-panel");
const treasureWrap = document.querySelector(".treasure-wrap");
const treasureChest = document.querySelector("#treasure-chest");
const replayVaultButton = document.querySelector("#replay-vault");
const copyCodeButton = document.querySelector("#copy-code");
const resetRewardsButton = document.querySelector("#reset-rewards");
const resetModal = document.querySelector("#reset-modal");
const cancelResetButton = document.querySelector("#cancel-reset");
const confirmResetButton = document.querySelector("#confirm-reset");
const vaultUnlockModal = document.querySelector("#vault-unlock-modal");
const vaultUnlockPanel = document.querySelector("#vault-unlock-modal .vault-unlock-panel");
const vaultUnlockTitle = document.querySelector("#vault-unlock-title");
const vaultUnlockMessage = document.querySelector("#vault-unlock-message");
const vaultUnlockRelics = document.querySelector("#vault-unlock-relics");
const vaultUnlockChest = document.querySelector("#vault-unlock-chest");
const vaultUnlockResult = document.querySelector("#vault-unlock-result");
const vaultSoundStatus = document.querySelector("#vault-sound-status");
const openVaultSequenceButton = document.querySelector("#open-vault-sequence");
const claimVaultVictoryButton = document.querySelector("#claim-vault-victory");
const openMissionScrollButton = document.querySelector("#open-mission-scroll");
const openKnowledgeScrollButton = document.querySelector("#open-knowledge-scroll");
const knowledgeScrollCard = document.querySelector("#knowledge-scroll-card");
const knowledgeScrollVisual = document.querySelector("#knowledge-scroll-visual");
const knowledgeScrollTitle = document.querySelector("#knowledge-scroll-title");
const knowledgeScrollCopy = document.querySelector("#knowledge-scroll-copy");
const knowledgeScrollUses = document.querySelector("#knowledge-scroll-uses");
const scrollModal = document.querySelector("#scroll-modal");
const scrollModalPanel = document.querySelector("#scroll-modal .scroll-modal-panel");
const scrollModalClose = document.querySelector("#scroll-modal-close");
const scrollModalStatus = document.querySelector("#scroll-modal-status");
const scrollModalTitle = document.querySelector("#scroll-modal-title");
const scrollModalBody = document.querySelector("#scroll-modal-body");
const scrollModalActions = document.querySelector("#scroll-modal-actions");
const knowledgeFinalWarning = document.querySelector("#knowledge-final-warning");
const cancelKnowledgeWarning = document.querySelector("#cancel-knowledge-warning");
const confirmKnowledgeWarning = document.querySelector("#confirm-knowledge-warning");
const soundToggle = document.querySelector("#sound-toggle");
const soundSettingsToggle = document.querySelector("#sound-settings-toggle");
const soundPanel = document.querySelector("#sound-panel");
const musicVolume = document.querySelector("#music-volume");
const effectsVolume = document.querySelector("#effects-volume");
const musicVolumeValue = document.querySelector("#music-volume-value");
const effectsVolumeValue = document.querySelector("#effects-volume-value");
const soundChoice = document.querySelector("#sound-choice");
const enterWithSound = document.querySelector("#enter-with-sound");
const continueSilently = document.querySelector("#continue-silently");
let resetFocusReturn = null;
let scrollFocusReturn = null;
let activeScrollMode = null;
let knowledgeFinalConsultationOpen = false;
let knowledgeBurnTimer = null;
let vaultUnlockFocusReturn = null;
let vaultUnlockRunning = false;
let vaultUnlockSavePlayed = false;
let vaultUnlockTimers = [];

setUpSectionTracking();
setUpAudioControls();
renderKnowledgeScrollState();
renderRewards();
window.addEventListener("focus", renderRewards);
window.addEventListener("pageshow", renderRewards);
window.addEventListener("storage", (event) => {
  if (event.key === "englishQuestRewards") renderRewards();
});

document.addEventListener("click", (event) => {
  const gameButton = event.target.closest("[data-game]");
  const viewButton = event.target.closest("[data-view]");
  const sectionLink = event.target.closest("[data-section-link]");
  const playAgainButton = event.target.closest("[data-play-again]");

  if (gameButton) openGame(gameButton.dataset.game);
  if (playAgainButton) openGame(playAgainButton.dataset.playAgain);
  if (sectionLink) {
    event.preventDefault();
    showHome(sectionLink.dataset.sectionLink);
  }
  if (viewButton) showHome(viewButton.dataset.scrollTarget);
});

replayVaultButton?.addEventListener("click", replayVaultOpening);
openVaultSequenceButton?.addEventListener("click", () => startVaultUnlockSequence({ userInitiated: true }));
claimVaultVictoryButton?.addEventListener("click", closeVaultUnlockModal);
copyCodeButton?.addEventListener("click", copySecretCode);
resetRewardsButton?.addEventListener("click", openResetModal);
cancelResetButton?.addEventListener("click", closeResetModal);
confirmResetButton?.addEventListener("click", () => {
  resetRewards();
  closeResetModal();
  renderRewards();
  showToast("Rewards reset.");
});
resetModal?.addEventListener("click", (event) => {
  if (event.target === resetModal) closeResetModal();
});
openMissionScrollButton?.addEventListener("click", openMissionScroll);
openKnowledgeScrollButton?.addEventListener("click", handleKnowledgeScrollRequest);
scrollModalClose?.addEventListener("click", closeScrollModal);
scrollModal?.addEventListener("click", (event) => {
  if (event.target === scrollModal) closeScrollModal();
});
cancelKnowledgeWarning?.addEventListener("click", closeKnowledgeWarning);
confirmKnowledgeWarning?.addEventListener("click", () => {
  closeKnowledgeWarning({ returnFocus: false });
  openKnowledgeScroll({ finalUse: true });
});
knowledgeFinalWarning?.addEventListener("click", (event) => {
  if (event.target === knowledgeFinalWarning) closeKnowledgeWarning();
});
document.addEventListener("keydown", handleModalKeydown);

function setUpAudioControls() {
  const audio = window.EnglishQuestAudio;
  if (!audio) return;

  updateAudioControls(audio.getSettings());
  const initialSettings = audio.getSettings();
  if (!initialSettings.choiceMade) {
    soundChoice.classList.remove("hidden");
  } else if (initialSettings.soundEnabled) {
    audio.startBackgroundMusic();
  }

  soundToggle?.addEventListener("click", () => {
    updateAudioControls(audio.toggleSound());
  });

  soundSettingsToggle?.addEventListener("click", () => {
    soundPanel.classList.toggle("hidden");
  });

  musicVolume?.addEventListener("input", () => {
    const value = audio.setMusicVolume(Number(musicVolume.value) / 100);
    updateAudioControls({ ...audio.getSettings(), musicVolume: value });
  });

  effectsVolume?.addEventListener("input", () => {
    const value = audio.setEffectsVolume(Number(effectsVolume.value) / 100);
    updateAudioControls({ ...audio.getSettings(), effectsVolume: value });
  });

  enterWithSound?.addEventListener("click", () => {
    audio.saveAudioSettings({ ...audio.getSettings(), choiceMade: true, soundEnabled: true });
    soundChoice.classList.add("hidden");
    audio.startBackgroundMusic();
    updateAudioControls(audio.getSettings());
  });

  continueSilently?.addEventListener("click", () => {
    audio.saveAudioSettings({ ...audio.getSettings(), choiceMade: true, soundEnabled: false });
    soundChoice.classList.add("hidden");
    updateAudioControls(audio.getSettings());
  });

  window.addEventListener("englishQuestAudioChange", (event) => updateAudioControls(event.detail));

  document.addEventListener("click", (event) => {
    if (!soundPanel || soundPanel.classList.contains("hidden")) return;
    if (event.target.closest("#sound-menu")) return;
    soundPanel.classList.add("hidden");
  });
}

function updateAudioControls(settings) {
  if (!settings) return;
  const musicPercent = Math.round(settings.musicVolume * 100);
  const effectsPercent = Math.round(settings.effectsVolume * 100);
  if (soundToggle) {
    soundToggle.textContent = settings.soundEnabled ? "Sound On" : "Sound Off";
    soundToggle.setAttribute("aria-label", settings.soundEnabled ? "Turn sound off" : "Turn sound on");
  }
  if (musicVolume) musicVolume.value = musicPercent;
  if (effectsVolume) effectsVolume.value = effectsPercent;
  if (musicVolumeValue) musicVolumeValue.textContent = musicPercent;
  if (effectsVolumeValue) effectsVolumeValue.textContent = effectsPercent;
}

function openGame(id) {
  const meta = gameMeta[id];
  state.currentGame = id;
  if (id === "match") {
    state.score = 0;
    score.textContent = state.score;
  }
  state.taskIndex = 0;
  state.correctAnswers = 0;
  state.rewardResult = null;
  state.tasks = createTasks(id);
  state.selectedWords = [];
  state.answerChecked = false;
  state.activeMatch = null;
  state.matched = new Set();
  state.currentRound = 0;
  state.totalMatched = 0;
  state.firstAttemptMisses = new Set();
  state.matchFeedbackLocked = false;

  gameTitle.textContent = meta.title;
  gameKicker.textContent = meta.kicker;
  gameSubtitle.textContent = meta.subtitle;
  gameView.classList.remove("game-page--chunk-builder", "game-page--impostor", "game-page--match-it");
  gameView.classList.add("game-page", meta.themeClass);
  homeView.classList.remove("active");
  gameView.classList.add("active");

  renderCurrentTask();
}

function createTasks(id) {
  if (id === "chunk") {
    return chunkBuilderData.map((task) => ({
      ...task,
      shuffledWords: shuffle(task.words),
    }));
  }

  if (id === "impostor") {
    return impostorData.map((task) => {
      const incorrectOption = task.options[task.correctAnswer];
      return {
        ...task,
        shuffledOptions: shuffle(
          task.options.map((option) => ({
            text: option,
            isIncorrect: option === incorrectOption,
          })),
        ),
      };
    });
  }

  return matchItRounds.map(buildMatchRound);
}

function buildMatchRound(roundData) {
  const englishCards = shuffle(roundData.pairs.map((pair) => ({ id: pair.id, text: pair.english, side: "english" })));
  let russianCards = shuffle(roundData.pairs.map((pair) => ({ id: pair.id, text: pair.russian, side: "russian" })));

  for (let attempt = 0; attempt < 40 && hasOppositeMatches(englishCards, russianCards); attempt += 1) {
    russianCards = shuffle(russianCards);
  }

  if (hasOppositeMatches(englishCards, russianCards)) {
    russianCards = derangeAgainst(englishCards, russianCards);
  }

  return { round: roundData.round, englishCards, russianCards };
}

function hasOppositeMatches(leftCards, rightCards) {
  return leftCards.some((card, index) => card.id === rightCards[index].id);
}

function derangeAgainst(leftCards, rightCards) {
  const cards = [...rightCards];
  for (let index = 0; index < cards.length; index += 1) {
    if (cards[index].id !== leftCards[index].id) continue;
    const swapIndex = cards.findIndex((card, nextIndex) => nextIndex !== index && card.id !== leftCards[index].id);
    [cards[index], cards[swapIndex]] = [cards[swapIndex], cards[index]];
  }
  return cards;
}

function renderCurrentTask() {
  if (state.currentGame === "chunk") renderChunkBuilder(state.tasks[state.taskIndex]);
  if (state.currentGame === "impostor") renderFindImpostor(state.tasks[state.taskIndex]);
  if (state.currentGame === "match") renderMatchIt(state.tasks[state.currentRound]);
}

function showHome(scrollTarget = "games-section") {
  gameView.classList.remove("active");
  homeView.classList.add("active");
  renderRewards();
  if (scrollTarget) {
    window.requestAnimationFrame(() => {
      document.getElementById(scrollTarget)?.scrollIntoView({ behavior: "smooth", block: "start" });
      updateActiveNav(scrollTarget);
    });
  }
}

function setUpSectionTracking() {
  if (!("IntersectionObserver" in window)) {
    updateActiveNav("games-section");
    window.addEventListener("scroll", updateActiveNavFromScroll, { passive: true });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

      if (visibleEntry) updateActiveNav(visibleEntry.target.id);
    },
    {
      root: null,
      rootMargin: "-30% 0px -45% 0px",
      threshold: [0.18, 0.35, 0.55],
    },
  );

  homepageSections.forEach((section) => observer.observe(section));
}

function updateActiveNav(sectionId) {
  sectionLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.sectionLink === sectionId);
  });
  if (sectionId === "rewards") maybePlayFirstVaultAnimation();
}

function updateActiveNavFromScroll() {
  const visibleSection = homepageSections
    .map((section) => ({
      id: section.id,
      distance: Math.abs(section.getBoundingClientRect().top),
    }))
    .sort((first, second) => first.distance - second.distance)[0];

  if (visibleSection) updateActiveNav(visibleSection.id);
}

function renderChunkBuilder(task) {
  state.selectedWords = [];
  state.answerChecked = false;
  gameStage.innerHTML = `
    ${renderQuestProgress(state.taskIndex + 1, state.tasks.length)}
    <div class="mission-copy">
      <p class="prompt">Arrange the chunks into a natural English sentence.</p>
      <p class="microcopy">Click the word tiles in the correct order.</p>
    </div>
    <div class="chunk-forge">
      <div class="answer-line is-empty" id="answer-line" aria-label="Your sentence" data-placeholder="Place the chunks here to build your sentence."></div>
      <div class="word-bank" id="word-bank" aria-label="Available chunks"></div>
    </div>
    <div class="feedback-panel hidden" id="feedback-panel"></div>
    <div class="controls">
      <button class="primary-action" id="reset-words">Reset</button>
      <button class="primary-action" id="check-sentence">Check</button>
      <button class="primary-action hidden" id="next-task">Next</button>
    </div>
  `;

  const bank = document.querySelector("#word-bank");
  const answerLine = document.querySelector("#answer-line");

  task.shuffledWords.forEach((word, index) => {
    const tile = document.createElement("button");
    tile.className = "word-tile";
    tile.textContent = word;
    tile.dataset.index = index;
    tile.addEventListener("click", () => {
      if (tile.classList.contains("selected") || state.answerChecked) return;
      tile.classList.add("selected");
      state.selectedWords.push({ word, index });
      renderAnswer(answerLine);
    });
    bank.append(tile);
  });

  document.querySelector("#reset-words").addEventListener("click", () => {
    if (state.answerChecked) return;
    state.selectedWords = [];
    document.querySelectorAll("#word-bank .word-tile").forEach((tile) => tile.classList.remove("selected"));
    renderAnswer(answerLine);
  });

  document.querySelector("#check-sentence").addEventListener("click", () => checkChunkAnswer(task));
  document.querySelector("#next-task").addEventListener("click", () => goToNextTask());
}

function renderAnswer(container) {
  container.innerHTML = "";
  container.classList.toggle("is-empty", state.selectedWords.length === 0);
  state.selectedWords.forEach((item) => {
    const tile = document.createElement("button");
    tile.className = "word-tile";
    tile.textContent = item.word;
    tile.addEventListener("click", () => {
      if (state.answerChecked) return;
      state.selectedWords = state.selectedWords.filter((selected) => selected.index !== item.index);
      document.querySelector(`#word-bank .word-tile[data-index="${item.index}"]`).classList.remove("selected");
      renderAnswer(container);
    });
    container.append(tile);
  });
}

function renderQuestProgress(current, total, label = "Task") {
  const progress = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  return `
    <div class="quest-progress" aria-label="${label} ${current} of ${total}">
      <div class="progress-line">
        <span>${label}</span>
        <strong>${current} / ${total}</strong>
      </div>
      <div class="progress-track" aria-hidden="true">
        <span style="width: ${progress}%"></span>
      </div>
    </div>
  `;
}

function updateQuestProgress(current, total, label = "Task") {
  const progress = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  const progressLine = document.querySelector(".progress-line");
  const progressBar = document.querySelector(".progress-track span");
  if (progressLine) {
    progressLine.innerHTML = `<span>${label}</span><strong>${current} / ${total}</strong>`;
  }
  if (progressBar) progressBar.style.width = `${progress}%`;
}

function checkChunkAnswer(task) {
  if (state.answerChecked) return;
  state.answerChecked = true;

  const userAnswer = state.selectedWords.map((item) => item.word).join(" ");
  const isCorrect = normalizeSentence(userAnswer) === normalizeSentence(task.answer);
  const feedback = document.querySelector("#feedback-panel");

  if (isCorrect) {
    state.correctAnswers += 1;
    addScore(25);
    window.EnglishQuestAudio?.playCorrectSound();
  } else {
    window.EnglishQuestAudio?.playWrongSound();
  }

  feedback.classList.remove("hidden");
  feedback.classList.add(isCorrect ? "success" : "warning");
  feedback.innerHTML = `
    <strong>${isCorrect ? "Correct!" : "Not yet."}</strong>
    <span>${task.answer}</span>
    <small>${task.translation}</small>
  `;

  document.querySelector("#check-sentence").classList.add("hidden");
  document.querySelector("#next-task").classList.remove("hidden");
  document.querySelectorAll(".word-tile").forEach((tile) => (tile.disabled = true));
  showToast(isCorrect ? "Correct! Translation unlocked." : "Translation unlocked. Check the sentence order.");
}

function renderFindImpostor(task) {
  state.answerChecked = false;
  gameStage.innerHTML = `
    ${renderQuestProgress(state.taskIndex + 1, state.tasks.length)}
    <div class="mission-copy">
      <p class="prompt">${task.instruction}</p>
      <p class="microcopy">Three phrases belong. One is the impostor.</p>
    </div>
    <div class="choice-list" id="choice-list"></div>
    <div class="feedback-panel hidden" id="feedback-panel"></div>
    <div class="controls">
      <button class="primary-action hidden" id="next-task">Next</button>
    </div>
  `;

  const list = document.querySelector("#choice-list");
  task.shuffledOptions.forEach((option) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.textContent = option.text;
    button.addEventListener("click", () => checkImpostorAnswer(option, button, task.explanation));
    list.append(button);
  });

  document.querySelector("#next-task").addEventListener("click", () => goToNextTask());
}

function checkImpostorAnswer(option, button, explanation) {
  if (state.answerChecked) return;
  state.answerChecked = true;

  button.classList.add(option.isIncorrect ? "correct" : "wrong");
  button.classList.add("chosen");
  document.querySelectorAll(".choice-button").forEach((choice) => {
    choice.disabled = true;
    if (choice.textContent === option.text) return;
    const matchingTaskOption = state.tasks[state.taskIndex].shuffledOptions.find((item) => item.text === choice.textContent);
    if (matchingTaskOption?.isIncorrect) choice.classList.add("correct");
  });

  if (option.isIncorrect) {
    state.correctAnswers += 1;
    addScore(25);
    window.EnglishQuestAudio?.playCorrectSound();
  } else {
    window.EnglishQuestAudio?.playWrongSound();
  }

  const feedback = document.querySelector("#feedback-panel");
  feedback.classList.remove("hidden");
  feedback.classList.add(option.isIncorrect ? "success" : "warning");
  feedback.innerHTML = `
    <strong>${option.isIncorrect ? "Clue examined: impostor found." : "Clue examined: not this one."}</strong>
    <span>${explanation}</span>
  `;
  document.querySelector("#next-task").classList.remove("hidden");
  showToast(explanation);
}

function renderMatchIt(round) {
  state.activeMatch = null;
  state.matched = new Set();
  state.matchFeedbackLocked = false;
  gameStage.innerHTML = `
    <div class="match-hud" aria-label="Match It round status">
      <div class="match-hud-item">
        <strong id="round-indicator">ROUND ${round.round} / ${matchItRounds.length}</strong>
      </div>
      <div class="match-hud-item">
        <strong id="round-pairs">PAIRS MATCHED: ${state.matched.size} / ${round.englishCards.length}</strong>
      </div>
    </div>
    ${renderQuestProgress(state.totalMatched, getTotalQuestions("match"), "Total progress")}
    <div class="mission-copy">
      <p class="prompt">Match each English chunk with its Russian translation.</p>
      <p class="microcopy">Connect the phrase to its true meaning.</p>
    </div>
    <div class="visually-hidden" id="match-live" aria-live="polite" aria-atomic="true"></div>
    <div class="match-board split" id="match-board">
      <div class="match-panel">
        <div class="match-column-title">English Chunks</div>
        <div class="match-column" id="english-column" aria-label="English cards"></div>
      </div>
      <div class="match-panel">
        <div class="match-column-title">Meanings</div>
        <div class="match-column" id="russian-column" aria-label="Russian cards"></div>
      </div>
    </div>
  `;

  renderMatchColumn(document.querySelector("#english-column"), round.englishCards);
  renderMatchColumn(document.querySelector("#russian-column"), round.russianCards);
}

function renderMatchColumn(column, cards) {
  cards.forEach((card) => {
    const button = document.createElement("button");
    button.className = "match-card";
    button.type = "button";
    button.innerHTML = `<span class="match-card-text">${card.text}</span><span class="match-card-state" aria-hidden="true"></span>`;
    button.dataset.pair = card.id;
    button.dataset.side = card.side;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => selectMatch(button));
    column.append(button);
  });
}

function selectMatch(button) {
  if (button.disabled || button.classList.contains("correct") || state.matchFeedbackLocked) return;

  if (!state.activeMatch) {
    state.activeMatch = button;
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    return;
  }

  const first = state.activeMatch;
  if (first === button) {
    first.classList.remove("active");
    first.setAttribute("aria-pressed", "false");
    state.activeMatch = null;
    return;
  }

  if (first.dataset.side === button.dataset.side) {
    first.classList.remove("active");
    first.setAttribute("aria-pressed", "false");
    state.activeMatch = button;
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    return;
  }

  const isPair = first.dataset.pair === button.dataset.pair;
  first.classList.remove("active");
  first.setAttribute("aria-pressed", "false");
  state.activeMatch = null;

  if (isPair) {
    const round = state.tasks[state.currentRound];
    first.classList.add("correct");
    button.classList.add("correct");
    first.disabled = true;
    button.disabled = true;
    button.setAttribute("aria-pressed", "false");
    first.querySelector(".match-card-state").textContent = "Matched";
    button.querySelector(".match-card-state").textContent = "Matched";
    state.matched.add(button.dataset.pair);
    state.totalMatched += 1;
    if (!state.firstAttemptMisses.has(button.dataset.pair)) {
      state.correctAnswers += 1;
    }
    updateMatchProgress();
    addScore(15);
    window.EnglishQuestAudio?.playCorrectSound();
    announceMatch(state.matched.size === round.englishCards.length ? `Round ${round.round} complete.` : "Correct match.");
    showToast(state.matched.size === round.englishCards.length ? "Round complete!" : "Matched.");
    if (state.matched.size === round.englishCards.length) {
      window.setTimeout(() => completeMatchRound(), 700);
    }
  } else {
    state.matchFeedbackLocked = true;
    state.firstAttemptMisses.add(first.dataset.pair);
    state.firstAttemptMisses.add(button.dataset.pair);
    first.classList.add("wrong");
    button.classList.add("wrong");
    first.querySelector(".match-card-state").textContent = "Try again";
    button.querySelector(".match-card-state").textContent = "Try again";
    window.EnglishQuestAudio?.playWrongSound();
    announceMatch("Incorrect match. Try again.");
    showToast("Try another connection.");
    window.setTimeout(() => {
      first.classList.remove("wrong");
      button.classList.remove("wrong");
      first.querySelector(".match-card-state").textContent = "";
      button.querySelector(".match-card-state").textContent = "";
      state.matchFeedbackLocked = false;
    }, 700);
  }
}

function updateMatchProgress() {
  const round = state.tasks[state.currentRound];
  const roundPairs = document.querySelector("#round-pairs");
  if (roundPairs) roundPairs.textContent = `PAIRS MATCHED: ${state.matched.size} / ${round.englishCards.length}`;
  updateQuestProgress(state.totalMatched, getTotalQuestions("match"), "Total progress");
}

function announceMatch(message) {
  const liveRegion = document.querySelector("#match-live");
  if (liveRegion) liveRegion.textContent = message;
}

function completeMatchRound() {
  const round = state.tasks[state.currentRound];

  if (state.currentRound < state.tasks.length - 1) {
    showRoundCompletePanel(round.round);
    return;
  }

  announceMatch("All three rounds complete.");
  showRoundCompletePanel(round.round, true);
}

function showRoundCompletePanel(roundNumber, isFinal = false) {
  const messages = {
    1: {
      title: "ROUND 1 COMPLETE",
      copy: "Six meanings restored.",
      button: "CONTINUE TO ROUND 2",
    },
    2: {
      title: "ROUND 2 COMPLETE",
      copy: "The path to meaning is almost complete.",
      button: "CONTINUE TO ROUND 3",
    },
    3: {
      title: "FINAL ROUND COMPLETE",
      copy: "All eighteen meanings have been restored.",
      button: "VIEW RESULT",
    },
  };
  const panel = document.createElement("div");
  panel.className = "round-complete-backdrop";
  panel.innerHTML = `
    <div class="round-complete-panel" role="dialog" aria-modal="true" aria-labelledby="round-complete-title">
      <div class="round-relic" aria-hidden="true"></div>
      <p class="eyebrow">Meaning restored</p>
      <h2 id="round-complete-title">${messages[roundNumber].title}</h2>
      <p>${messages[roundNumber].copy}</p>
      <button class="primary-action" id="continue-round">${messages[roundNumber].button}</button>
    </div>
  `;
  gameStage.append(panel);
  announceMatch(isFinal ? "All three rounds complete." : `Round ${roundNumber} complete.`);
  const continueButton = panel.querySelector("#continue-round");
  continueButton.addEventListener("click", () => {
    if (isFinal) {
      renderResult("match");
      return;
    }
    state.currentRound += 1;
    renderMatchIt(state.tasks[state.currentRound]);
  });
  continueButton.focus();
}

function goToNextTask() {
  state.taskIndex += 1;
  if (state.taskIndex >= state.tasks.length) {
    renderResult(state.currentGame);
    return;
  }
  renderCurrentTask();
}

function renderResult(gameId) {
  const meta = gameMeta[gameId];
  const totalQuestions = getTotalQuestions(gameId);
  state.rewardResult = saveReward(meta.rewardId, state.correctAnswers, totalQuestions);
  renderRewards();
  const rewardMarkup = renderRewardResult(meta.rewardId, state.rewardResult, state.correctAnswers, totalQuestions);

  gameStage.innerHTML = `
    <div class="result-panel">
      <p class="eyebrow">Quest complete</p>
      <h2>${meta.title}</h2>
      ${gameId === "match" ? `<p><strong>${totalQuestions} pairs completed</strong>.</p>` : ""}
      <p>Quest result: <strong>${state.correctAnswers} / ${totalQuestions}</strong>.</p>
      <p>You finished this game. Current score: <strong>${state.score} XP</strong>.</p>
      <p>Best result on this device: <strong>${state.bestScore} XP</strong>.</p>
      ${rewardMarkup}
      <div class="controls">
        <button class="primary-action" data-play-again="${gameId}">Play Again</button>
        <button class="primary-action" data-view="home">Back to Games</button>
      </div>
    </div>
  `;
  if (state.rewardResult.vaultUnlockedNow) {
    window.setTimeout(() => openVaultUnlockModal({ savePlayed: true, force: true }), 120);
  }
}

function getTotalQuestions(gameId) {
  if (gameId === "chunk") return chunkBuilderData.length;
  if (gameId === "impostor") return impostorData.length;
  return matchItRounds.reduce((total, round) => total + round.pairs.length, 0);
}

function renderRewardResult(rewardId, result, scoreValue, totalQuestions) {
  const reward = rewardMeta[rewardId];
  const visual = renderRelicVisual(reward, false);

  if (!result.earned) {
    return `
      <div class="feedback-panel reward-result">
        <p class="eyebrow">The Relic Remains Sealed</p>
        <div class="reward-visual locked" aria-label="${reward.relic} sealed relic">${visual}<span class="lock-mark" aria-hidden="true"></span></div>
        <strong>Score at least 60% to unlock this achievement.</strong>
        <span>Return to the quest and try again.</span>
      </div>
    `;
  }

  if (result.alreadyHigher) {
    return `
      <div class="feedback-panel reward-result">
        <p class="eyebrow">Relic Already Upgraded</p>
        <div class="reward-visual" aria-label="${reward.relic} relic">${visual}</div>
        <strong>Your highest rank remains: ${formatTier(result.savedTier)}</strong>
        <span>Current attempt: ${formatTier(result.earnedTier)} (${scoreValue} / ${totalQuestions})</span>
      </div>
    `;
  }

  return `
    <div class="feedback-panel reward-result">
      <p class="eyebrow">Relic Acquired</p>
      <div class="reward-visual" aria-label="${reward.relic} relic">${visual}</div>
      <strong>${reward.title}</strong>
      <span>${reward.relic}</span>
      <span class="tier-badge ${result.savedTier}">${formatTier(result.savedTier)} tier</span>
      <span>Current score: ${scoreValue} / ${totalQuestions}</span>
      <small>${rewardMessages[result.earnedTier]}</small>
    </div>
  `;
}

function addScore(points) {
  state.score += points;
  score.textContent = state.score;
  if (state.score > state.bestScore) {
    state.bestScore = state.score;
    saveBestScore(state.bestScore);
  }
}

function loadBestScore() {
  try {
    return Number(window.localStorage.getItem("englishQuestBestScore")) || 0;
  } catch {
    return 0;
  }
}

function saveBestScore(value) {
  try {
    window.localStorage.setItem("englishQuestBestScore", String(value));
  } catch {
    return;
  }
}

function getDefaultRewards() {
  return {
    chunkBuilder: {
      unlocked: false,
      tier: null,
      bestScore: 0,
      totalQuestions: chunkBuilderData.length,
    },
    findTheImpostor: {
      unlocked: false,
      tier: null,
      bestScore: 0,
      totalQuestions: impostorData.length,
    },
    matchIt: {
      unlocked: false,
      tier: null,
      bestScore: 0,
      totalQuestions: 18,
    },
    vaultUnlocked: false,
    vaultAnimationPlayed: false,
  };
}

function loadRewards() {
  try {
    return {
      ...getDefaultRewards(),
      ...JSON.parse(window.localStorage.getItem("englishQuestRewards") || "{}"),
    };
  } catch {
    return getDefaultRewards();
  }
}

function persistRewards(rewards) {
  try {
    window.localStorage.setItem("englishQuestRewards", JSON.stringify(rewards));
  } catch {
    return;
  }
}

function getRewardTier(scoreValue, totalQuestions) {
  const ratio = totalQuestions > 0 ? scoreValue / totalQuestions : 0;
  if (ratio >= 1) return "gold";
  if (ratio >= 0.8) return "silver";
  if (ratio >= 0.6) return "bronze";
  return null;
}

function saveReward(rewardId, scoreValue, totalQuestions) {
  const rewards = loadRewards();
  const hadAllRelicsBefore = checkVaultUnlock(rewards);
  const current = rewards[rewardId] || getDefaultRewards()[rewardId];
  const earnedTier = getRewardTier(scoreValue, totalQuestions);
  const previousTier = current.tier;
  const result = {
    earned: Boolean(earnedTier),
    earnedTier,
    previousTier,
    savedTier: previousTier,
    alreadyHigher: false,
    upgraded: false,
    rewardImproved: false,
    vaultUnlockedNow: false,
  };

  current.bestScore = Math.max(current.bestScore || 0, scoreValue);
  current.totalQuestions = totalQuestions;

  if (earnedTier && tierRank[earnedTier] > tierRank[previousTier || "none"]) {
    current.unlocked = true;
    current.tier = earnedTier;
    result.savedTier = earnedTier;
    result.upgraded = Boolean(previousTier);
    result.rewardImproved = true;
  } else if (earnedTier) {
    current.unlocked = true;
    result.savedTier = previousTier;
    result.alreadyHigher = tierRank[previousTier || "none"] > tierRank[earnedTier];
  }

  rewards[rewardId] = current;
  const hasAllRelicsNow = checkVaultUnlock(rewards);
  result.vaultUnlockedNow = !hadAllRelicsBefore && hasAllRelicsNow;
  rewards.vaultUnlocked = hasAllRelicsNow;
  if (result.vaultUnlockedNow) rewards.vaultAnimationPlayed = false;
  persistRewards(rewards);
  if (result.rewardImproved) {
    window.EnglishQuestAudio?.playRelicSound();
  }
  return result;
}

function renderRewards() {
  if (!rewardGrid) return;

  const rewards = loadRewards();
  const unlockedCount = countUnlockedRelics(rewards);
  relicProgress.textContent = `Relics collected: ${unlockedCount} / 3`;

  rewardGrid.innerHTML = Object.entries(rewardMeta)
    .map(([rewardId, meta]) => renderRewardCard(rewardId, meta, rewards[rewardId]))
    .join("");

  renderVault(rewards);
}

function renderRewardCard(rewardId, meta, rewardState) {
  const unlocked = Boolean(rewardState?.unlocked);
  const tier = rewardState?.tier;
  const stateClass = unlocked ? `unlocked ${tier}` : "locked";
  const tierMarkup = unlocked ? `<span class="tier-badge ${tier}">${formatTier(tier)} tier</span>` : "";
  const body = unlocked
    ? `
      ${tierMarkup}
      <p>Best score: <strong>${rewardState.bestScore} / ${rewardState.totalQuestions}</strong></p>
      <p>${meta.description}</p>
    `
    : `
      <p>Complete this quest to unlock the relic.</p>
    `;

  return `
    <article class="reward-card ${stateClass}" data-reward-id="${rewardId}">
      <div class="reward-visual" aria-label="${meta.relic} ${unlocked ? "relic" : "locked relic"}">
        ${renderRelicVisual(meta, !unlocked)}
        ${unlocked ? "" : '<span class="lock-mark" aria-hidden="true"></span>'}
      </div>
      <span class="reward-game">${meta.gameName}</span>
      <h3>${meta.title}</h3>
      <h4>${meta.relic}</h4>
      ${body}
    </article>
  `;
}

function renderVault(rewards) {
  const allRelicsCollected = checkVaultUnlock(rewards);
  if (!allRelicsCollected) {
    rewards.vaultUnlocked = false;
    rewards.vaultAnimationPlayed = false;
  } else if (!rewards.vaultUnlocked) {
    rewards.vaultUnlocked = true;
    persistRewards(rewards);
  }

  const unlocked = rewards.vaultUnlocked === true && allRelicsCollected;

  vaultStatus.textContent = unlocked ? "The English Vault is Open" : "The Vault Is Sealed";
  vaultCopy.textContent = unlocked
    ? "You completed all three quests and united the ancient relics."
    : "Collect all three relics to unlock the chest.";
  vaultPanel.classList.toggle("vault-open", unlocked);
  championPanel.classList.toggle("hidden", !unlocked);
  replayVaultButton.classList.toggle("hidden", !unlocked);
  setChestState(unlocked ? "open" : "locked");

  vaultSlots.innerHTML = Object.entries(rewardMeta)
    .map(([rewardId, meta]) => {
      const isLit = Boolean(rewards[rewardId]?.unlocked);
      return `
        <div class="vault-slot ${isLit ? "lit" : ""}">
          ${isLit ? renderRelicVisual(meta, false) : ""}
          <span>${meta.relic}</span>
        </div>
      `;
    })
    .join("");

  if (unlocked && !rewards.vaultAnimationPlayed) {
    window.setTimeout(() => openVaultUnlockModal({ savePlayed: true, force: false }), 120);
  }
}

function setChestState(stateName) {
  if (!treasureChest || !treasureWrap) return;
  treasureChest.classList.remove("vault-chest--locked", "vault-chest--unlocking", "vault-chest--open");
  treasureChest.classList.add(`vault-chest--${stateName}`);

  const labels = {
    locked: "English Vault chest locked. Collect all three relics to open it.",
    unlocking: "English Vault chest is opening.",
    open: "English Vault chest opened. English Quest Champion achievement unlocked.",
  };
  treasureWrap.setAttribute("aria-label", labels[stateName]);
}

function countUnlockedRelics(rewards = loadRewards()) {
  return Object.keys(rewardMeta).filter((rewardId) => rewards[rewardId]?.unlocked).length;
}

function checkVaultUnlock(rewards = loadRewards()) {
  return countUnlockedRelics(rewards) === Object.keys(rewardMeta).length;
}

function replayVaultOpening() {
  if (vaultUnlockRunning || replayVaultButton?.disabled) return;
  replayVaultButton.disabled = true;
  const opened = openVaultUnlockModal({ savePlayed: false, force: true, replay: true });
  if (!opened) replayVaultButton.disabled = false;
}

function openVaultUnlockModal({ savePlayed, force, replay = false }) {
  const rewards = loadRewards();
  const canOpenVault = rewards.vaultUnlocked === true && checkVaultUnlock(rewards);
  if (!canOpenVault || !vaultUnlockModal || vaultUnlockRunning) return false;
  if (!force && rewards.vaultAnimationPlayed) return false;

  vaultUnlockFocusReturn = document.activeElement;
  vaultUnlockSavePlayed = savePlayed;
  vaultUnlockRunning = true;
  vaultUnlockTimers.forEach((timer) => window.clearTimeout(timer));
  vaultUnlockTimers = [];
  window.EnglishQuestAudio?.stopChestSequence?.();

  vaultUnlockRelics.innerHTML = Object.entries(rewardMeta)
    .map(
      ([rewardId, meta]) => `
        <div class="vault-unlock-relic ${rewards[rewardId]?.unlocked ? "lit" : ""}">
          ${renderRelicVisual(meta, false)}
          <span>${meta.relic}</span>
        </div>
      `,
    )
    .join("");

  vaultUnlockPanel.className = "vault-unlock-panel vault-unlock-modal--preparing";
  vaultUnlockTitle.textContent = replay ? "REPLAY THE VAULT OPENING" : "THE THREE RELICS ARE UNITED";
  vaultUnlockMessage.textContent = replay ? "The English Vault returns to its sealed state." : "The English Vault has awakened.";
  vaultUnlockResult.classList.add("hidden");
  openVaultSequenceButton.classList.add("hidden");
  claimVaultVictoryButton.classList.add("hidden");
  setVaultUnlockChestState("locked");

  const soundEnabled = window.EnglishQuestAudio?.getSettings?.().soundEnabled === true;
  vaultSoundStatus.classList.toggle("hidden", soundEnabled);
  vaultUnlockModal.classList.remove("hidden");
  vaultUnlockTitle.focus?.();
  vaultUnlockPanel.setAttribute("tabindex", "-1");
  vaultUnlockPanel.focus();

  vaultUnlockTimers.push(window.setTimeout(() => startVaultUnlockSequence({ userInitiated: false }), 520));
  return true;
}

function setVaultUnlockChestState(stateName) {
  if (!vaultUnlockChest) return;
  vaultUnlockChest.classList.remove("vault-chest--locked", "vault-chest--unlocking", "vault-chest--open");
  vaultUnlockChest.classList.add(`vault-chest--${stateName}`);
}

function startVaultUnlockSequence({ userInitiated }) {
  if (!vaultUnlockModal || vaultUnlockModal.classList.contains("hidden")) return;
  if (userInitiated && vaultUnlockPanel.classList.contains("vault-unlock-modal--unlocking")) {
    openVaultSequenceButton.classList.add("hidden");
    vaultUnlockMessage.textContent = "The ancient mechanism is moving.";
    window.EnglishQuestAudio?.playChestSequence?.();
    return;
  }

  openVaultSequenceButton.classList.add("hidden");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const soundEnabled = window.EnglishQuestAudio?.getSettings?.().soundEnabled === true;
  const revealDelay = reducedMotion ? 1300 : 4300;

  vaultUnlockPanel.classList.add("vault-unlock-modal--relics");
  vaultUnlockMessage.textContent = "The three relics are united. The English Vault is opening.";
  if (soundEnabled) window.EnglishQuestAudio?.duckBackgroundMusic?.(0.3, 450);

  vaultUnlockTimers.push(
    window.setTimeout(() => vaultUnlockPanel.classList.add("vault-unlock-modal--energy"), reducedMotion ? 250 : 1200),
    window.setTimeout(async () => {
      vaultUnlockPanel.classList.add("vault-unlock-modal--unlocking");
      if (soundEnabled) {
        const played = await window.EnglishQuestAudio?.playChestSequence?.();
        if (!played && !userInitiated) {
          openVaultSequenceButton.classList.remove("hidden");
          vaultUnlockMessage.textContent = "The vault is ready. Open it to hear the ancient mechanism.";
        }
      }
    }, reducedMotion ? 520 : 1800),
    window.setTimeout(() => setVaultUnlockChestState("unlocking"), reducedMotion ? 820 : 2800),
    window.setTimeout(() => {
      vaultUnlockPanel.classList.add("vault-unlock-modal--open");
      setVaultUnlockChestState("open");
    }, reducedMotion ? 950 : 3300),
    window.setTimeout(completeVaultUnlockSequence, revealDelay),
  );
}

function completeVaultUnlockSequence() {
  const rewards = loadRewards();
  vaultUnlockPanel.classList.add("vault-unlock-modal--complete");
  vaultUnlockTitle.textContent = "THE ENGLISH VAULT IS OPEN";
  vaultUnlockMessage.textContent = "The English Vault is open. English Quest Champion unlocked.";
  vaultUnlockResult.classList.remove("hidden");
  claimVaultVictoryButton.classList.remove("hidden");
  if (replayVaultButton) replayVaultButton.disabled = false;
  claimVaultVictoryButton.focus();
  window.EnglishQuestAudio?.restoreBackgroundMusic?.(900);

  if (vaultUnlockSavePlayed) {
    rewards.vaultUnlocked = true;
    rewards.vaultAnimationPlayed = true;
    persistRewards(rewards);
    renderRewards();
  }
}

function closeVaultUnlockModal() {
  if (!vaultUnlockModal || vaultUnlockModal.classList.contains("hidden")) return;
  vaultUnlockModal.classList.add("hidden");
  vaultUnlockRunning = false;
  vaultUnlockTimers.forEach((timer) => window.clearTimeout(timer));
  vaultUnlockTimers = [];
  window.EnglishQuestAudio?.stopChestSequence?.();
  window.EnglishQuestAudio?.restoreBackgroundMusic?.(700);
  if (replayVaultButton) replayVaultButton.disabled = false;
  vaultUnlockFocusReturn?.focus?.();
}

function playVaultAnimation({ savePlayed, force }) {
  openVaultUnlockModal({ savePlayed, force });
  return;
  const rewards = loadRewards();
  const canOpenVault = rewards.vaultUnlocked === true && checkVaultUnlock(rewards);
  if (!canOpenVault) {
    setChestState("locked");
    return;
  }
  if (!force && rewards.vaultAnimationPlayed) return;
  if (vaultPanel.classList.contains("vault-animating") || window.EnglishQuestAudio?.isChestSequencePlaying?.()) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  vaultPanel.classList.remove("vault-open", "vault-animating");
  setChestState("locked");
  void vaultPanel.offsetWidth;

  if (reducedMotion) {
    vaultPanel.classList.add("vault-open");
    setChestState("open");
    championPanel.classList.remove("hidden");
    if (savePlayed) {
      rewards.vaultUnlocked = true;
      rewards.vaultAnimationPlayed = true;
      persistRewards(rewards);
    }
    return;
  }

  vaultPanel.classList.add("vault-animating");
  setChestState("unlocking");
  window.EnglishQuestAudio?.playChestSequence();

  window.setTimeout(() => {
    vaultPanel.classList.remove("vault-animating");
    vaultPanel.classList.add("vault-open");
    setChestState("open");
    championPanel.classList.remove("hidden");
    if (savePlayed) {
      rewards.vaultUnlocked = true;
      rewards.vaultAnimationPlayed = true;
      persistRewards(rewards);
    }
  }, 3000);
}

function maybePlayFirstVaultAnimation() {
  const rewards = loadRewards();
  if (checkVaultUnlock(rewards) && !rewards.vaultAnimationPlayed) {
    playVaultAnimation({ savePlayed: true, force: false });
  }
}

function isRewardsVisible() {
  const rewardsSection = document.querySelector("#rewards");
  if (!rewardsSection) return false;
  const rect = rewardsSection.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25;
}

function uniqueInOrder(items) {
  const seen = new Set();
  return items.filter((item) => {
    if (seen.has(item)) return false;
    seen.add(item);
    return true;
  });
}

function uniqueChunksForDisplay(items) {
  const seen = new Set();
  return items
    .map((item) => item.trim().replace(/\s+/g, " "))
    .filter(Boolean)
    .filter((item) => {
      const key = normalizeChunkKey(item);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function normalizeChunkKey(value) {
  return stripOpeningQuotes(value)
    .toLocaleLowerCase("en")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/g, (match) => match[0])
    .trim();
}

function stripOpeningQuotes(value) {
  return value.replace(/^[“”"'‘’\s]+/, "");
}

function getKnowledgeScrollState() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(KNOWLEDGE_SCROLL_KEY) || "{}");
    const uses = Math.max(0, Math.min(KNOWLEDGE_SCROLL_MAX_USES, Number(stored.uses) || 0));
    const burned = stored.burned === true;
    return {
      uses: burned ? KNOWLEDGE_SCROLL_MAX_USES : uses,
      burned,
    };
  } catch {
    return { uses: 0, burned: false };
  }
}

function saveKnowledgeScrollState(nextState) {
  const sanitized = {
    uses: Math.max(0, Math.min(KNOWLEDGE_SCROLL_MAX_USES, Number(nextState.uses) || 0)),
    burned: nextState.burned === true,
  };
  if (sanitized.burned) sanitized.uses = KNOWLEDGE_SCROLL_MAX_USES;
  try {
    window.localStorage.setItem(KNOWLEDGE_SCROLL_KEY, JSON.stringify(sanitized));
  } catch {
    return sanitized;
  }
  return sanitized;
}

function resetKnowledgeScroll() {
  window.clearTimeout(knowledgeBurnTimer);
  saveKnowledgeScrollState({ uses: 0, burned: false });
  renderKnowledgeScrollState();
}

function renderKnowledgeScrollState({ burning = false } = {}) {
  if (!knowledgeScrollCard) return;
  const scrollState = getKnowledgeScrollState();
  const usesLeft = Math.max(0, KNOWLEDGE_SCROLL_MAX_USES - scrollState.uses);
  knowledgeScrollCard.classList.toggle("burned", scrollState.burned);
  knowledgeScrollCard.classList.toggle("burning", burning);
  knowledgeScrollVisual?.classList.toggle("burned", scrollState.burned);
  knowledgeScrollVisual?.classList.toggle("burning", burning);

  if (scrollState.burned) {
    knowledgeScrollTitle.textContent = "THE SCROLL HAS BURNED";
    knowledgeScrollCopy.textContent = "Its magic has faded. The hidden knowledge is no longer available.";
    knowledgeScrollUses.textContent = "USES LEFT: 0";
    openKnowledgeScrollButton.textContent = "KNOWLEDGE LOST";
    openKnowledgeScrollButton.disabled = true;
    openKnowledgeScrollButton.classList.add("secondary-action");
    return;
  }

  knowledgeScrollTitle.textContent = "Scroll of Knowledge";
  knowledgeScrollCopy.textContent = "The ancient scroll contains the English chunks hidden across the three trials.";
  knowledgeScrollUses.textContent = `USES LEFT: ${usesLeft}`;
  openKnowledgeScrollButton.textContent = "OPEN THE SCROLL";
  openKnowledgeScrollButton.disabled = burning;
  openKnowledgeScrollButton.classList.remove("secondary-action");
}

function openMissionScroll() {
  scrollFocusReturn = document.activeElement;
  activeScrollMode = "mission";
  knowledgeFinalConsultationOpen = false;
  scrollModalPanel.classList.remove("scroll-modal-panel--knowledge");
  scrollModalPanel.classList.remove("scroll-modal-panel--final");
  scrollModalPanel.classList.add("scroll-modal-panel--mission");
  scrollModalStatus.textContent = "Mission Scroll";
  scrollModalTitle.textContent = "BRAVE ADVENTURER";
  scrollModalBody.innerHTML = `
    <div class="mission-scroll-copy scroll-archive-page">
      <div class="mission-scroll-seal" aria-hidden="true"></div>
      ${missionScrollText.slice(1).map((paragraph) => `<p>${paragraph}</p>`).join("")}
    </div>
  `;
  scrollModalActions.innerHTML = `<button class="primary-action" id="begin-quest-scroll" type="button">BEGIN THE QUEST</button>`;
  openScrollModal();
  document.querySelector("#begin-quest-scroll").addEventListener("click", closeScrollModal);
}

function handleKnowledgeScrollRequest() {
  const scrollState = getKnowledgeScrollState();
  if (scrollState.burned || scrollState.uses >= KNOWLEDGE_SCROLL_MAX_USES) return;
  scrollFocusReturn = document.activeElement;
  if (scrollState.uses === 1) {
    openKnowledgeWarning();
    return;
  }
  openKnowledgeScroll({ finalUse: false });
}

function openKnowledgeWarning() {
  knowledgeFinalWarning.classList.remove("hidden");
  cancelKnowledgeWarning.focus();
}

function closeKnowledgeWarning({ returnFocus = true } = {}) {
  if (knowledgeFinalWarning.classList.contains("hidden")) return;
  knowledgeFinalWarning.classList.add("hidden");
  if (returnFocus) scrollFocusReturn?.focus();
}

function openKnowledgeScroll({ finalUse }) {
  const previousState = getKnowledgeScrollState();
  const nextState = saveKnowledgeScrollState({
    uses: Math.min(KNOWLEDGE_SCROLL_MAX_USES, previousState.uses + 1),
    burned: false,
  });
  const usesLeft = KNOWLEDGE_SCROLL_MAX_USES - nextState.uses;
  activeScrollMode = "knowledge";
  knowledgeFinalConsultationOpen = finalUse;
  scrollModalPanel.classList.remove("scroll-modal-panel--mission");
  scrollModalPanel.classList.add("scroll-modal-panel--knowledge");
  scrollModalPanel.classList.toggle("scroll-modal-panel--final", finalUse);
  scrollModalStatus.textContent = finalUse ? "FINAL CONSULTATION" : "FIRST CONSULTATION";
  scrollModalTitle.textContent = "Scroll of Knowledge";
  scrollModalBody.innerHTML = renderKnowledgeScrollContent();
  scrollModalActions.innerHTML = `
    <button class="primary-action" id="close-knowledge-scroll" type="button">
      ${finalUse ? "CLOSE AND RELEASE THE MAGIC" : "CLOSE THE SCROLL"}
    </button>
  `;
  renderKnowledgeScrollState();
  openScrollModal();
  knowledgeScrollUses.textContent = `USES LEFT: ${usesLeft}`;
  announceKnowledgeScroll(
    finalUse ? "Final consultation opened. No uses remain." : "Scroll of Knowledge opened. One use remains.",
  );
  document.querySelector("#close-knowledge-scroll").addEventListener("click", closeScrollModal);
}

function renderKnowledgeScrollContent() {
  const archiveSections = alphabeticalKnowledgeChunks.reduce((sections, chunk) => {
    const sectionLetter = stripOpeningQuotes(chunk).charAt(0).toLocaleUpperCase("en") || "#";
    if (!sections.length || sections[sections.length - 1].letter !== sectionLetter) {
      sections.push({ letter: sectionLetter, chunks: [] });
    }
    sections[sections.length - 1].chunks.push(chunk);
    return sections;
  }, []);

  return `
    <div class="knowledge-archive scroll-archive-page">
      <span class="archive-watermark" aria-hidden="true"></span>
      <span class="archive-rail archive-rail--right" aria-hidden="true"></span>
      <div class="knowledge-scroll-status">${knowledgeFinalConsultationOpen ? "USES LEFT: 0" : "USES LEFT: 1"}</div>
      <p class="knowledge-scroll-intro">The ancient phrases hidden throughout the trials.</p>
      <div class="knowledge-scroll-list" aria-label="Alphabetical chunks of knowledge" tabindex="0">
        <span class="archive-corner archive-corner--tl" aria-hidden="true"></span>
        <span class="archive-corner archive-corner--tr" aria-hidden="true"></span>
        <span class="archive-corner archive-corner--bl" aria-hidden="true"></span>
        <span class="archive-corner archive-corner--br" aria-hidden="true"></span>
        <h3>THE CHUNKS OF KNOWLEDGE</h3>
        <div class="knowledge-archive-sections">
          ${archiveSections
            .map(
              (section) => `
                <section class="knowledge-letter-section" aria-labelledby="knowledge-letter-${section.letter}">
                  <h4 id="knowledge-letter-${section.letter}">${section.letter}</h4>
                  <ul>${section.chunks.map((chunk) => `<li><span>${chunk}</span></li>`).join("")}</ul>
                </section>
              `,
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
}

function openScrollModal() {
  scrollModal.classList.remove("hidden");
  scrollModalBody.scrollTop = 0;
  const firstButton = scrollModal.querySelector("button");
  firstButton?.focus();
}

function closeScrollModal() {
  if (scrollModal.classList.contains("hidden")) return;
  scrollModal.classList.add("hidden");
  scrollModalPanel.classList.remove("scroll-modal-panel--final");
  const shouldBurn = activeScrollMode === "knowledge" && knowledgeFinalConsultationOpen;
  activeScrollMode = null;
  knowledgeFinalConsultationOpen = false;
  if (shouldBurn) {
    burnKnowledgeScroll();
    return;
  }
  scrollFocusReturn?.focus();
}

function burnKnowledgeScroll() {
  saveKnowledgeScrollState({ uses: KNOWLEDGE_SCROLL_MAX_USES, burned: true });
  renderKnowledgeScrollState({ burning: true });
  announceKnowledgeScroll("The Scroll of Knowledge has burned.", { restore: false });
  showToast("The Scroll of Knowledge has burned.");
  window.clearTimeout(knowledgeBurnTimer);
  knowledgeBurnTimer = window.setTimeout(() => {
    renderKnowledgeScrollState();
    scrollFocusReturn?.focus();
  }, 2600);
}

function announceKnowledgeScroll(message, { restore = true } = {}) {
  if (knowledgeScrollUses) knowledgeScrollUses.textContent = message;
  if (restore) window.setTimeout(() => renderKnowledgeScrollState(), 1200);
}

function resetRewards() {
  closeVaultUnlockModal();
  try {
    window.localStorage.removeItem("englishQuestRewards");
  } catch {
    // Keep the visual reset responsive even if storage is unavailable.
  }
  window.EnglishQuestAudio?.stopChestSequence?.();
  vaultPanel.classList.remove("vault-open", "vault-animating");
  setChestState("locked");
  championPanel.classList.add("hidden");
  replayVaultButton.classList.add("hidden");
  resetKnowledgeScroll();
}

function renderRelicVisual(metaOrType, locked) {
  const meta = typeof metaOrType === "string" ? { type: metaOrType } : metaOrType;
  const type = meta.type;
  const opacity = locked ? "0.45" : "1";
  if (meta.image) {
    return `<img class="relic-art" src="${meta.image}" alt="" aria-hidden="true" />`;
  }
  if (type === "crystal") {
    return `
      <svg class="relic-svg" viewBox="0 0 120 120" role="img" aria-label="Faceted Wordsmith Crystal">
        <defs>
          <radialGradient id="crystalGlow" cx="50%" cy="42%" r="58%">
            <stop offset="0" stop-color="#e6f6a2" />
            <stop offset="0.38" stop-color="#7aa53a" />
            <stop offset="1" stop-color="#142914" />
          </radialGradient>
          <linearGradient id="crystalGold" x1="0" x2="1">
            <stop offset="0" stop-color="#5b3a17" />
            <stop offset="0.45" stop-color="#f1d28a" />
            <stop offset="1" stop-color="#7b572b" />
          </linearGradient>
        </defs>
        <path d="M60 9 91 33 78 104H42L29 33Z" fill="#12120e" stroke="url(#crystalGold)" stroke-width="4" opacity="${opacity}" />
        <path d="M60 14 84 35 72 97H48L36 35Z" fill="url(#crystalGlow)" opacity="${opacity}" />
        <path d="M60 14 60 97 36 35Z" fill="#b9d66f" opacity="${locked ? "0.25" : "0.78"}" />
        <path d="M60 14 84 35 60 97Z" fill="#2d632b" opacity="${locked ? "0.24" : "0.82"}" />
        <path d="M36 35h48M48 97 60 35l12 62M43 22l17 13 17-13" stroke="#f7dda0" stroke-width="2.8" fill="none" opacity="${opacity}" />
        <path d="M35 105h50" stroke="#3a2b1b" stroke-width="5" stroke-linecap="round" opacity="${opacity}" />
      </svg>
    `;
  }

  if (type === "crest") {
    return `
      <svg class="relic-svg" viewBox="0 0 120 120" role="img" aria-label="Hunter's Crest shield">
        <defs>
          <linearGradient id="crestMetal" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stop-color="#f2d18a" />
            <stop offset="0.48" stop-color="#74471f" />
            <stop offset="1" stop-color="#d9b46f" />
          </linearGradient>
          <radialGradient id="crestRed" cx="52%" cy="32%" r="72%">
            <stop offset="0" stop-color="#c74b36" />
            <stop offset="0.54" stop-color="#651c17" />
            <stop offset="1" stop-color="#130b09" />
          </radialGradient>
        </defs>
        <path d="M60 9 98 23v31c0 27-16 47-38 58-22-11-38-31-38-58V23Z" fill="#0b0907" stroke="url(#crestMetal)" stroke-width="5" opacity="${opacity}" />
        <path d="M60 18 88 29v24c0 20-10 35-28 46-18-11-28-26-28-46V29Z" fill="url(#crestRed)" opacity="${opacity}" />
        <path d="M40 43h40M40 62h40M60 29v57" stroke="#d9b46f" stroke-width="4" opacity="${opacity}" />
        <path d="M43 74c9 8 25 8 34 0" stroke="#f2d18a" stroke-width="3" fill="none" opacity="${opacity}" />
        <circle cx="60" cy="55" r="9" fill="#1b100c" stroke="#f1d28a" stroke-width="3" opacity="${opacity}" />
      </svg>
    `;
  }

  return `
    <svg class="relic-svg" viewBox="0 0 120 120" role="img" aria-label="Ornate Key of Meaning">
      <defs>
        <linearGradient id="keyGold" x1="18" x2="98" y1="22" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#fff0b8" />
          <stop offset="0.28" stop-color="#d7a95d" />
          <stop offset="0.7" stop-color="#6b431e" />
          <stop offset="1" stop-color="#f1d28a" />
        </linearGradient>
        <radialGradient id="keyBlueGlow" cx="34%" cy="33%" r="54%">
          <stop offset="0" stop-color="#4fb4cf" stop-opacity="0.65" />
          <stop offset="0.48" stop-color="#176f8f" stop-opacity="0.34" />
          <stop offset="1" stop-color="#081215" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle cx="39" cy="38" r="29" fill="url(#keyBlueGlow)" opacity="${opacity}" />
      <path d="M39 18c-13 0-24 10-24 23s11 23 24 23c10 0 18-6 22-14l31 31-7 7 8 8 7-7 8 8 8-8-36-36c4-15-8-35-41-35Z" fill="#120d08" opacity="${opacity}" />
      <path d="M39 18c-13 0-24 10-24 23s11 23 24 23c10 0 18-6 22-14l31 31-7 7 8 8 7-7 8 8 8-8-36-36c4-15-8-35-41-35Z" fill="none" stroke="url(#keyGold)" stroke-width="7" stroke-linejoin="round" opacity="${opacity}" />
      <circle cx="39" cy="41" r="10" fill="#17110b" stroke="#f1d28a" stroke-width="5" opacity="${opacity}" />
      <path d="M58 51 88 81M70 63l8-8M79 72l8-8" stroke="#fff0b8" stroke-width="2.6" stroke-linecap="round" opacity="${locked ? "0.22" : "0.72"}" />
      <path d="M24 28c7-8 19-10 29-3" stroke="#fff0b8" stroke-width="3" stroke-linecap="round" opacity="${locked ? "0.18" : "0.52"}" />
    </svg>
  `;
}

function formatTier(tier) {
  return tier ? tier.toUpperCase() : "NO REWARD";
}

function copySecretCode() {
  const finish = () => {
    copyCodeButton.textContent = "COPIED";
    window.setTimeout(() => (copyCodeButton.textContent = "COPY CODE"), 1400);
  };

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText("LEVEL UP").then(finish, finish);
  } else {
    finish();
  }
}

function openResetModal() {
  resetFocusReturn = document.activeElement;
  resetModal.classList.remove("hidden");
  cancelResetButton.focus();
}

function closeResetModal() {
  if (resetModal.classList.contains("hidden")) return;
  resetModal.classList.add("hidden");
  resetFocusReturn?.focus();
}

function handleModalKeydown(event) {
  const activeModal = getActiveModal();
  if (!activeModal) return;

  if (event.key === "Escape") {
    if (activeModal === vaultUnlockModal && !claimVaultVictoryButton.classList.contains("hidden")) closeVaultUnlockModal();
    if (activeModal === resetModal) closeResetModal();
    if (activeModal === scrollModal) closeScrollModal();
    if (activeModal === knowledgeFinalWarning) closeKnowledgeWarning();
    return;
  }

  if (event.key !== "Tab") return;

  const focusable = [
    ...activeModal.querySelectorAll(
      'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
    ),
  ];
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function getActiveModal() {
  if (vaultUnlockModal && !vaultUnlockModal.classList.contains("hidden")) return vaultUnlockModal;
  if (scrollModal && !scrollModal.classList.contains("hidden")) return scrollModal;
  if (knowledgeFinalWarning && !knowledgeFinalWarning.classList.contains("hidden")) return knowledgeFinalWarning;
  if (resetModal && !resetModal.classList.contains("hidden")) return resetModal;
  return null;
}

function normalizeSentence(value) {
  return value
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s+([.?!])/g, "$1")
    .replace(/[.?!。]+$/u, "")
    .toLowerCase();
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const nextIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[nextIndex]] = [result[nextIndex], result[index]];
  }
  return result;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
