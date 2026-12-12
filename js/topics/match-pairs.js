// ============================================
// TOPICS — MATCH PAIRS
// Phase 3: fixed-slot grid + end-of-round review
// ============================================

(function () {
  const state = {
    topic: null,
    level: null,
    cards: [],
    firstCard: null,
    secondCard: null,
    inputLocked: true,
    started: false,
    matchedPairs: 0,
    pendingTimeouts: [],
    activeUtterance: null,
    feedbackTimeout: null
  };
  let releaseStartFocusTrap = () => {};
  let releaseCompleteFocusTrap = () => {};

  const completeCopy = {
    'en-US': { title: 'Round complete!', choose: 'Choose a volume', points: 'Points', time: 'Time', review: 'REVIEW WORDS', common: 'Common', advanced: 'Expert' },
    'es-ES': { title: '¡Ronda completada!', choose: 'Elige un volumen', points: 'Puntos', time: 'Tiempo', review: 'REVISAR PALABRAS', common: 'Común', advanced: 'Experto' },
    'it-IT': { title: 'Turno completato!', choose: 'Scegli un volume', points: 'Punti', time: 'Tempo', review: 'RIVEDI LE PAROLE', common: 'Comune', advanced: 'Esperto' },
    'fr-FR': { title: 'Manche terminée !', choose: 'Choisissez un volume', points: 'Points', time: 'Temps', review: 'REVOIR LES MOTS', common: 'Commun', advanced: 'Expert' },
    'pt-BR': { title: 'Rodada concluída!', choose: 'Escolha um volume', points: 'Pontos', time: 'Tempo', review: 'REVISAR PALAVRAS', common: 'Comum', advanced: 'Avançado' }
  };

  function $(id) {
    return document.getElementById(id);
  }

  function clearPendingTimeouts() {
    state.pendingTimeouts.forEach((timeoutId) => clearTimeout(timeoutId));
    state.pendingTimeouts = [];
  }

  function schedule(callback, delay) {
    const timeoutId = setTimeout(() => {
      state.pendingTimeouts = state.pendingTimeouts.filter((id) => id !== timeoutId);
      callback();
    }, delay);
    state.pendingTimeouts.push(timeoutId);
  }

  function ensureFeedbackElement() {
    const content = $('topic-match-container')?.querySelector('.topic-match-content');
    const grid = $('topic-match-grid');
    if (!content || !grid) return null;

    let feedback = $('topic-match-feedback');
    if (!feedback) {
      feedback = document.createElement('div');
      feedback.id = 'topic-match-feedback';
      feedback.className = 'topic-match-feedback';
      feedback.setAttribute('role', 'status');
      feedback.setAttribute('aria-live', 'polite');
      feedback.setAttribute('aria-atomic', 'true');
      content.insertBefore(feedback, grid);
    }
    return feedback;
  }

  function clearFeedback() {
    if (state.feedbackTimeout) {
      clearTimeout(state.feedbackTimeout);
      state.feedbackTimeout = null;
    }
    const feedback = $('topic-match-feedback');
    if (!feedback) return;
    feedback.textContent = '';
    feedback.classList.remove('visible', 'is-correct', 'is-wrong');
  }

  function showFeedback(message, type) {
    const feedback = ensureFeedbackElement();
    if (!feedback) return;

    if (state.feedbackTimeout) clearTimeout(state.feedbackTimeout);
    feedback.textContent = message;
    feedback.classList.remove('is-correct', 'is-wrong');
    if (type) feedback.classList.add(`is-${type}`);
    feedback.classList.add('visible');

    state.feedbackTimeout = setTimeout(() => {
      feedback.classList.remove('visible');
      state.feedbackTimeout = null;
    }, 900);
  }

  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function createDeck(words) {
    const deck = [];
    const locale = window.EnglishNextLevelLocalization?.getActiveLocale?.() || 'en-US';
    const targetLanguage = locale.split('-')[0];

    words.forEach((word) => {
      deck.push({
        cardId: `${word.id}-en`,
        pairId: word.id,
        language: targetLanguage,
        text: word.english
      });

      deck.push({
        cardId: `${word.id}-pt`,
        pairId: word.id,
        language: 'pt',
        text: word.portuguese
      });
    });

    return shuffle(deck);
  }

  function updateHeader() {
    const topicTitle = $('topic-match-title');
    const levelLabel = $('topic-match-level');
    const total = $('topic-match-total');
    const matched = $('topic-match-count');

    if (topicTitle) topicTitle.textContent = state.topic?.title || 'Match Pairs';
    if (levelLabel) {
      const label = state.level?.label || '';
      const count = state.level?.words?.length || 0;
      const locale = window.EnglishNextLevelLocalization?.getActiveLocale?.() || 'en-US';
      const wordCount = window.EnglishNextLevelGameContent?.getWordCountLabel?.(count, locale) ||
        `${count} ${count === 1 ? 'WORD' : 'WORDS'}`;
      levelLabel.textContent = `${label.toLocaleUpperCase(locale)} · ${wordCount}`;
    }
    if (total) total.textContent = String(state.level?.words?.length || 0);
    if (matched) matched.textContent = String(state.matchedPairs);
  }

  function resetSelection() {
    state.firstCard = null;
    state.secondCard = null;
  }

  function renderGrid() {
    const grid = $('topic-match-grid');
    if (!grid) return;

    grid.innerHTML = '';
    grid.dataset.cardCount = String(state.cards.length);
    grid.hidden = false;
    grid.classList.remove('is-reviewing');
    grid.removeAttribute('aria-hidden');

    state.cards.forEach((card) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'topic-match-card';
      button.dataset.cardId = card.cardId;
      button.dataset.pairId = card.pairId;
      button.dataset.language = card.language;
      button.textContent = card.text;
      button.setAttribute('aria-label', card.text);
      button.addEventListener('click', () => handleCardClick(button));
      grid.appendChild(button);
    });
  }

  function showStartOverlay() {
    const overlay = $('topic-match-start-overlay');
    if (!overlay) return;
    overlay.classList.add('visible');
    overlay.setAttribute('aria-hidden', 'false');

    const dialog = overlay.querySelector('[role="dialog"]');
    releaseStartFocusTrap = window.EnlKeyboardAccessibility?.trapDialogFocus?.(
      dialog,
      {
        initialFocus: $('topic-match-start-btn'),
        onEscape: returnToPreviousMenu
      }
    ) || (() => {});
  }

  function hideStartOverlay() {
    const overlay = $('topic-match-start-overlay');
    releaseStartFocusTrap();
    releaseStartFocusTrap = () => {};
    if (!overlay) return;
    overlay.classList.remove('visible');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function stopSpeech() {
    window.EnglishNextLevelRecordedSpeech?.stop();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    state.activeUtterance = null;
    document.querySelectorAll('.topic-review-audio.is-playing').forEach((button) => {
      button.classList.remove('is-playing');
    });
  }

  function getAmericanVoice(locale) {
    if (!('speechSynthesis' in window)) return null;

    const voices = window.speechSynthesis.getVoices();
    const target = (locale || 'en-US').toLowerCase();

    return voices.find((voice) => voice.lang?.toLowerCase() === target) ||
      voices.find((voice) => voice.lang?.toLowerCase().startsWith('en-us')) ||
      voices.find((voice) => voice.lang?.toLowerCase().startsWith('en')) ||
      null;
  }

  function getVoiceForLocale(locale) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const target = String(locale || 'en-US').toLowerCase();
    const language = target.split('-')[0];
    return voices.find((voice) => voice.lang?.toLowerCase() === target) ||
      voices.find((voice) => voice.lang?.toLowerCase().startsWith(`${language}-`)) ||
      null;
  }

  function playPronunciation(word, button) {
    const recordedLocale = window.EnglishNextLevelLocalization?.getSpeechLocale?.() || state.topic?.englishVariant || 'en-US';
    const recordedVolume = (window.EnglishNextLevelAudio?.getVoiceVolume?.() ?? 100) / 100;
    if (word && recordedVolume > 0 && window.EnglishNextLevelRecordedSpeech?.play(word.english, { lang: recordedLocale, volume: recordedVolume, rate: window.EnglishNextLevelAudio?.getVoiceRate?.() ?? .9 })) return;
    if (!word || !('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      if (button) {
        button.disabled = true;
        button.title = 'Audio is not supported in this browser.';
      }
      return;
    }

    stopSpeech();

    const locale = window.EnglishNextLevelLocalization?.getSpeechLocale?.() || state.topic?.englishVariant || 'en-US';
    const utterance = new SpeechSynthesisUtterance(word.english);
    const voice = window.EnglishNextLevelLocalization
      ? getVoiceForLocale(locale)
      : getAmericanVoice(locale);

    utterance.lang = locale;
    utterance.rate = window.EnglishNextLevelAudio?.getVoiceRate?.() ?? 0.9;
    utterance.volume = Math.max(0, Math.min(1, (window.EnglishNextLevelAudio?.getVoiceVolume?.() ?? 100) / 100));
    if (voice) utterance.voice = voice;

    state.activeUtterance = utterance;
    button?.classList.add('is-playing');

    const cleanup = () => {
      button?.classList.remove('is-playing');
      if (state.activeUtterance === utterance) state.activeUtterance = null;
    };

    utterance.onend = cleanup;
    utterance.onerror = cleanup;
    if (utterance.volume > 0) window.EnglishNextLevelAudioSession?.playback();
    window.speechSynthesis.resume?.();
    window.speechSynthesis.speak(utterance);
    window.speechSynthesis.resume?.();
  }

  function renderReview() {
    const list = $('topic-review-list');
    if (!list) return;

    const locale = window.EnglishNextLevelLocalization?.getActiveLocale?.() || 'en-US';
    list.innerHTML = '';

    (state.level?.words || []).forEach((word) => {
      const row = document.createElement('div');
      row.className = 'topic-review-row';

      const english = document.createElement('div');
      english.className = 'topic-review-english';

      const englishText = document.createElement('strong');
      englishText.className = 'topic-review-word';
      englishText.textContent = word.english;

      const audioButton = document.createElement('button');
      audioButton.type = 'button';
      audioButton.className = 'topic-review-audio';
      audioButton.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M3 9v6h4l5 4V5L7 9H3zm11.5 3a3.5 3.5 0 0 0-1.5-2.87v5.74A3.5 3.5 0 0 0 14.5 12zm-1.5-7.1v2.06a6 6 0 0 1 0 10.08v2.06a8 8 0 0 0 0-14.2z"/>
        </svg>`;
      audioButton.setAttribute(
        'aria-label',
        window.EnglishNextLevelGameContent?.getSpeechLabel?.(word.english, locale) ||
          ('Listen to ' + word.english + ' in American English')
      );
      audioButton.title = window.EnglishNextLevelGameContent?.getSpeechLabel?.(word.english, locale) ||
        `Listen to ${word.english}`;
      audioButton.addEventListener('click', () => playPronunciation(word, audioButton));

      english.append(englishText, audioButton);

      const portuguese = document.createElement('div');
      portuguese.className = 'topic-review-portuguese';
      portuguese.textContent = word.portuguese;

      row.append(english, portuguese);
      list.appendChild(row);
    });
  }

  function hideReview() {
    stopSpeech();

    const review = $('topic-match-review');
    if (review) {
      review.classList.remove('visible');
      review.hidden = true;
      review.setAttribute('aria-hidden', 'true');
    }

    const grid = $('topic-match-grid');
    if (grid) {
      grid.hidden = false;
      grid.classList.remove('is-reviewing');
      grid.removeAttribute('aria-hidden');
    }
  }

  function hideComplete() {
    releaseCompleteFocusTrap();
    releaseCompleteFocusTrap = () => {};
    const overlay = $('topic-match-complete-overlay');
    if (overlay) overlay.hidden = true;
  }

  function showComplete() {
    const overlay = $('topic-match-complete-overlay');
    const container = $('topic-match-complete-volumes');
    const topic = window.TopicApp?.getSelection?.().topic || state.topic;
    if (!overlay || !container || !topic) return;
    const locale = topic.englishVariant || 'en-US';
    const copy = completeCopy[locale] || completeCopy['en-US'];
    for (const [id, value] of [
      ['topic-match-complete-title', copy.title], ['topic-match-complete-choose', copy.choose],
      ['topic-match-complete-score-label', copy.points], ['topic-match-complete-time-label', copy.time],
      ['topic-match-complete-review', copy.review],
      ['topic-match-complete-score', $('topic-match-final-score')?.textContent || '0'],
      ['topic-match-complete-time', $('topic-match-final-time')?.textContent || '00:00']
    ]) if ($(id)) $(id).textContent = value;
    container.replaceChildren();
    for (const levelId of ['common', 'advanced']) {
      const volumes = topic.levels?.[levelId]?.volumes || [];
      if (!volumes.length) continue;
      const section = document.createElement('section');
      section.className = 'topic-match-complete-group';
      section.dataset.level = levelId;
      const heading = document.createElement('h3');
      heading.textContent = copy[levelId];
      section.appendChild(heading);
      const grid = document.createElement('div');
      grid.className = 'topic-match-complete-grid';
      for (const [index, volume] of volumes.entries()) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'topic-match-complete-volume';
        button.dataset.volume = volume.id;
        button.textContent = volume.label || `Volume ${index + 1}`;
        button.addEventListener('click', () => {
          if (window.TopicApp?.playMatchVolume?.(levelId, volume.id)) hideComplete();
        });
        grid.appendChild(button);
      }
      section.appendChild(grid);
      container.appendChild(section);
    }
    overlay.hidden = false;
    const dialog = overlay.querySelector('[role="dialog"]');
    const firstButton = container.querySelector('button') || $('topic-match-complete-review');
    releaseCompleteFocusTrap = window.EnlKeyboardAccessibility?.trapDialogFocus?.(dialog, {
      initialFocus: firstButton,
      onEscape: hideComplete
    }) || (() => {});
    firstButton?.focus?.({ preventScroll: true });
  }

  function showReview() {
    window.EnglishNextLevelTopicStats?.finalizeRound('match');
    renderReview();

    const grid = $('topic-match-grid');
    if (grid) {
      grid.hidden = true;
      grid.classList.add('is-reviewing');
      grid.setAttribute('aria-hidden', 'true');
    }

    const review = $('topic-match-review');
    if (review) {
      review.hidden = false;
      review.classList.add('visible');
      review.setAttribute('aria-hidden', 'false');

      schedule(() => {
        if (!$('topic-match-complete-overlay')?.hidden) return;
        review.scrollIntoView({
          behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'start'
        });
        review.querySelector('.topic-review-audio')?.focus({ preventScroll: true });
      }, 60);
    }

    showComplete();

  }

  function startRound() {
    clearFeedback();
    state.started = true;
    state.inputLocked = false;
    hideStartOverlay();

    const grid = $('topic-match-grid');
    if (grid) {
      const firstVisibleCard = grid.querySelector('.topic-match-card:not(.is-matched)');
      firstVisibleCard?.focus({ preventScroll: true });
    }
  }

  function cardIsUnavailable(cardElement) {
    return !cardElement ||
      cardElement.disabled ||
      cardElement.classList.contains('is-matched');
  }

  function handleCardClick(cardElement) {
    if (!state.started || state.inputLocked || cardIsUnavailable(cardElement)) return;

    // Cards in the selected course pronounce their visible word when tapped/clicked.
    // Portuguese clue cards stay silent so audio does not reveal the pair.
    if (cardElement.dataset.language !== 'pt') {
      const word = (state.level?.words || []).find((item) => item.id === cardElement.dataset.pairId);
      if (word) playPronunciation(word);
    }

    if (state.firstCard === cardElement) {
      cardElement.classList.remove('is-selected');
      resetSelection();
      return;
    }

    if (!state.firstCard) {
      state.firstCard = cardElement;
      cardElement.classList.add('is-selected');
      return;
    }

    state.secondCard = cardElement;
    cardElement.classList.add('is-selected');
    state.inputLocked = true;

    const isMatch =
      state.firstCard.dataset.pairId === state.secondCard.dataset.pairId &&
      state.firstCard.dataset.language !== state.secondCard.dataset.language;

    if (isMatch) {
      resolveCorrectPair();
    } else {
      resolveWrongPair();
    }
  }

  function resolveWrongPair() {
    const first = state.firstCard;
    const second = state.secondCard;

    showFeedback('Try a different pair', 'wrong');
    first?.classList.add('is-wrong');
    second?.classList.add('is-wrong');

    schedule(() => {
      [first, second].forEach((card) => {
        card?.classList.remove('is-selected', 'is-wrong');
      });
      resetSelection();
      state.inputLocked = false;
    }, 520);
  }

  function resolveCorrectPair() {
    const first = state.firstCard;
    const second = state.secondCard;

    showFeedback('Match found', 'correct');
    first?.classList.add('is-correct');
    second?.classList.add('is-correct');

    schedule(() => {
      [first, second].forEach((card) => {
        if (!card) return;
        card.classList.remove('is-selected', 'is-correct');
        card.classList.add('is-matched');
        card.disabled = true;
        card.setAttribute('aria-hidden', 'true');
        card.tabIndex = -1;
      });

      state.matchedPairs += 1;
      const matched = $('topic-match-count');
      if (matched) matched.textContent = String(state.matchedPairs);

      resetSelection();

      const totalPairs = state.level?.words?.length || 0;
      if (state.matchedPairs >= totalPairs) {
        state.inputLocked = true;
        state.started = false;
        schedule(showReview, 220);
      } else {
        state.inputLocked = false;
      }
    }, 360);
  }

  function prepare({ topic, level }) {
    if (!topic || !level || !Array.isArray(level.words)) {
      console.error('TOPICS Match Pairs: invalid topic or level data.');
      return;
    }

    hideComplete();
    clearPendingTimeouts();
    clearFeedback();
    stopSpeech();
    ensureFeedbackElement();
    state.topic = topic;
    state.level = level;
    const locale = topic.englishVariant || 'en-US';
    const courseName = window.EnglishNextLevelGameContent?.getLocaleName?.(locale) || 'English';
    const copy = window.EnglishNextLevelGameContent?.getTopicGameCopy?.(locale, 'match');
    const navTitle = document.querySelector?.('#topic-match-container .phase2-nav-copy strong');
    const instruction = $('topic-match-instruction');
    const startCopy = $('topic-match-start-overlay')?.querySelector('p');
    const reviewCopy = $('topic-match-review')?.querySelector('.topic-review-success p');
    if (navTitle && copy?.title) navTitle.textContent = copy.title;
    if (instruction && copy?.instruction) instruction.textContent = copy.instruction;
    if (startCopy && copy?.start) startCopy.textContent = copy.start;
    if (reviewCopy && copy?.review) reviewCopy.textContent = copy.review;
    document.querySelectorAll('#topic-match-container .topic-review-variant').forEach((label) => {
      label.textContent = courseName;
    });
    const reviewLanguages = document.querySelectorAll('#topic-match-review .topic-review-column-labels span');
    if (reviewLanguages[0]) reviewLanguages[0].textContent = courseName;
    if (reviewLanguages[1]) {
      reviewLanguages[1].textContent = window.EnglishNextLevelLocalization?.translateText?.('Português', locale) || 'Português';
    }
    state.cards = createDeck(level.words);
    state.firstCard = null;
    state.secondCard = null;
    state.inputLocked = true;
    state.started = false;
    state.matchedPairs = 0;

    updateHeader();
    hideReview();
    renderGrid();
    showStartOverlay();
  }

  function playAgain() {
    if (!state.topic || !state.level) return;
    prepare({ topic: state.topic, level: state.level });
  }

  function returnToPreviousMenu() {
    releaseStartFocusTrap();
    releaseStartFocusTrap = () => {};
    if (typeof window.goBack !== 'function') return;

    const returnFocusTarget = $('topic-match-pairs-btn');
    if (!returnFocusTarget || typeof window.addEventListener !== 'function') {
      window.goBack();
      return;
    }

    let focusRestored = false;
    const restoreFocus = () => {
      if (focusRestored) return;
      if (returnFocusTarget.isConnected === false) return;
      if (typeof returnFocusTarget.getClientRects === 'function' && returnFocusTarget.getClientRects().length === 0) return;

      focusRestored = true;
      window.removeEventListener?.('popstate', restoreFocus);
      returnFocusTarget.focus?.({ preventScroll: true });
    };

    // The browser's popstate handler shows the previous menu before this listener restores focus.
    window.addEventListener('popstate', restoreFocus);
    window.goBack();
    // The legacy navigation fallback changes screens synchronously and has no popstate event.
    restoreFocus();
  }

  function backToTopic() {
    stopSpeech();
    clearPendingTimeouts();

    // Current flow is Topic -> Level -> Game -> Match.
    // Skip the level and game menus to return to the selected topic's Common/Advanced screen.
    if (typeof window.goBack === 'function') {
      window.goBack(2);
    }
  }

  function leaveGame() {
    hideComplete();
    clearPendingTimeouts();
    clearFeedback();
    stopSpeech();
    state.inputLocked = true;
    state.started = false;
    hideStartOverlay();
    hideReview();
    resetSelection();
  }

  $('topic-match-start-btn')?.addEventListener('click', startRound);
  $('topic-match-start-back-btn')?.addEventListener('click', returnToPreviousMenu);
  $('topic-match-play-again')?.addEventListener('click', playAgain);
  $('topic-match-back-topic')?.addEventListener('click', backToTopic);
  $('topic-match-complete-review')?.addEventListener('click', () => {
    hideComplete();
    $('topic-match-review')?.querySelector('.topic-review-audio')?.focus?.({ preventScroll: true });
  });
  $('back-from-topic-match')?.addEventListener('click', returnToPreviousMenu);

  window.TopicMatchPairs = {
    prepare,
    playAgain,
    leaveGame
  };
})();
