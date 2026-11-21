// KIDS mode: open the Picture Memory game directly from one of the 12 child-friendly topics.
(function () {
  'use strict';

  const TOPIC_IDS = Object.freeze([
    'animals', 'colors', 'natureSeasons', 'numbers', 'familyMembers', 'fruits',
    'foods', 'sports', 'professions', 'greetings', 'verbs', 'clothes'
  ]);

  const grid = document.getElementById('kids-topics-grid');
  if (!grid) return;

  function activeLocale() {
    return window.EnglishNextLevelLocalization?.getActiveLocale?.() || 'en-US';
  }

  function localizeTopic(topic) {
    return window.EnglishNextLevelGameContent?.localizeTopic?.(topic, activeLocale()) || topic;
  }

  function createTopicCard(topic) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'kids-topic-card';
    button.dataset.kidsTopic = topic.id;
    button.setAttribute('aria-label', topic.title);

    const icon = document.createElement('span');
    icon.className = 'kids-topic-card-icon';
    if (typeof topic.icon === 'string' && /\.(png|jpe?g|webp)$/i.test(topic.icon)) {
      const image = document.createElement('img');
      image.src = topic.icon;
      image.alt = '';
      image.loading = 'lazy';
      icon.appendChild(image);
    } else {
      icon.textContent = topic.icon || '🧸';
    }

    const title = document.createElement('span');
    title.className = 'kids-topic-card-title';
    title.textContent = topic.title;
    button.append(icon, title);
    button.addEventListener('click', () => startMemory(topic.id));
    return button;
  }

  function render() {
    grid.replaceChildren();
    TOPIC_IDS.forEach((topicId) => {
      const source = window.TOPICS_DATA?.[topicId];
      if (!source || !window.TopicPictureMemory?.canPlay?.(topicId, 'common', 'volume-1')) return;
      grid.appendChild(createTopicCard(localizeTopic(source)));
    });
  }

  function startMemory(topicId) {
    const source = window.TOPICS_DATA?.[topicId];
    const topic = localizeTopic(source);
    if (!topic || !window.TopicPictureMemory?.canPlay?.(topicId, 'common', 'volume-1')) return;

    const level = topic.levels?.common;
    if (!level) return;

    window.navigateTo?.('topicMemory');
    window.TopicPictureMemory.prepare({
      topic,
      level: { ...level, levelId: 'common', volumeId: 'volume-1' },
      returnToKids: true
    });
  }

  document.getElementById('back-to-category-from-kids')?.addEventListener('click', () => window.goBack?.());
  window.addEventListener('enl:locale-change', render);
  window.KidsMode = Object.freeze({ render, startMemory, topicIds: TOPIC_IDS });
})();
