// Extra Topics represented by the approved 25-icon catalog.
// Each topic uses the same common/advanced level flow as the existing data.
(() => {
  const topicParts = window.ENL_TOPIC_DATA_PARTS = window.ENL_TOPIC_DATA_PARTS || {};
  const locales = ['es-ES', 'it-IT', 'fr-FR'];

  function makeWord([english, portuguese, spanish, italian, french]) {
    const translations = Object.fromEntries(locales.map((locale, index) => [locale, [spanish, italian, french][index]]));
    return {
      id: english.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      english,
      portuguese,
      accepted: [english.toLowerCase()],
      translations
    };
  }

  function makeLevel(id, words) {
    const label = id === 'common' ? 'Common' : 'Advanced';
    return {
      id,
      label,
      volumeSize: words.length,
      volumes: [{
        id: 'volume-1',
        label: 'Volume 1',
        words: words.map(makeWord)
      }]
    };
  }

  const topics = [
    {
      id: 'animals', title: 'Animals', icon: 'animals',
      description: {
        en: 'Learn common animal names.', pt: 'Aprenda nomes de animais comuns.',
        es: 'Aprende nombres de animales comunes.', it: 'Impara i nomi degli animali più comuni.',
        fr: 'Apprenez les noms des animaux courants.'
      },
      titleTranslations: { es: 'Animales', it: 'Animali', fr: 'Animaux' },
      common: [
        ['dog', 'cachorro', 'perro', 'cane', 'chien'], ['cat', 'gato', 'gato', 'gatto', 'chat'],
        ['bird', 'pássaro', 'ave', 'uccello', 'oiseau'], ['fish', 'peixe', 'pez', 'pesce', 'poisson'],
        ['horse', 'cavalo', 'caballo', 'cavallo', 'cheval']
      ],
      advanced: [
        ['rabbit', 'coelho', 'conejo', 'coniglio', 'lapin'], ['cow', 'vaca', 'vaca', 'mucca', 'vache'],
        ['duck', 'pato', 'pato', 'anatra', 'canard'], ['pig', 'porco', 'cerdo', 'maiale', 'cochon'],
        ['lion', 'leão', 'león', 'leone', 'lion']
      ]
    },
    {
      id: 'colors', title: 'Colors', icon: 'colors',
      description: {
        en: 'Learn the names of everyday colors.', pt: 'Aprenda os nomes das cores do dia a dia.',
        es: 'Aprende los nombres de los colores cotidianos.', it: 'Impara i nomi dei colori di tutti i giorni.',
        fr: 'Apprenez les noms des couleurs du quotidien.'
      },
      titleTranslations: { es: 'Colores', it: 'Colori', fr: 'Couleurs' },
      common: [
        ['red', 'vermelho', 'rojo', 'rosso', 'rouge'], ['blue', 'azul', 'azul', 'blu', 'bleu'],
        ['yellow', 'amarelo', 'amarillo', 'giallo', 'jaune'], ['green', 'verde', 'verde', 'verde', 'vert'],
        ['orange', 'laranja', 'naranja', 'arancione', 'orange']
      ],
      advanced: [
        ['purple', 'roxo', 'morado', 'viola', 'violet'], ['pink', 'rosa', 'rosa', 'rosa', 'rose'],
        ['black', 'preto', 'negro', 'nero', 'noir'], ['white', 'branco', 'blanco', 'bianco', 'blanc'],
        ['brown', 'marrom', 'marrón', 'marrone', 'marron']
      ]
    },
    {
      id: 'natureSeasons', title: 'Nature and Seasons', icon: 'nature-seasons',
      description: {
        en: 'Explore nature and the seasons.', pt: 'Explore a natureza e as estações do ano.',
        es: 'Explora la naturaleza y las estaciones.', it: 'Esplora la natura e le stagioni.',
        fr: 'Explorez la nature et les saisons.'
      },
      titleTranslations: { es: 'Naturaleza y estaciones', it: 'Natura e stagioni', fr: 'Nature et saisons' },
      common: [
        ['tree', 'árvore', 'árbol', 'albero', 'arbre'], ['flower', 'flor', 'flor', 'fiore', 'fleur'],
        ['grass', 'grama', 'césped', 'erba', 'herbe'], ['sun', 'sol', 'sol', 'sole', 'soleil'],
        ['moon', 'lua', 'luna', 'luna', 'lune']
      ],
      advanced: [
        ['cloud', 'nuvem', 'nube', 'nuvola', 'nuage'], ['rain', 'chuva', 'lluvia', 'pioggia', 'pluie'],
        ['snow', 'neve', 'nieve', 'neve', 'neige'], ['spring', 'primavera', 'primavera', 'primavera', 'printemps'],
        ['winter', 'inverno', 'invierno', 'inverno', 'hiver']
      ]
    },
    {
      id: 'numbers', title: 'Numbers', icon: 'numbers',
      description: {
        en: 'Learn number words from one to ten.', pt: 'Aprenda os números de um a dez.',
        es: 'Aprende los números del uno al diez.', it: 'Impara i numeri da uno a dieci.',
        fr: 'Apprenez les nombres de un à dix.'
      },
      titleTranslations: { es: 'Números', it: 'Numeri', fr: 'Nombres' },
      common: [
        ['one', 'um', 'uno', 'uno', 'un'], ['two', 'dois', 'dos', 'due', 'deux'],
        ['three', 'três', 'tres', 'tre', 'trois'], ['four', 'quatro', 'cuatro', 'quattro', 'quatre'],
        ['five', 'cinco', 'cinco', 'cinque', 'cinq']
      ],
      advanced: [
        ['six', 'seis', 'seis', 'sei', 'six'], ['seven', 'sete', 'siete', 'sette', 'sept'],
        ['eight', 'oito', 'ocho', 'otto', 'huit'], ['nine', 'nove', 'nueve', 'nove', 'neuf'],
        ['ten', 'dez', 'diez', 'dieci', 'dix']
      ]
    },
    {
      id: 'familyMembers', title: 'Family Members', icon: 'family-members',
      description: {
        en: 'Learn words for close and extended family.', pt: 'Aprenda palavras para a família próxima e ampliada.',
        es: 'Aprende palabras para la familia cercana y extensa.', it: 'Impara i nomi dei familiari più vicini e lontani.',
        fr: 'Apprenez les mots de la famille proche et élargie.'
      },
      titleTranslations: { es: 'Familia', it: 'Familiari', fr: 'Membres de la famille' },
      common: [
        ['mother', 'mãe', 'madre', 'madre', 'mère'], ['father', 'pai', 'padre', 'padre', 'père'],
        ['sister', 'irmã', 'hermana', 'sorella', 'sœur'], ['brother', 'irmão', 'hermano', 'fratello', 'frère'],
        ['son', 'filho', 'hijo', 'figlio', 'fils']
      ],
      advanced: [
        ['daughter', 'filha', 'hija', 'figlia', 'fille'], ['grandmother', 'avó', 'abuela', 'nonna', 'grand-mère'],
        ['grandfather', 'avô', 'abuelo', 'nonno', 'grand-père'], ['aunt', 'tia', 'tía', 'zia', 'tante'],
        ['uncle', 'tio', 'tío', 'zio', 'oncle']
      ]
    },
    {
      id: 'fruits', title: 'Fruits', icon: 'fruits',
      description: {
        en: 'Learn the names of common fruits.', pt: 'Aprenda os nomes de frutas comuns.',
        es: 'Aprende los nombres de frutas comunes.', it: 'Impara i nomi dei frutti più comuni.',
        fr: 'Apprenez les noms des fruits courants.'
      },
      titleTranslations: { es: 'Frutas', it: 'Frutta', fr: 'Fruits' },
      common: [
        ['apple', 'maçã', 'manzana', 'mela', 'pomme'], ['banana', 'banana', 'plátano', 'banana', 'banane'],
        ['orange', 'laranja', 'naranja', 'arancia', 'orange'], ['grape', 'uva', 'uva', 'uva', 'raisin'],
        ['strawberry', 'morango', 'fresa', 'fragola', 'fraise']
      ],
      advanced: [
        ['watermelon', 'melancia', 'sandía', 'anguria', 'pastèque'], ['pineapple', 'abacaxi', 'piña', 'ananas', 'ananas'],
        ['mango', 'manga', 'mango', 'mango', 'mangue'], ['lemon', 'limão', 'limón', 'limone', 'citron'],
        ['peach', 'pêssego', 'melocotón', 'pesca', 'pêche']
      ]
    },
    {
      id: 'foods', title: 'Foods', icon: 'foods',
      description: {
        en: 'Learn words for everyday food and meals.', pt: 'Aprenda palavras para alimentos e refeições do dia a dia.',
        es: 'Aprende palabras para alimentos y comidas cotidianas.', it: 'Impara parole per cibi e pasti quotidiani.',
        fr: 'Apprenez des mots pour les aliments et repas du quotidien.'
      },
      titleTranslations: { es: 'Comidas', it: 'Cibi', fr: 'Aliments' },
      common: [
        ['bread', 'pão', 'pan', 'pane', 'pain'], ['rice', 'arroz', 'arroz', 'riso', 'riz'],
        ['egg', 'ovo', 'huevo', 'uovo', 'œuf'], ['milk', 'leite', 'leche', 'latte', 'lait'],
        ['cheese', 'queijo', 'queso', 'formaggio', 'fromage']
      ],
      advanced: [
        ['chicken', 'frango', 'pollo', 'pollo', 'poulet'], ['soup', 'sopa', 'sopa', 'zuppa', 'soupe'],
        ['salad', 'salada', 'ensalada', 'insalata', 'salade'], ['pasta', 'macarrão', 'pasta', 'pasta', 'pâtes'],
        ['sandwich', 'sanduíche', 'sándwich', 'panino', 'sandwich']
      ]
    },
    {
      id: 'sports', title: 'Sports', icon: 'sports',
      description: {
        en: 'Learn the names of popular sports and activities.', pt: 'Aprenda nomes de esportes e atividades populares.',
        es: 'Aprende nombres de deportes y actividades populares.', it: 'Impara i nomi degli sport e delle attività più popolari.',
        fr: 'Apprenez les noms des sports et activités populaires.'
      },
      titleTranslations: { es: 'Deportes', it: 'Sport', fr: 'Sports' },
      common: [
        ['soccer', 'futebol', 'fútbol', 'calcio', 'football'], ['basketball', 'basquete', 'baloncesto', 'pallacanestro', 'basket-ball'],
        ['tennis', 'tênis', 'tenis', 'tennis', 'tennis'], ['swimming', 'natação', 'natación', 'nuoto', 'natation'],
        ['running', 'corrida', 'carrera', 'corsa', 'course']
      ],
      advanced: [
        ['volleyball', 'vôlei', 'voleibol', 'pallavolo', 'volley-ball'], ['baseball', 'beisebol', 'béisbol', 'baseball', 'baseball'],
        ['cycling', 'ciclismo', 'ciclismo', 'ciclismo', 'cyclisme'], ['golf', 'golfe', 'golf', 'golf', 'golf'],
        ['hockey', 'hóquei', 'hockey', 'hockey', 'hockey']
      ]
    },
    {
      id: 'professions', title: 'Professions', icon: 'professions',
      description: {
        en: 'Learn the names of common jobs and professions.', pt: 'Aprenda os nomes de profissões comuns.',
        es: 'Aprende nombres de trabajos y profesiones comunes.', it: 'Impara i nomi dei lavori e delle professioni più comuni.',
        fr: 'Apprenez les noms des métiers et professions courants.'
      },
      titleTranslations: { es: 'Profesiones', it: 'Professioni', fr: 'Métiers' },
      common: [
        ['teacher', 'professor', 'maestro', 'insegnante', 'enseignant'], ['doctor', 'médico', 'médico', 'medico', 'médecin'],
        ['nurse', 'enfermeiro', 'enfermero', 'infermiere', 'infirmier'], ['chef', 'cozinheiro', 'cocinero', 'cuoco', 'cuisinier'],
        ['farmer', 'fazendeiro', 'agricultor', 'contadino', 'agriculteur']
      ],
      advanced: [
        ['firefighter', 'bombeiro', 'bombero', 'pompiere', 'pompier'], ['police officer', 'policial', 'policía', 'agente di polizia', 'policier'],
        ['pilot', 'piloto', 'piloto', 'pilota', 'pilote'], ['engineer', 'engenheiro', 'ingeniero', 'ingegnere', 'ingénieur'],
        ['dentist', 'dentista', 'dentista', 'dentista', 'dentiste']
      ]
    },
    {
      id: 'greetings', title: 'Greetings', icon: 'greetings',
      description: {
        en: 'Learn useful greetings and polite phrases.', pt: 'Aprenda cumprimentos e expressões educadas.',
        es: 'Aprende saludos y expresiones de cortesía útiles.', it: 'Impara saluti e formule di cortesia utili.',
        fr: 'Apprenez des salutations et formules de politesse utiles.'
      },
      titleTranslations: { es: 'Saludos', it: 'Saluti', fr: 'Salutations' },
      common: [
        ['hello', 'olá', 'hola', 'ciao', 'bonjour'], ['goodbye', 'tchau', 'adiós', 'arrivederci', 'au revoir'],
        ['good morning', 'bom dia', 'buenos días', 'buongiorno', 'bonjour'], ['please', 'por favor', 'por favor', 'per favore', 's’il vous plaît'],
        ['thank you', 'obrigado', 'gracias', 'grazie', 'merci']
      ],
      advanced: [
        ['good afternoon', 'boa tarde', 'buenas tardes', 'buon pomeriggio', 'bon après-midi'], ['good evening', 'boa noite', 'buenas noches', 'buonasera', 'bonsoir'],
        ['good night', 'boa noite', 'buenas noches', 'buonanotte', 'bonne nuit'], ['you are welcome', 'de nada', 'de nada', 'prego', 'de rien'],
        ['how are you', 'como vai', 'cómo estás', 'come stai', 'comment ça va']
      ]
    },
    {
      id: 'verbs', title: 'Verbs', icon: 'verbs-run-eat-read',
      description: {
        en: 'Learn common action verbs.', pt: 'Aprenda verbos de ação comuns.',
        es: 'Aprende verbos de acción comunes.', it: 'Impara i verbi d’azione più comuni.',
        fr: 'Apprenez des verbes d’action courants.'
      },
      titleTranslations: { es: 'Verbos', it: 'Verbi', fr: 'Verbes' },
      common: [
        ['to go', 'ir', 'ir', 'andare', 'aller'], ['to eat', 'comer', 'comer', 'mangiare', 'manger'],
        ['to run', 'correr', 'correr', 'correre', 'courir'], ['to read', 'ler', 'leer', 'leggere', 'lire'],
        ['to play', 'jogar', 'jugar', 'giocare', 'jouer']
      ],
      advanced: [
        ['to write', 'escrever', 'escribir', 'scrivere', 'écrire'], ['to sleep', 'dormir', 'dormir', 'dormire', 'dormir'],
        ['to walk', 'caminhar', 'caminar', 'camminare', 'marcher'], ['to speak', 'falar', 'hablar', 'parlare', 'parler'],
        ['to drink', 'beber', 'beber', 'bere', 'boire']
      ]
    },
    {
      id: 'clothes', title: 'Clothes', icon: 'clothes',
      description: {
        en: 'Learn the names of everyday clothes and accessories.', pt: 'Aprenda os nomes de roupas e acessórios do dia a dia.',
        es: 'Aprende nombres de ropa y accesorios cotidianos.', it: 'Impara i nomi dei vestiti e accessori di tutti i giorni.',
        fr: 'Apprenez les noms des vêtements et accessoires du quotidien.'
      },
      titleTranslations: { es: 'Ropa', it: 'Abbigliamento', fr: 'Vêtements' },
      common: [
        ['shirt', 'camisa', 'camisa', 'camicia', 'chemise'], ['pants', 'calças', 'pantalones', 'pantaloni', 'pantalon'],
        ['dress', 'vestido', 'vestido', 'vestito', 'robe'], ['shoes', 'sapatos', 'zapatos', 'scarpe', 'chaussures'],
        ['socks', 'meias', 'calcetines', 'calzini', 'chaussettes']
      ],
      advanced: [
        ['skirt', 'saia', 'falda', 'gonna', 'jupe'], ['coat', 'casaco', 'abrigo', 'cappotto', 'manteau'],
        ['hat', 'chapéu', 'sombrero', 'cappello', 'chapeau'], ['jacket', 'jaqueta', 'chaqueta', 'giacca', 'veste'],
        ['belt', 'cinto', 'cinturón', 'cintura', 'ceinture']
      ]
    }
  ];

  for (const topic of topics) {
    const { common, advanced, titleTranslations, description, icon, ...base } = topic;
    topicParts[topic.id] = {
      ...base,
      icon: `images/topics/app-${icon}.png`,
      translations: {
        title: {
          'es-ES': titleTranslations.es,
          'it-IT': titleTranslations.it,
          'fr-FR': titleTranslations.fr
        },
        description: {
          'pt-BR': description.pt,
          'es-ES': description.es,
          'it-IT': description.it,
          'fr-FR': description.fr
        }
      },
      description: description.en,
      englishVariant: 'en-US',
      levels: {
        common: makeLevel('common', common),
        advanced: makeLevel('advanced', advanced)
      }
    };
  }
})();
