// Localized course data used by WORDS and TOPICS. The original English data
// remains the source of truth and is never changed in place.
(function (root) {
    const data = root.ENL_GAME_CONTENT_DATA || {
        terms: {},
        metadata: {},
        verbsPresent: {},
        verbsPast: {}
    };
    const courseNames = Object.freeze({
        'es-ES': 'Español',
        'it-IT': 'Italiano',
        'fr-FR': 'Français'
    });
    const topicTermOverrides = Object.freeze({
        kitchen: {
            sink: { 'es-ES': 'fregadero', 'it-IT': 'lavello', 'fr-FR': 'évier' }
        },
        bathroom: {
            sink: { 'es-ES': 'lavabo', 'it-IT': 'lavandino', 'fr-FR': 'lavabo' }
        }
    });
    const calendarTerms = Object.freeze({
        'es-ES': {
            Monday: 'lunes', Tuesday: 'martes', Wednesday: 'miércoles', Thursday: 'jueves',
            Friday: 'viernes', Saturday: 'sábado', Sunday: 'domingo',
            January: 'enero', February: 'febrero', March: 'marzo', April: 'abril',
            May: 'mayo', June: 'junio', July: 'julio', August: 'agosto',
            September: 'septiembre', October: 'octubre', November: 'noviembre', December: 'diciembre'
        },
        'it-IT': {
            Monday: 'lunedì', Tuesday: 'martedì', Wednesday: 'mercoledì', Thursday: 'giovedì',
            Friday: 'venerdì', Saturday: 'sabato', Sunday: 'domenica',
            January: 'gennaio', February: 'febbraio', March: 'marzo', April: 'aprile',
            May: 'maggio', June: 'giugno', July: 'luglio', August: 'agosto',
            September: 'settembre', October: 'ottobre', November: 'novembre', December: 'dicembre'
        },
        'fr-FR': {
            Monday: 'lundi', Tuesday: 'mardi', Wednesday: 'mercredi', Thursday: 'jeudi',
            Friday: 'vendredi', Saturday: 'samedi', Sunday: 'dimanche',
            January: 'janvier', February: 'février', March: 'mars', April: 'avril',
            May: 'mai', June: 'juin', July: 'juillet', August: 'août',
            September: 'septembre', October: 'octobre', November: 'novembre', December: 'décembre'
        }
    });

    function localizeValue(section, value, locale) {
        const interfaceTranslation = root.EnglishNextLevelLocalization?.translateText?.(value, locale);
        if (interfaceTranslation && interfaceTranslation !== value) return interfaceTranslation;
        return section?.[locale]?.[value] || value;
    }

    function localizeTopic(topic, locale) {
        if (!topic || locale === 'en-US') return topic;
        const translatedTerms = data.terms[locale] || {};
        const levels = Object.fromEntries(Object.entries(topic.levels || {}).map(([levelId, level]) => [
            levelId,
            {
                ...level,
                sourceLabel: level.label,
                label: localizeValue(data.metadata, level.label, locale),
                volumes: (level.volumes || []).map((volume) => ({
                    ...volume,
                    sourceLabel: volume.label,
                    label: localizeValue(data.metadata, volume.label, locale),
                    words: (volume.words || []).map((word) => {
                        const contextualTranslation = topicTermOverrides[topic.id]?.[word.english]?.[locale];
                        const explicitTranslation = word.translations?.[locale];
                        const translatedWord = contextualTranslation || explicitTranslation || translatedTerms[word.english] || word.english;
                        return {
                            ...word,
                            english: translatedWord,
                            accepted: [translatedWord],
                            recognitionAliases: []
                        };
                    })
                }))
            }
        ]));

        return {
            ...topic,
            title: topic.translations?.title?.[locale] || localizeValue(data.metadata, topic.title, locale),
            description: topic.translations?.description?.[locale] || localizeValue(data.metadata, topic.description, locale),
            englishVariant: locale,
            levels
        };
    }

    function localizeVerbSet(items, locale, mode) {
        if (!Array.isArray(items) || locale === 'en-US') return items;
        if (mode === 'calendar') {
            const translatedTerms = calendarTerms[locale] || {};
            return items.map((item) => ({
                ...item,
                english: translatedTerms[item.english] || item.english
            }));
        }
        const present = data.verbsPresent[locale] || {};
        const past = data.verbsPast[locale] || {};
        return items.map((item) => ({
            ...item,
            english: present[item.english] || item.english,
            portuguese: mode === 'past' ? (past[item.english] || item.portuguese) : item.portuguese
        }));
    }

    function getWordGameLabels(locale, mode) {
        if (mode === 'calendar') {
            const labels = {
                'pt-BR': {
                    leftHeading: 'INGLÊS', rightHeading: 'PORTUGUÊS',
                    instruction: 'Combine cada palavra em inglês com seu significado em português, ou selecione uma palavra e seu par com Enter ou Espaço.',
                    startDescription: 'Combine cada palavra em inglês com seu significado em português. Arraste os cartões ou use Enter/Espaço. O cronômetro começa ao iniciar.'
                },
                'es-ES': {
                    leftHeading: 'ESPAÑOL', rightHeading: 'PORTUGUÉS',
                    instruction: 'Relaciona cada palabra en español con su significado en portugués, o selecciona una palabra y su pareja con Intro o Espacio.',
                    startDescription: 'Relaciona cada palabra en español con su significado en portugués. Arrastra las tarjetas o usa Intro/Espacio. El cronómetro empieza al comenzar.'
                },
                'it-IT': {
                    leftHeading: 'ITALIANO', rightHeading: 'PORTOGHESE',
                    instruction: 'Abbina ogni parola italiana al suo significato in portoghese, oppure seleziona una parola e la sua coppia con Invio o Spazio.',
                    startDescription: 'Abbina ogni parola italiana al suo significato in portoghese. Trascina le carte o usa Invio/Spazio. Il cronometro parte quando inizi.'
                },
                'fr-FR': {
                    leftHeading: 'FRANÇAIS', rightHeading: 'PORTUGAIS',
                    instruction: 'Associez chaque mot français à son sens en portugais, ou sélectionnez un mot et sa paire avec Entrée ou Espace.',
                    startDescription: 'Associez chaque mot français à son sens en portugais. Déplacez les cartes ou utilisez Entrée/Espace. Le chronomètre démarre quand vous commencez.'
                }
            };
            return labels[locale] || null;
        }
        const course = courseNames[locale];
        if (!course) return null;
        if (mode === 'past') {
            if (locale === 'es-ES') return {
                leftHeading: 'ESPAÑOL · INFINITIVO', rightHeading: 'ESPAÑOL · PASADO',
                instruction: 'Relaciona cada infinitivo español con su forma en pasado, o selecciona una palabra y su pareja con Intro o Espacio.',
                startDescription: 'Relaciona cada infinitivo español con su forma en pasado. Arrastra las tarjetas o usa Intro/Espacio. El cronómetro empieza al pulsar EMPEZAR.'
            };
            if (locale === 'it-IT') return {
                leftHeading: 'ITALIANO · INFINITO', rightHeading: 'ITALIANO · PASSATO PROSSIMO',
                instruction: 'Abbina ogni infinito italiano alla forma al passato prossimo, oppure seleziona una parola e la sua coppia con Invio o Spazio.',
                startDescription: 'Abbina ogni infinito italiano alla forma al passato prossimo. Trascina le carte o usa Invio/Spazio. Il cronometro parte quando premi INIZIA.'
            };
            return {
                leftHeading: 'FRANÇAIS · INFINITIF', rightHeading: 'FRANÇAIS · PASSÉ COMPOSÉ',
                instruction: 'Associez chaque infinitif français à sa forme au passé composé, ou sélectionnez un mot et sa paire avec Entrée ou Espace.',
                startDescription: 'Associez chaque infinitif français à sa forme au passé composé. Déplacez les cartes ou utilisez Entrée/Espace. Le chronomètre démarre quand vous appuyez sur DÉMARRER.'
            };
        }
        if (locale === 'es-ES') return {
            leftHeading: 'ESPAÑOL', rightHeading: 'PORTUGUÉS',
            instruction: 'Arrastra cada verbo en español hasta su significado en portugués, o selecciona una palabra y su pareja con Intro o Espacio.',
            startDescription: 'Empareja cada verbo en español con su significado en portugués. Arrastra las tarjetas o usa Intro/Espacio. El cronómetro empieza al pulsar EMPEZAR.'
        };
        if (locale === 'it-IT') return {
            leftHeading: 'ITALIANO', rightHeading: 'PORTOGHESE',
            instruction: 'Trascina ogni verbo italiano sul suo significato in portoghese, oppure seleziona una parola e la sua coppia con Invio o Spazio.',
            startDescription: 'Abbina ogni verbo italiano al suo significato in portoghese. Trascina le carte o usa Invio/Spazio. Il cronometro parte quando premi INIZIA.'
        };
        return {
            leftHeading: 'FRANÇAIS', rightHeading: 'PORTUGAIS',
            instruction: 'Faites glisser chaque verbe français vers son sens en portugais, ou sélectionnez un mot et sa paire avec Entrée ou Espace.',
            startDescription: 'Associez chaque verbe français à son sens en portugais. Déplacez les cartes ou utilisez Entrée/Espace. Le chronomètre démarre quand vous appuyez sur DÉMARRER.'
        };
    }

    function getSpeechLabel(text, locale) {
        if (locale === 'es-ES') return 'Escuchar ' + text + ' en español';
        if (locale === 'it-IT') return 'Ascolta ' + text + ' in italiano';
        if (locale === 'fr-FR') return 'Écouter ' + text + ' en français';
        return 'Listen to ' + text + ' in American English';
    }

    function getTopicGameCopy(locale, gameType) {
        const copy = {
            'en-US': {
                match: {
                    title: 'MATCH PAIRS',
                    selection: 'Find the matching English and Portuguese cards',
                    instruction: 'Tap two cards to find each English–Portuguese pair.',
                    start: 'Find every English word and its matching Portuguese card. The timer starts when you press START.',
                    review: 'Review the words from this round and listen to the American English pronunciation.'
                },
                speak: {
                    title: 'SPEAK',
                    selection: 'See the word in Portuguese and say it in English.',
                    instruction: 'Read the Portuguese word and say it in English.',
                    prompt: 'Say it in English',
                    status: 'Tap the microphone and say the word in English.',
                    fallback: 'You can still study the word and listen to the American English pronunciation.',
                    review: 'Review the words and listen to the American English pronunciation.',
                    start: 'Read each Portuguese word, then say or type it in English. The timer starts when you press START.',
                    typeLabel: 'Type the English word',
                    typePrompt: 'Type the English word below.',
                    typeRequired: 'Type the English word first.',
                    settingsPreview: 'Displays a 🔊 button so you can hear the word in American English before speaking.',
                    settingsVoice: 'Controls all American English pronunciation in Speak.'
                }
            },
            'es-ES': {
                match: {
                    title: 'PARES',
                    selection: 'Combina las palabras en español con sus tarjetas en portugués.',
                    instruction: 'Encuentra las parejas de palabras en español y sus tarjetas en portugués.',
                    start: 'Encuentra cada palabra en español y su tarjeta correspondiente en portugués. El cronómetro empieza al pulsar EMPEZAR.',
                    review: 'Repasa las palabras de esta ronda y escucha su pronunciación en español.'
                },
                speak: {
                    title: 'HABLAR',
                    selection: 'Lee una palabra en portugués y di su equivalente en español.',
                    instruction: 'Lee la palabra en portugués y di su equivalente en español.',
                    prompt: 'Dila en español',
                    status: 'Toca el micrófono y di la palabra en español.',
                    fallback: 'Puedes seguir estudiando la palabra y escuchar su pronunciación en español.',
                    review: 'Repasa las palabras y escucha su pronunciación en español.',
                    start: 'Lee cada palabra en portugués y después di o escribe su equivalente en español. El cronómetro empieza al pulsar EMPEZAR.',
                    typeLabel: 'Escribe la palabra en español',
                    typePrompt: 'Escribe la palabra en español abajo.',
                    typeRequired: 'Escribe primero la palabra en español.',
                    settingsPreview: 'Muestra un botón para escuchar la palabra en español antes de hablar.',
                    settingsVoice: 'Controla el volumen de todas las pronunciaciones en español.'
                }
            },
            'it-IT': {
                match: {
                    title: 'ABBINA LE COPPIE',
                    selection: 'Abbina le parole italiane alle rispettive carte in portoghese.',
                    instruction: 'Trova le coppie di parole italiane e le rispettive carte in portoghese.',
                    start: 'Trova ogni parola italiana e la carta corrispondente in portoghese. Il cronometro parte quando premi INIZIA.',
                    review: 'Ripassa le parole di questo turno e ascolta la pronuncia in italiano.'
                },
                speak: {
                    title: 'PARLA',
                    selection: 'Leggi una parola in portoghese e pronuncia il suo equivalente in italiano.',
                    instruction: 'Leggi la parola in portoghese e pronuncia il suo equivalente in italiano.',
                    prompt: 'Pronunciala in italiano',
                    status: 'Tocca il microfono e pronuncia la parola in italiano.',
                    fallback: 'Puoi continuare a studiare la parola e ascoltarne la pronuncia in italiano.',
                    review: 'Ripassa le parole e ascolta la pronuncia in italiano.',
                    start: 'Leggi ogni parola in portoghese, poi pronuncia o scrivi il suo equivalente in italiano. Il cronometro parte quando premi INIZIA.',
                    typeLabel: 'Scrivi la parola in italiano',
                    typePrompt: 'Scrivi la parola in italiano qui sotto.',
                    typeRequired: 'Scrivi prima la parola in italiano.',
                    settingsPreview: 'Mostra un pulsante per ascoltare la parola in italiano prima di pronunciarla.',
                    settingsVoice: 'Regola il volume di tutte le pronunce in italiano.'
                }
            },
            'fr-FR': {
                match: {
                    title: 'ASSOCIER LES PAIRES',
                    selection: 'Associez les mots français à leurs cartes en portugais.',
                    instruction: 'Trouvez les paires de mots en français et leurs cartes en portugais.',
                    start: 'Trouvez chaque mot français et sa carte correspondante en portugais. Le chronomètre démarre quand vous appuyez sur DÉMARRER.',
                    review: 'Révisez les mots de cette manche et écoutez leur prononciation en français.'
                },
                speak: {
                    title: 'PARLER',
                    selection: 'Lisez un mot en portugais et dites son équivalent en français.',
                    instruction: 'Lisez le mot en portugais et dites son équivalent en français.',
                    prompt: 'Dites-le en français',
                    status: 'Touchez le micro et dites le mot en français.',
                    fallback: 'Vous pouvez continuer à étudier le mot et écouter sa prononciation en français.',
                    review: 'Révisez les mots et écoutez leur prononciation en français.',
                    start: 'Lisez chaque mot en portugais, puis dites ou écrivez son équivalent en français. Le chronomètre démarre quand vous appuyez sur DÉMARRER.',
                    typeLabel: 'Écrivez le mot en français',
                    typePrompt: 'Écrivez le mot en français ci-dessous.',
                    typeRequired: 'Écrivez d’abord le mot en français.',
                    settingsPreview: 'Affiche un bouton pour écouter le mot en français avant de le prononcer.',
                    settingsVoice: 'Règle le volume de toutes les prononciations en français.'
                }
            }
        };
        return copy[locale]?.[gameType] || null;
    }

    function getWordGameModeTitle(locale, mode, setNumber) {
        if (locale === 'es-ES') return (mode === 'past' ? 'Pasado simple' : 'Verbos simples') + (setNumber ? ' ' + setNumber : '');
        if (locale === 'it-IT') return (mode === 'past' ? 'Passato prossimo' : 'Verbi semplici') + (setNumber ? ' ' + setNumber : '');
        if (locale === 'fr-FR') return (mode === 'past' ? 'Passé composé' : 'Verbes simples') + (setNumber ? ' ' + setNumber : '');
        return (mode === 'past' ? 'Simple Past' : 'Simple Verbs') + (setNumber ? ' ' + setNumber : '');
    }

    function getReviewCard(card, locale) {
        if (!card || locale === 'en-US') return card;
        const set = root.EnglishNextLevelVocabularyGameModes?.[card.setId];
        const itemId = Number(String(card.id || '').split(':').at(-1));
        if (!set || !Number.isInteger(itemId)) return card;
        const translated = localizeVerbSet(set.data, locale, card.mode)?.find((item) => Number(item.id) === itemId);
        return translated ? { ...card, front: translated.english, back: translated.portuguese } : card;
    }

    function getLocaleName(locale) {
        return courseNames[locale] || 'English';
    }

    function getWordCountLabel(count, locale) {
        const source = Number(count) === 1 ? '1 word' : Number(count) + ' words';
        const translated = root.EnglishNextLevelLocalization?.translateText?.(source, locale) || source;
        return translated.toLocaleUpperCase(locale || 'en-US');
    }

    root.EnglishNextLevelGameContent = Object.freeze({
        localizeTopic,
        localizeVerbSet,
        getWordGameLabels,
        getSpeechLabel,
        getTopicGameCopy,
        getLocaleName,
        getWordCountLabel,
        getWordGameModeTitle,
        getReviewCard,
        translations: data
    });
})(typeof window !== 'undefined' ? window : globalThis);
