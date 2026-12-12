// ============================================
// TOPICS — MENU / SELECTION FLOW
// topic -> level -> volume -> game type
// ============================================

(function () {
  const state = {
    topicId: 'kitchen',
    levelId: 'common',
    volumeId: 'volume-1',
    gameType: null
  };

  const LEVEL_WORDMARK_LOCALES = Object.freeze({
    'en-US': 'en-US',
    'es-ES': 'es-ES',
    'it-IT': 'it-IT',
    'fr-FR': 'fr-FR'
  });


  function renderIcon(element, source, altText = '') {
    if (!element) return;

    if (typeof source === 'string' && /\.(png|jpe?g|webp)$/i.test(source)) {
      element.innerHTML = '';
      const image = document.createElement('img');
      image.className = 'app-topic-icon';
      image.src = source;
      image.alt = altText;
      element.appendChild(image);
      return;
    }

    element.textContent = source || '';
  }

  function renderLevelWordmarks(locale = window.EnglishNextLevelLocalization?.getActiveLocale?.() || 'en-US') {
    const assetLocale = LEVEL_WORDMARK_LOCALES[locale] || 'en-US';
    document.querySelectorAll('[data-level-wordmark]').forEach((image) => {
      const level = image.dataset.levelWordmark;
      const label = level === 'common' ? 'Common' : 'Expert';
      const source = `images/topics/level-wordmarks/${level}-${assetLocale}.png`;
      if (image.getAttribute('src') !== source) image.setAttribute('src', source);
      image.alt = window.EnglishNextLevelLocalization?.translateText?.(label, locale) || label;
    });
  }

  function getTopic() {
    const topic = window.TOPICS_DATA?.[state.topicId] || null;
    const locale = window.EnglishNextLevelLocalization?.getActiveLocale?.() || 'en-US';
    return window.EnglishNextLevelGameContent?.localizeTopic?.(topic, locale) || topic;
  }

  function getLevel() {
    const topic = getTopic();
    return topic?.levels?.[state.levelId] || null;
  }

  function getVolumes() {
    const level = getLevel();
    if (!level) return [];
    if (Array.isArray(level.volumes) && level.volumes.length) return level.volumes;

    // Backward-compatible fallback for any future topic still using one flat word list.
    if (Array.isArray(level.words)) {
      return [{ id: 'volume-1', label: 'Volume 1', words: level.words }];
    }
    return [];
  }

  function getVolume() {
    const volumes = getVolumes();
    return volumes.find((volume) => volume.id === state.volumeId) || volumes[0] || null;
  }

  function getPlayableLevel() {
    const level = getLevel();
    const volume = getVolume();
    if (!level || !volume) return null;
    const locale = window.EnglishNextLevelLocalization?.getActiveLocale?.() || 'en-US';
    const sourceBaseLabel = level.id === 'advanced' ? 'Expert' : (level.sourceLabel || level.label);
    const baseLabel = level.id === 'advanced'
      ? (window.EnglishNextLevelLocalization?.translateText?.('Expert', locale) || 'Expert')
      : level.label;

    return {
      id: level.id,
      levelId: level.id,
      volumeId: volume.id,
      baseLabel,
      sourceBaseLabel,
      volumeLabel: volume.label,
      label: `${baseLabel} · ${volume.label}`,
      wordCount: volume.words.length,
      words: volume.words
    };
  }

  function enforceTopicsGridLayout() {
    const grid = document.getElementById('topics-grid');
    if (!grid) return;

    const width = window.innerWidth || document.documentElement.clientWidth || 1200;
    const columns = width >= 1100 ? 6 : width >= 821 ? 4 : width >= 380 ? 3 : 2;
    const gap = width <= 820 ? '9px' : '14px';

    // Inline !important intentionally wins over legacy layout rules in style.css/topics.css.
    grid.style.setProperty('display', 'grid', 'important');
    grid.style.setProperty('grid-template-columns', `repeat(${columns}, minmax(0, 1fr))`, 'important');
    grid.style.setProperty('grid-auto-flow', 'row', 'important');
    grid.style.setProperty('width', '100%', 'important');
    grid.style.setProperty('max-width', '1120px', 'important');
    grid.style.setProperty('gap', gap, 'important');
    grid.style.setProperty('margin-left', 'auto', 'important');
    grid.style.setProperty('margin-right', 'auto', 'important');

    Array.from(grid.children).forEach((card) => {
      if (!card.classList.contains('topic-card')) return;
      card.style.setProperty('grid-column', 'auto', 'important');
      card.style.setProperty('grid-row', 'auto', 'important');
      card.style.setProperty('grid-area', 'auto', 'important');
      card.style.setProperty('width', '100%', 'important');
      card.style.setProperty('max-width', 'none', 'important');
      card.style.setProperty('min-width', '0', 'important');
      card.style.setProperty('margin', '0', 'important');
    });
  }

  let gridResizeFrame = null;
  function scheduleTopicsGridLayout() {
    if (gridResizeFrame) cancelAnimationFrame(gridResizeFrame);
    gridResizeFrame = requestAnimationFrame(() => {
      gridResizeFrame = null;
      enforceTopicsGridLayout();
    });
  }

  function navigate(screen) {
    if (typeof window.navigateTo === 'function') {
      window.navigateTo(screen);
      return;
    }
    console.error('TOPICS: navigation system is unavailable.');
  }

  function back() {
    if (typeof window.goBack === 'function') window.goBack();
  }

  function syncUserInfo() {
    const wrapper = document.getElementById('topics-user-info');
    const nameEl = document.getElementById('topics-user-name');
    if (!wrapper || !nameEl) return;

    if (window.currentUser && !window.isGuest) {
      const email = window.currentUser.email || '';
      nameEl.textContent = email.split('@')[0] || 'Player';
      wrapper.style.display = 'flex';
    } else if (window.isGuest) {
      nameEl.textContent = 'Guest';
      wrapper.style.display = 'flex';
    } else {
      wrapper.style.display = 'none';
    }
  }

  function renderTopicLevelScreen() {
    const topic = getTopic();
    if (!topic) return;

    const icon = document.getElementById('selected-topic-icon');
    const title = document.getElementById('selected-topic-title');
    const description = document.getElementById('selected-topic-description');
    renderLevelWordmarks();

    renderIcon(icon, topic.icon, '');
    if (title) title.textContent = topic.title;
    if (description) description.textContent = topic.description;

    document.querySelectorAll('[data-topic-level]').forEach((button) => {
      const level = topic.levels?.[button.dataset.topicLevel];
      const badge = button.querySelector('.topic-choice-badge');
      if (!level || !badge) return;
      const volumes = Array.isArray(level.volumes) ? level.volumes : [];
      const totalWords = volumes.reduce((sum, volume) => sum + (volume.words?.length || 0), 0);
      badge.textContent = volumes.length > 1
        ? `${volumes.length} volumes · ${totalWords} words`
        : `${totalWords || level.words?.length || 0} words`;
    });
  }

  function renderVolumeSelector() {
    const container = document.getElementById('topic-volume-grid');
    if (!container) return;

    const volumes = getVolumes();
    container.innerHTML = '';

    volumes.forEach((volume, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `topic-volume-card${volume.id === state.volumeId ? ' active' : ''}`;
      button.dataset.topicVolume = volume.id;
      button.setAttribute('aria-pressed', volume.id === state.volumeId ? 'true' : 'false');
      button.innerHTML = `
        <span class="topic-volume-number">${String(index + 1).padStart(2, '0')}</span>
        <span class="topic-volume-copy">
          <strong>${volume.label}</strong>
          <small>${volume.words.length} ${volume.words.length === 1 ? 'word' : 'words'}</small>
        </span>
      `;
      button.addEventListener('click', () => selectVolume(volume.id));
      container.appendChild(button);
    });
  }

  function renderGameMenu() {
    const topic = getTopic();
    const playableLevel = getPlayableLevel();
    if (!topic || !playableLevel) return;

    const icon = document.getElementById('game-menu-topic-icon');
    const title = document.getElementById('game-menu-topic-title');
    const levelLabel = document.getElementById('game-menu-level-label');
    const volumeTitle = document.getElementById('topic-volume-step-title');
    const message = document.getElementById('topic-phase-message');
    const locale = window.EnglishNextLevelLocalization?.getActiveLocale?.() || 'en-US';

    renderIcon(icon, topic.icon, '');
    if (title) title.textContent = topic.title;
    if (levelLabel) {
      const locale = window.EnglishNextLevelLocalization?.getActiveLocale?.() || 'en-US';
      const wordCount = window.EnglishNextLevelGameContent?.getWordCountLabel?.(playableLevel.wordCount, locale) ||
        `${playableLevel.wordCount} WORDS`;
      levelLabel.textContent = `${playableLevel.baseLabel.toLocaleUpperCase(locale)} · ${playableLevel.volumeLabel.toLocaleUpperCase(locale)} · ${wordCount}`;
    }
    if (volumeTitle) {
      volumeTitle.textContent = playableLevel.sourceBaseLabel === 'Common'
        ? 'Choose a Common Volume'
        : 'Choose an Expert Volume';
    }
    if (message) {
      message.textContent = '';
      message.classList.remove('visible');
    }
    const matchDescription = document.querySelector('[data-topic-game="match"] .topic-choice-description');
    const speakDescription = document.querySelector('[data-topic-game="speak"] .topic-choice-description');
    const memoryDescription = document.querySelector('[data-topic-game="memory"] .topic-choice-description');
    const matchTitle = document.querySelector('[data-topic-game="match"] .topic-choice-title');
    const speakTitle = document.querySelector('[data-topic-game="speak"] .topic-choice-title');
    const memoryTitle = document.querySelector('[data-topic-game="memory"] .topic-choice-title');
    const memoryButton = document.querySelector('[data-topic-game="memory"]');
    const matchCopy = window.EnglishNextLevelGameContent?.getTopicGameCopy?.(locale, 'match');
    const speakCopy = window.EnglishNextLevelGameContent?.getTopicGameCopy?.(locale, 'speak');
    const memoryCopy = window.TopicPictureMemory?.getMenuCopy?.(locale);
    const showMemory = Boolean(window.TopicPictureMemory?.canPlay?.(topic.id, playableLevel.levelId, playableLevel.volumeId));
    if (memoryButton) {
      memoryButton.hidden = !showMemory;
      memoryButton.style.display = showMemory ? '' : 'none';
    }
    if (matchDescription) matchDescription.textContent = matchCopy?.selection || 'Match the English words with their Portuguese cards.';
    if (speakDescription) speakDescription.textContent = speakCopy?.selection || 'Read the Portuguese word and say it in English.';
    if (memoryDescription) memoryDescription.textContent = memoryCopy?.selection || 'Match each illustrated word with its identical card.';
    if (matchTitle) matchTitle.textContent = matchCopy?.title || 'MATCH PAIRS';
    if (speakTitle) speakTitle.textContent = speakCopy?.title || 'SPEAK';
    if (memoryTitle) memoryTitle.textContent = memoryCopy?.title || 'PICTURE MEMORY';

    renderVolumeSelector();
  }

  function selectTopic(topicId) {
    if (!window.TOPICS_DATA?.[topicId]) return;
    state.topicId = topicId;
    state.levelId = 'common';
    state.volumeId = 'volume-1';
    state.gameType = null;
    renderTopicLevelScreen();
    navigate('topicLevel');
  }

  window.addEventListener('enl:locale-change', () => {
    renderTopicLevelScreen();
    renderGameMenu();
  });

  function selectLevel(levelId) {
    const topic = getTopic();
    if (!topic?.levels?.[levelId]) return;
    state.levelId = levelId;
    state.volumeId = getVolumes()[0]?.id || 'volume-1';
    state.gameType = null;
    renderGameMenu();
    navigate('topicGameMenu');
  }

  function selectVolume(volumeId) {
    const volume = getVolumes().find((item) => item.id === volumeId);
    if (!volume) return;
    state.volumeId = volume.id;
    state.gameType = null;
    renderGameMenu();
  }

  function selectGame(gameType) {
    const topic = getTopic();
    const level = getPlayableLevel();
    if (!topic || !level) return;

    state.gameType = gameType;

    const message = document.getElementById('topic-phase-message');
    if (message) {
      message.textContent = '';
      message.classList.remove('visible');
    }

    if (gameType === 'match') {
      if (!window.TopicMatchPairs || typeof window.TopicMatchPairs.prepare !== 'function') {
        console.error('TOPICS: Match Pairs module is unavailable.');
        return;
      }
      navigate('topicMatch');
      window.TopicMatchPairs.prepare({ topic, level });
      return;
    }

    if (gameType === 'speak') {
      if (!window.TopicSpeakGame || typeof window.TopicSpeakGame.prepare !== 'function') {
        console.error('TOPICS: Speak module is unavailable.');
        return;
      }
      navigate('topicSpeak');
      window.TopicSpeakGame.prepare({ topic, level });
      return;
    }

    if (gameType === 'memory') {
      if (!window.TopicPictureMemory || typeof window.TopicPictureMemory.prepare !== 'function' ||
          !window.TopicPictureMemory.canPlay(topic.id, level.levelId, level.volumeId)) {
        console.error('TOPICS: Picture Memory is unavailable for this selection.');
        return;
      }
      navigate('topicMemory');
      window.TopicPictureMemory.prepare({ topic, level });
    }
  }

  document.querySelectorAll('[data-topic-id]').forEach((button) => {
    button.addEventListener('click', () => selectTopic(button.dataset.topicId));
  });

  document.querySelectorAll('[data-topic-level]').forEach((button) => {
    button.addEventListener('click', () => selectLevel(button.dataset.topicLevel));
  });

  document.querySelectorAll('[data-topic-game]').forEach((button) => {
    button.addEventListener('click', () => selectGame(button.dataset.topicGame));
  });

  document.getElementById('back-to-category-from-topics')?.addEventListener('click', back);
  document.getElementById('back-to-topics-from-level')?.addEventListener('click', back);
  document.getElementById('back-to-level-from-game-menu')?.addEventListener('click', back);

  // Lock the Topics menu into the intended responsive card grid.
  enforceTopicsGridLayout();
  window.addEventListener('resize', scheduleTopicsGridLayout);

  // Initialize counts in case the screen is opened by restored browser history.
  renderTopicLevelScreen();

  window.TopicApp = {
    syncUserInfo,
    playMatchVolume(levelId, volumeId) {
      const topic = getTopic();
      const level = topic?.levels?.[levelId];
      if (!level || !Array.isArray(level.volumes) || !level.volumes.some(volume => volume.id === volumeId)) return false;
      state.levelId = levelId;
      state.volumeId = volumeId;
      state.gameType = 'match';
      const playable = getPlayableLevel();
      if (!playable || typeof window.TopicMatchPairs?.prepare !== 'function') return false;
      renderGameMenu();
      window.TopicMatchPairs.prepare({ topic, level: playable });
      return true;
    },
    getSelection() {
      return {
        ...state,
        topic: getTopic(),
        level: getPlayableLevel(),
        baseLevel: getLevel(),
        volume: getVolume()
      };
    }
  };
})();
