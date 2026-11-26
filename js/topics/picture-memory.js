// TOPICS — PICTURE MEMORY
// Progressive rounds with identical illustrated word cards.
(function () {
  const COPY = Object.freeze({
    'en-US': {
      title: 'PICTURE MEMORY', menuTitle: 'PICTURE MEMORY', selection: 'Match each illustrated word with its identical card.',
      topics: 'Topics', round: 'ROUND', of: 'OF', pairs: 'PAIRS', moves: 'MOVES', time: 'TIME', score: 'SCORE',
      instruction: 'Turn over two cards and find the matching pictures.', hidden: 'Hidden card', card: 'Card',
      loading: 'Loading the card illustrations…', imageError: 'Some card illustrations are unavailable or could not load. Please choose another topic or try again later.',
      matched: 'Pair found!', roundComplete: 'Round complete!', finalComplete: 'Amazing memory!',
      next: 'NEXT ROUND', playAgain: 'PLAY AGAIN', back: 'BACK TO TOPIC', progress: 'matched',
      backKids: 'BACK TO KIDS', backKidsAria: 'Back to Kids topics',
      roundLabel: (n, total) => 'Round ' + n + ' of ' + total
    },
    'es-ES': {
      title: 'MEMORIA VISUAL', menuTitle: 'MEMORIA VISUAL', selection: 'Empareja cada palabra ilustrada con su carta idéntica.',
      topics: 'Temas', round: 'RONDA', of: 'DE', pairs: 'PAREJAS', moves: 'MOVIMIENTOS', time: 'TIEMPO', score: 'PUNTOS',
      instruction: 'Voltea dos cartas y encuentra las imágenes iguales.', hidden: 'Carta oculta', card: 'Carta',
      loading: 'Cargando las ilustraciones…', imageError: 'Algunas ilustraciones no están disponibles o no se pudieron cargar. Elige otro tema o inténtalo más tarde.',
      matched: '¡Pareja encontrada!', roundComplete: '¡Ronda completada!', finalComplete: '¡Qué buena memoria!',
      next: 'SIGUIENTE RONDA', playAgain: 'JUGAR DE NUEVO', back: 'VOLVER AL TEMA', progress: 'encontradas',
      backKids: 'VOLVER AL MENÚ INFANTIL', backKidsAria: 'Volver a los temas infantiles',
      roundLabel: (n, total) => 'Ronda ' + n + ' de ' + total
    },
    'it-IT': {
      title: 'MEMORIA VISIVA', menuTitle: 'MEMORIA VISIVA', selection: 'Abbina ogni parola illustrata alla sua carta identica.',
      topics: 'Temi', round: 'TURNO', of: 'DI', pairs: 'COPPIE', moves: 'MOSSE', time: 'TEMPO', score: 'PUNTI',
      instruction: 'Gira due carte e trova le immagini uguali.', hidden: 'Carta coperta', card: 'Carta',
      loading: 'Caricamento delle illustrazioni…', imageError: 'Alcune illustrazioni non sono disponibili o non si sono caricate. Scegli un altro tema o riprova più tardi.',
      matched: 'Coppia trovata!', roundComplete: 'Turno completato!', finalComplete: 'Che memoria!',
      next: 'TURNO SUCCESSIVO', playAgain: 'GIOCA DI NUOVO', back: 'TORNA AL TEMA', progress: 'trovate',
      backKids: 'TORNA AL MENU BAMBINI', backKidsAria: 'Torna ai temi per bambini',
      roundLabel: (n, total) => 'Turno ' + n + ' di ' + total
    },
    'fr-FR': {
      title: 'MÉMOIRE VISUELLE', menuTitle: 'MÉMOIRE VISUELLE', selection: 'Associez chaque mot illustré à sa carte identique.',
      topics: 'Thèmes', round: 'MANCHE', of: 'SUR', pairs: 'PAIRES', moves: 'COUPS', time: 'TEMPS', score: 'POINTS',
      instruction: 'Retournez deux cartes et trouvez les images identiques.', hidden: 'Carte cachée', card: 'Carte',
      loading: 'Chargement des illustrations…', imageError: 'Certaines illustrations sont indisponibles ou n’ont pas pu être chargées. Choisissez un autre thème ou réessayez plus tard.',
      matched: 'Paire trouvée !', roundComplete: 'Manche terminée !', finalComplete: 'Quelle mémoire !',
      next: 'MANCHE SUIVANTE', playAgain: 'REJOUER', back: 'RETOUR AU THÈME', progress: 'trouvées',
      backKids: 'RETOUR AUX THÈMES ENFANTS', backKidsAria: 'Retour aux thèmes pour enfants',
      roundLabel: (n, total) => 'Manche ' + n + ' sur ' + total
    },
    'pt-BR': {
      title: 'JOGO DA MEMÓRIA', menuTitle: 'JOGO DA MEMÓRIA', selection: 'Encontre as duas cartas iguais de cada palavra ilustrada.',
      topics: 'Tópicos', round: 'RODADA', of: 'DE', pairs: 'PARES', moves: 'JOGADAS', time: 'TEMPO', score: 'PONTOS',
      instruction: 'Vire duas cartas e encontre as imagens iguais.', hidden: 'Carta virada para baixo', card: 'Carta',
      loading: 'Carregando as ilustrações das cartas…', imageError: 'Algumas ilustrações não estão disponíveis ou não puderam ser carregadas. Escolha outro tema ou tente novamente mais tarde.',
      matched: 'Par encontrado!', roundComplete: 'Rodada concluída!', finalComplete: 'Sua memória está ótima!',
      next: 'PRÓXIMA RODADA', playAgain: 'JOGAR DE NOVO', back: 'VOLTAR AO TEMA', progress: 'encontrados',
      backKids: 'VOLTAR AOS TEMAS INFANTIS', backKidsAria: 'Voltar aos temas infantis',
      roundLabel: (n, total) => 'Rodada ' + n + ' de ' + total
    }
  });

  const state = {
    topic: null, locale: 'en-US', words: [], roundIndex: 0, roundMatches: 0,
    moves: 0, score: 0, elapsed: 0, first: null, second: null,
    locked: false, started: false, loading: false, loadToken: 0,
    timer: null, flipTimeout: null, returnToKids: false
  };
  let releaseResultFocus = null;

  function $(id) { return document.getElementById(id); }
  function getLocale() {
    return window.EnglishNextLevelLocalization?.getActiveLocale?.() || 'en-US';
  }
  function getCopy(locale) { return COPY[locale] || COPY['en-US']; }
  function localizeWord(word, locale) {
    if (locale === 'pt-BR') return word.portuguese || word.english;
    return word.translations?.[locale] || word.english;
  }
  function formatTime(seconds) {
    return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
  }
  function playSound(type) {
    const audio = window.EnglishNextLevelAudio;
    if (typeof audio?.playSfxFromUserGesture === 'function') {
      audio.playSfxFromUserGesture(type);
      return;
    }
    audio?.playSfx?.(type);
  }
  function shuffle(items) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1));
      [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
  }
  function roundOffset(index) {
    const sizes = window.ENL_PICTURE_MEMORY_DATA?.rounds || [6, 6, 6, 6, 6];
    return sizes.slice(0, index).reduce((sum, count) => sum + count, 0);
  }
  function roundWordsFor(words, index, count) {
    if (!words.length || count > words.length) return [];
    const offset = roundOffset(index);
    return Array.from({ length: count }, (_, i) => words[(offset + i) % words.length]);
  }
  function updateStats() {
    const copy = getCopy(state.locale);
    const rounds = window.ENL_PICTURE_MEMORY_DATA?.rounds || [6, 6, 6, 6, 6];
    const roundCount = rounds[state.roundIndex] || 6;
    if ($('topic-memory-round')) $('topic-memory-round').textContent = copy.roundLabel(state.roundIndex + 1, rounds.length);
    if ($('topic-memory-progress')) $('topic-memory-progress').textContent = state.roundMatches + '/' + roundCount + ' ' + copy.progress;
    if ($('topic-memory-moves')) $('topic-memory-moves').textContent = String(state.moves);
    if ($('topic-memory-time')) $('topic-memory-time').textContent = formatTime(state.elapsed);
    if ($('topic-memory-score')) $('topic-memory-score').textContent = String(state.score);
  }
  function stopTimer() {
    if (state.timer !== null) clearInterval(state.timer);
    state.timer = null;
    state.started = false;
  }
  function setFeedback(message, isError = false) {
    const feedback = $('topic-memory-feedback');
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.toggle('is-error', isError);
  }
  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      let settled = false;
      const finish = (callback, value) => {
        if (settled) return;
        settled = true;
        callback(value);
      };
      image.decoding = 'async';
      image.loading = 'eager';
      image.onload = async () => {
        try {
          if (typeof image.decode === 'function') await image.decode();
          if (!image.naturalWidth || !image.naturalHeight) throw new Error('Picture Memory image is empty: ' + url);
          finish(resolve, image);
        } catch (error) {
          finish(reject, error);
        }
      };
      image.onerror = () => finish(reject, new Error('Picture Memory image failed to load: ' + url));
      image.src = url;
      if (image.complete) {
        if (image.naturalWidth && image.naturalHeight) image.onload();
        else image.onerror();
      }
    });
  }
  async function loadWordImage(topicId, word) {
    let lastError;
    for (const extension of ['webp', 'png']) {
      const url = 'images/picture-memory/' + topicId + '/' + word.id + '.' + extension;
      try {
        return await loadImage(url);
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError || new Error('Picture Memory illustration is unavailable: ' + topicId + '/' + word.id);
  }
  function waitForCardImage(image) {
    return new Promise((resolve, reject) => {
      const decode = () => {
        Promise.resolve(typeof image.decode === 'function' ? image.decode() : undefined)
          .then(() => {
            if (image.naturalWidth && image.naturalHeight) resolve(image);
            else reject(new Error('Picture Memory card image is empty.'));
          }, reject);
      };
      if (image.complete) {
        if (image.naturalWidth && image.naturalHeight) decode();
        else reject(new Error('Picture Memory card image failed to load.'));
        return;
      }
      image.addEventListener('load', decode, { once: true });
      image.addEventListener('error', () => reject(new Error('Picture Memory card image failed to load.')), { once: true });
      // Check again after attaching listeners to avoid missing a fast cache hit.
      if (image.complete) {
        if (image.naturalWidth && image.naturalHeight) decode();
        else reject(new Error('Picture Memory card image failed to load.'));
      }
    });
  }
  function makeCard(word, preloadedImage) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'picture-memory-card';
    button.dataset.pairId = word.id;
    button.setAttribute('aria-label', getCopy(state.locale).hidden);

    const back = document.createElement('span');
    back.className = 'picture-memory-card-back';
    back.setAttribute('aria-hidden', 'true');
    back.textContent = '?';

    const front = document.createElement('span');
    front.className = 'picture-memory-card-front';
    front.setAttribute('aria-hidden', 'true');
    const art = document.createElement('span');
    art.className = 'picture-memory-card-art';
    const image = document.createElement('img');
    image.className = 'picture-memory-card-image';
    image.alt = '';
    image.setAttribute('aria-hidden', 'true');
    image.loading = 'eager';
    image.decoding = 'async';
    image.src = preloadedImage.src;
    art.append(image);
    const label = document.createElement('strong');
    label.className = 'picture-memory-card-word';
    label.textContent = localizeWord(word, state.locale);
    front.append(art, label);
    button.append(back, front);
    button.addEventListener('click', () => flipCard(button, word));
    return { button, image };
  }
  function renderCards(roundWords, loadedImages) {
    const grid = $('topic-picture-memory-grid');
    if (!grid) return [];
    grid.replaceChildren();
    const cards = shuffle(roundWords.flatMap((word) => [{ word }, { word }]));
    grid.dataset.cardCount = String(cards.length);
    const images = [];
    cards.forEach(({ word }) => {
      const card = makeCard(word, loadedImages.get(word.id));
      grid.appendChild(card.button);
      images.push(card.image);
    });
    state.roundMatches = 0;
    state.first = null;
    state.second = null;
    state.locked = false;
    updateStats();
    return images;
  }
  function reveal(card, word) {
    card.classList.add('is-revealed');
    card.setAttribute('aria-label', localizeWord(word, state.locale));
    card.setAttribute('aria-pressed', 'true');
  }
  function hide(card) {
    card.classList.remove('is-revealed', 'is-selected');
    card.setAttribute('aria-label', getCopy(state.locale).hidden);
    card.setAttribute('aria-pressed', 'false');
  }
  function finishRound() {
    const copy = getCopy(state.locale);
    const panel = $('topic-memory-round-result');
    const message = $('topic-memory-result-title');
    const next = $('topic-memory-next');
    const rounds = window.ENL_PICTURE_MEMORY_DATA?.rounds || [6, 6, 6, 6, 6];
    const isFinal = state.roundIndex === rounds.length - 1;
    stopTimer();
    if (message) message.textContent = isFinal ? copy.finalComplete : copy.roundComplete;
    if (next) next.textContent = isFinal ? copy.playAgain : copy.next;
    if (panel) {
      panel.classList.toggle('is-final', isFinal);
      panel.hidden = false;
      const dialog = panel.querySelector?.('.picture-memory-result');
      if (dialog && typeof window.EnlKeyboardAccessibility?.trapDialogFocus === 'function') {
        releaseResultFocus?.();
        releaseResultFocus = window.EnlKeyboardAccessibility.trapDialogFocus(dialog, { initialFocus: next });
      } else {
        next?.focus?.({ preventScroll: true });
      }
    }
    playSound('win');
  }
  function flipCard(card, word) {
    if (!state.started || state.locked || card.disabled || card.classList.contains('is-revealed') || card.classList.contains('is-matched')) return;
    playSound('flip');
    reveal(card, word);
    const volume = (window.EnglishNextLevelAudio?.getVoiceVolume?.() ?? 100) / 100;
    window.EnglishNextLevelSpeech?.speak?.(localizeWord(word, state.locale), { lang: state.locale, volume });
    card.classList.add('is-selected');
    if (!state.first) {
      state.first = card;
      return;
    }

    state.second = card;
    state.locked = true;
    state.moves += 1;
    const firstMatches = state.first.dataset.pairId === state.second.dataset.pairId;
    updateStats();
    if (firstMatches) {
      [state.first, state.second].forEach((item) => {
        item.classList.remove('is-selected');
        item.classList.add('is-matched');
        item.disabled = true;
      });
      state.roundMatches += 1;
      state.score += 100;
      playSound('correct');
      setFeedback(getCopy(state.locale).matched);
      state.first = null;
      state.second = null;
      state.locked = false;
      updateStats();
      const roundCount = (window.ENL_PICTURE_MEMORY_DATA?.rounds || [6, 6, 6, 6, 6])[state.roundIndex] || 6;
      if (state.roundMatches >= roundCount) finishRound();
      return;
    }

    const first = state.first;
    const second = state.second;
    playSound('wrong');
    state.flipTimeout = setTimeout(() => {
      hide(first);
      hide(second);
      setFeedback('');
      state.first = null;
      state.second = null;
      state.locked = false;
      state.flipTimeout = null;
    }, 850);
  }
  async function beginRound(index) {
    releaseResultFocus?.();
    releaseResultFocus = null;
    const rounds = window.ENL_PICTURE_MEMORY_DATA?.rounds || [6, 6, 6, 6, 6];
    const token = ++state.loadToken;
    stopTimer();
    state.loading = true;
    state.roundIndex = index;
    state.roundMatches = 0;
    state.first = null;
    state.second = null;
    state.locked = false;
    if ($('topic-memory-round-result')) $('topic-memory-round-result').hidden = true;
    const grid = $('topic-picture-memory-grid');
    if (grid) {
      grid.replaceChildren();
      grid.dataset.cardCount = '0';
    }
    setFeedback(getCopy(state.locale).loading);
    updateStats();
    const count = rounds[index] || 0;
    const roundWords = roundWordsFor(state.words, index, count);
    try {
      if (!state.topic || roundWords.length !== count || count === 0) throw new Error('Picture Memory round data is incomplete.');
      const loadedPairs = await Promise.all(roundWords.map(async (word) => [word.id, await loadWordImage(state.topic.id, word)]));
      if (token !== state.loadToken) return false;
      const images = renderCards(roundWords, new Map(loadedPairs));
      await Promise.all(images.map(waitForCardImage));
      if (token !== state.loadToken) return false;
      state.loading = false;
      setFeedback('');
      state.timer = setInterval(() => {
        if (!state.started) return;
        state.elapsed += 1;
        updateStats();
      }, 1000);
      state.started = true;
      return true;
    } catch (error) {
      if (token !== state.loadToken) return false;
      state.loading = false;
      stopTimer();
      if (grid) {
        grid.replaceChildren();
        grid.dataset.cardCount = '0';
      }
      setFeedback(getCopy(state.locale).imageError, true);
      return false;
    }
  }
  function prepare({ topic, level, returnToKids = false }) {
    const topicId = topic?.id;
    const deck = window.ENL_PICTURE_MEMORY_DATA?.decks?.[topicId];
    if (!deck || level?.levelId !== 'common' || level?.volumeId !== 'volume-1') return false;
    leaveGame();
    state.topic = topic;
    state.locale = getLocale();
    state.words = deck;
    state.returnToKids = Boolean(returnToKids);
    state.moves = 0;
    state.score = 0;
    state.elapsed = 0;
    const copy = getCopy(state.locale);
    if ($('topic-memory-nav-title')) $('topic-memory-nav-title').textContent = copy.title;
    if ($('topic-memory-nav-subtitle')) $('topic-memory-nav-subtitle').textContent = topic.title || copy.topics;
    if ($('topic-memory-topic-title')) $('topic-memory-topic-title').textContent = topic.title || '';
    if ($('topic-memory-instruction')) $('topic-memory-instruction').textContent = copy.instruction;
    if ($('topic-memory-pairs-label')) $('topic-memory-pairs-label').textContent = copy.pairs;
    if ($('topic-memory-moves-label')) $('topic-memory-moves-label').textContent = copy.moves;
    if ($('topic-memory-time-label')) $('topic-memory-time-label').textContent = copy.time;
    if ($('topic-memory-score-label')) $('topic-memory-score-label').textContent = copy.score;
    if ($('topic-memory-result-round')) $('topic-memory-result-round').textContent = copy.roundComplete;
    if ($('topic-memory-result-back')) $('topic-memory-result-back').textContent = state.returnToKids ? copy.backKids : copy.back;
    $('back-from-topic-memory')?.setAttribute('aria-label', state.returnToKids ? copy.backKidsAria : copy.back);
    if ($('topic-picture-memory-grid')) $('topic-picture-memory-grid').setAttribute('aria-label', copy.selection);
    beginRound(0);
    return true;
  }
  function advanceRound() {
    const rounds = window.ENL_PICTURE_MEMORY_DATA?.rounds || [6, 6, 6, 6, 6];
    const finalPanel = $('topic-memory-round-result');
    if (state.roundIndex >= rounds.length - 1) {
      const topic = state.topic;
      const level = { levelId: 'common', volumeId: 'volume-1', words: state.words };
      prepare({ topic, level, returnToKids: state.returnToKids });
      return;
    }
    beginRound(state.roundIndex + 1);
    if (finalPanel) finalPanel.hidden = true;
  }
  function leaveGame() {
    releaseResultFocus?.();
    releaseResultFocus = null;
    if ($('topic-memory-round-result')) $('topic-memory-round-result').hidden = true;
    window.EnglishNextLevelSpeech?.stop?.();
    state.loadToken += 1;
    state.loading = false;
    stopTimer();
    if (state.flipTimeout) clearTimeout(state.flipTimeout);
    state.flipTimeout = null;
    state.locked = false;
    state.first = null;
    state.second = null;
  }
  function canPlay(topicId, levelId, volumeId) {
    return Boolean(window.ENL_PICTURE_MEMORY_DATA?.decks?.[topicId] && levelId === 'common' && volumeId === 'volume-1');
  }
  function getMenuCopy(locale) {
    const copy = getCopy(locale);
    return { title: copy.menuTitle, selection: copy.selection };
  }

  $('topic-memory-next')?.addEventListener('click', advanceRound);
  $('topic-memory-result-back')?.addEventListener('click', () => window.goBack?.());
  $('back-from-topic-memory')?.addEventListener('click', () => window.goBack?.());
  window.TopicPictureMemory = Object.freeze({
    canPlay, getMenuCopy, prepare, leaveGame, localizeWord,
    getRoundWords(index, topicId) {
      const deck = window.ENL_PICTURE_MEMORY_DATA?.decks?.[topicId] || [];
      const size = (window.ENL_PICTURE_MEMORY_DATA?.rounds || [6, 6, 6, 6, 6])[index] || 0;
      return roundWordsFor(deck, index, size);
    }
  });
})();
