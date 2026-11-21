// Picture Memory decks for the twelve child-friendly topic themes.
// Each row is: English word, Portuguese, Spanish, Italian, French.
// Five rounds use six pairs each; the last reuses four earlier words.
(function () {
  const rounds = [6, 6, 6, 6, 6];
  const rawDecks = {
    animals: [
      ['dog', 'cachorro', 'perro', 'cane', 'chien'], ['cat', 'gato', 'gato', 'gatto', 'chat'],
      ['bird', 'pássaro', 'pájaro', 'uccello', 'oiseau'], ['fish', 'peixe', 'pez', 'pesce', 'poisson'],
      ['horse', 'cavalo', 'caballo', 'cavallo', 'cheval'], ['rabbit', 'coelho', 'conejo', 'coniglio', 'lapin'],
      ['cow', 'vaca', 'vaca', 'mucca', 'vache'], ['duck', 'pato', 'pato', 'anatra', 'canard'],
      ['pig', 'porco', 'cerdo', 'maiale', 'cochon'], ['lion', 'leão', 'león', 'leone', 'lion'],
      ['tiger', 'tigre', 'tigre', 'tigre', 'tigre'], ['elephant', 'elefante', 'elefante', 'elefante', 'éléphant'],
      ['monkey', 'macaco', 'mono', 'scimmia', 'singe'], ['bear', 'urso', 'oso', 'orso', 'ours'],
      ['frog', 'sapo', 'rana', 'rana', 'grenouille'], ['turtle', 'tartaruga', 'tortuga', 'tartaruga', 'tortue'],
      ['sheep', 'ovelha', 'oveja', 'pecora', 'mouton'], ['goat', 'cabra', 'cabra', 'capra', 'chèvre'],
      ['chicken', 'galinha', 'gallina', 'gallina', 'poule'], ['mouse', 'rato', 'ratón', 'topo', 'souris'],
      ['snake', 'cobra', 'serpiente', 'serpente', 'serpent'], ['dolphin', 'golfinho', 'delfín', 'delfino', 'dauphin'],
      ['whale', 'baleia', 'ballena', 'balena', 'baleine'], ['penguin', 'pinguim', 'pingüino', 'pinguino', 'manchot'],
      ['giraffe', 'girafa', 'jirafa', 'giraffa', 'girafe'], ['zebra', 'zebra', 'cebra', 'zebra', 'zèbre']
    ],
    colors: [
      ['red', 'vermelho', 'rojo', 'rosso', 'rouge'], ['blue', 'azul', 'azul', 'blu', 'bleu'],
      ['yellow', 'amarelo', 'amarillo', 'giallo', 'jaune'], ['green', 'verde', 'verde', 'verde', 'vert'],
      ['orange', 'laranja', 'naranja', 'arancione', 'orange'], ['purple', 'roxo', 'morado', 'viola', 'violet'],
      ['pink', 'rosa', 'rosa', 'rosa', 'rose'], ['black', 'preto', 'negro', 'nero', 'noir'],
      ['white', 'branco', 'blanco', 'bianco', 'blanc'], ['brown', 'marrom', 'marrón', 'marrone', 'marron'],
      ['gray', 'cinza', 'gris', 'grigio', 'gris'], ['gold', 'dourado', 'dorado', 'oro', 'doré'],
      ['silver', 'prateado', 'plateado', 'argento', 'argenté'], ['violet', 'violeta', 'violeta', 'viola', 'violet'],
      ['indigo', 'índigo', 'índigo', 'indaco', 'indigo'], ['beige', 'bege', 'beige', 'beige', 'beige'],
      ['turquoise', 'turquesa', 'turquesa', 'turchese', 'turquoise'], ['navy blue', 'azul-marinho', 'azul marino', 'blu navy', 'bleu marine'],
      ['light blue', 'azul-claro', 'azul claro', 'azzurro chiaro', 'bleu clair'], ['dark blue', 'azul-escuro', 'azul oscuro', 'blu scuro', 'bleu foncé'],
      ['light green', 'verde-claro', 'verde claro', 'verde chiaro', 'vert clair'], ['dark green', 'verde-escuro', 'verde oscuro', 'verde scuro', 'vert foncé'],
      ['maroon', 'bordô', 'granate', 'bordeaux', 'bordeaux'], ['peach', 'pêssego', 'melocotón', 'pesca', 'pêche'],
      ['cream', 'creme', 'crema', 'crema', 'crème'], ['teal', 'verde-petróleo', 'verde azulado', 'verde petrolio', 'bleu canard']
    ],
    natureSeasons: [
      ['tree', 'árvore', 'árbol', 'albero', 'arbre'], ['flower', 'flor', 'flor', 'fiore', 'fleur'],
      ['grass', 'grama', 'césped', 'erba', 'herbe'], ['sun', 'sol', 'sol', 'sole', 'soleil'],
      ['moon', 'lua', 'luna', 'luna', 'lune'], ['cloud', 'nuvem', 'nube', 'nuvola', 'nuage'],
      ['rain', 'chuva', 'lluvia', 'pioggia', 'pluie'], ['snow', 'neve', 'nieve', 'neve', 'neige'],
      ['wind', 'vento', 'viento', 'vento', 'vent'], ['sky', 'céu', 'cielo', 'cielo', 'ciel'],
      ['star', 'estrela', 'estrella', 'stella', 'étoile'], ['mountain', 'montanha', 'montaña', 'montagna', 'montagne'],
      ['river', 'rio', 'río', 'fiume', 'rivière'], ['sea', 'mar', 'mar', 'mare', 'mer'],
      ['beach', 'praia', 'playa', 'spiaggia', 'plage'], ['leaf', 'folha', 'hoja', 'foglia', 'feuille'],
      ['forest', 'floresta', 'bosque', 'foresta', 'forêt'], ['rainbow', 'arco-íris', 'arcoíris', 'arcobaleno', 'arc-en-ciel'],
      ['spring', 'primavera', 'primavera', 'primavera', 'printemps'], ['summer', 'verão', 'verano', 'estate', 'été'],
      ['fall', 'outono', 'otoño', 'autunno', 'automne'], ['winter', 'inverno', 'invierno', 'inverno', 'hiver'],
      ['rock', 'pedra', 'piedra', 'roccia', 'rocher'], ['plant', 'planta', 'planta', 'pianta', 'plante'],
      ['garden', 'jardim', 'jardín', 'giardino', 'jardin'], ['seed', 'semente', 'semilla', 'seme', 'graine']
    ],
    numbers: [
      ['one', 'um', 'uno', 'uno', 'un'], ['two', 'dois', 'dos', 'due', 'deux'],
      ['three', 'três', 'tres', 'tre', 'trois'], ['four', 'quatro', 'cuatro', 'quattro', 'quatre'],
      ['five', 'cinco', 'cinco', 'cinque', 'cinq'], ['six', 'seis', 'seis', 'sei', 'six'],
      ['seven', 'sete', 'siete', 'sette', 'sept'], ['eight', 'oito', 'ocho', 'otto', 'huit'],
      ['nine', 'nove', 'nueve', 'nove', 'neuf'], ['ten', 'dez', 'diez', 'dieci', 'dix'],
      ['eleven', 'onze', 'once', 'undici', 'onze'], ['twelve', 'doze', 'doce', 'dodici', 'douze'],
      ['thirteen', 'treze', 'trece', 'tredici', 'treize'], ['fourteen', 'quatorze', 'catorce', 'quattordici', 'quatorze'],
      ['fifteen', 'quinze', 'quince', 'quindici', 'quinze'], ['sixteen', 'dezesseis', 'dieciséis', 'sedici', 'seize'],
      ['seventeen', 'dezessete', 'diecisiete', 'diciassette', 'dix-sept'], ['eighteen', 'dezoito', 'dieciocho', 'diciotto', 'dix-huit'],
      ['nineteen', 'dezenove', 'diecinueve', 'diciannove', 'dix-neuf'], ['twenty', 'vinte', 'veinte', 'venti', 'vingt'],
      ['twenty-one', 'vinte e um', 'veintiuno', 'ventuno', 'vingt et un'], ['twenty-two', 'vinte e dois', 'veintidós', 'ventidue', 'vingt-deux'],
      ['twenty-three', 'vinte e três', 'veintitrés', 'ventitré', 'vingt-trois'], ['twenty-four', 'vinte e quatro', 'veinticuatro', 'ventiquattro', 'vingt-quatre'],
      ['twenty-five', 'vinte e cinco', 'veinticinco', 'venticinque', 'vingt-cinq'], ['twenty-six', 'vinte e seis', 'veintiséis', 'ventisei', 'vingt-six']
    ],
    familyMembers: [
      ['mother', 'mãe', 'madre', 'madre', 'mère'], ['father', 'pai', 'padre', 'padre', 'père'],
      ['sister', 'irmã', 'hermana', 'sorella', 'sœur'], ['brother', 'irmão', 'hermano', 'fratello', 'frère'],
      ['baby', 'bebê', 'bebé', 'neonato', 'bébé'], ['grandmother', 'avó', 'abuela', 'nonna', 'grand-mère'],
      ['grandfather', 'avô', 'abuelo', 'nonno', 'grand-père'], ['aunt', 'tia', 'tía', 'zia', 'tante'],
      ['uncle', 'tio', 'tío', 'zio', 'oncle'], ['cousin', 'primo ou prima', 'primo o prima', 'cugino o cugina', 'cousin ou cousine'],
      ['son', 'filho', 'hijo', 'figlio', 'fils'], ['daughter', 'filha', 'hija', 'figlia', 'fille'],
      ['parents', 'pais', 'padres', 'genitori', 'parents'], ['family', 'família', 'familia', 'famiglia', 'famille'],
      ['grandparents', 'avós', 'abuelos', 'nonni', 'grands-parents'], ['grandchild', 'neto ou neta', 'nieto o nieta', 'nipote', 'petit-enfant'],
      ['twins', 'gêmeos', 'gemelos', 'gemelli', 'jumeaux'], ['child', 'criança', 'niño o niña', 'bambino o bambina', 'enfant'],
      ['children', 'crianças', 'niños', 'bambini', 'enfants'], ['mom', 'mamãe', 'mamá', 'mamma', 'maman'],
      ['dad', 'papai', 'papá', 'papà', 'papa'], ['baby sister', 'irmã bebê', 'hermana bebé', 'sorellina', 'petite sœur'],
      ['baby brother', 'irmão bebê', 'hermano bebé', 'fratellino', 'petit frère'], ['big sister', 'irmã mais velha', 'hermana mayor', 'sorella maggiore', 'grande sœur'],
      ['big brother', 'irmão mais velho', 'hermano mayor', 'fratello maggiore', 'grand frère'], ['relative', 'parente', 'pariente', 'parente', 'membre de la famille']
    ],
    fruits: [
      ['apple', 'maçã', 'manzana', 'mela', 'pomme'], ['banana', 'banana', 'plátano', 'banana', 'banane'],
      ['orange', 'laranja', 'naranja', 'arancia', 'orange'], ['grape', 'uva', 'uva', 'uva', 'raisin'],
      ['strawberry', 'morango', 'fresa', 'fragola', 'fraise'], ['watermelon', 'melancia', 'sandía', 'anguria', 'pastèque'],
      ['pineapple', 'abacaxi', 'piña', 'ananas', 'ananas'], ['mango', 'manga', 'mango', 'mango', 'mangue'],
      ['lemon', 'limão', 'limón', 'limone', 'citron'], ['peach', 'pêssego', 'melocotón', 'pesca', 'pêche'],
      ['pear', 'pera', 'pera', 'pera', 'poire'], ['cherry', 'cereja', 'cereza', 'ciliegia', 'cerise'],
      ['blueberry', 'mirtilo', 'arándano', 'mirtillo', 'myrtille'], ['raspberry', 'framboesa', 'frambuesa', 'lampone', 'framboise'],
      ['coconut', 'coco', 'coco', 'cocco', 'noix de coco'], ['kiwi', 'kiwi', 'kiwi', 'kiwi', 'kiwi'],
      ['papaya', 'mamão', 'papaya', 'papaya', 'papaye'], ['melon', 'melão', 'melón', 'melone', 'melon'],
      ['lime', 'lima', 'lima', 'lime', 'citron vert'], ['plum', 'ameixa', 'ciruela', 'prugna', 'prune'],
      ['avocado', 'abacate', 'aguacate', 'avocado', 'avocat'], ['fig', 'figo', 'higo', 'fico', 'figue'],
      ['pomegranate', 'romã', 'granada', 'melagrana', 'grenade'], ['grapefruit', 'toranja', 'pomelo', 'pompelmo', 'pamplemousse'],
      ['apricot', 'damasco', 'albaricoque', 'albicocca', 'abricot'], ['blackberry', 'amora', 'mora', 'mora', 'mûre']
    ],
    foods: [
      ['bread', 'pão', 'pan', 'pane', 'pain'], ['rice', 'arroz', 'arroz', 'riso', 'riz'],
      ['egg', 'ovo', 'huevo', 'uovo', 'œuf'], ['milk', 'leite', 'leche', 'latte', 'lait'],
      ['cheese', 'queijo', 'queso', 'formaggio', 'fromage'], ['chicken', 'frango', 'pollo', 'pollo', 'poulet'],
      ['soup', 'sopa', 'sopa', 'zuppa', 'soupe'], ['salad', 'salada', 'ensalada', 'insalata', 'salade'],
      ['pasta', 'macarrão', 'pasta', 'pasta', 'pâtes'], ['sandwich', 'sanduíche', 'sándwich', 'panino', 'sandwich'],
      ['pizza', 'pizza', 'pizza', 'pizza', 'pizza'], ['hamburger', 'hambúrguer', 'hamburguesa', 'hamburger', 'hamburger'],
      ['fish', 'peixe', 'pescado', 'pesce', 'poisson'], ['potato', 'batata', 'patata', 'patata', 'pomme de terre'],
      ['carrot', 'cenoura', 'zanahoria', 'carota', 'carotte'], ['tomato', 'tomate', 'tomate', 'pomodoro', 'tomate'],
      ['corn', 'milho', 'maíz', 'mais', 'maïs'], ['yogurt', 'iogurte', 'yogur', 'yogurt', 'yaourt'],
      ['cereal', 'cereal', 'cereal', 'cereali', 'céréales'], ['pancake', 'panqueca', 'panqueque', 'pancake', 'crêpe'],
      ['cookie', 'biscoito', 'galleta', 'biscotto', 'biscuit'], ['cake', 'bolo', 'pastel', 'torta', 'gâteau'],
      ['ice cream', 'sorvete', 'helado', 'gelato', 'glace'], ['hot dog', 'cachorro-quente', 'perrito caliente', 'hot dog', 'hot-dog'],
      ['noodles', 'macarrão', 'fideos', 'noodles', 'nouilles'], ['popcorn', 'pipoca', 'palomitas', 'popcorn', 'pop-corn']
    ],
    sports: [
      ['soccer', 'futebol', 'fútbol', 'calcio', 'football'], ['basketball', 'basquete', 'baloncesto', 'pallacanestro', 'basket-ball'],
      ['tennis', 'tênis', 'tenis', 'tennis', 'tennis'], ['swimming', 'natação', 'natación', 'nuoto', 'natation'],
      ['running', 'corrida', 'carrera', 'corsa', 'course'], ['volleyball', 'vôlei', 'voleibol', 'pallavolo', 'volley-ball'],
      ['baseball', 'beisebol', 'béisbol', 'baseball', 'baseball'], ['cycling', 'ciclismo', 'ciclismo', 'ciclismo', 'cyclisme'],
      ['golf', 'golfe', 'golf', 'golf', 'golf'], ['hockey', 'hóquei', 'hockey', 'hockey', 'hockey'],
      ['boxing', 'boxe', 'boxeo', 'pugilato', 'boxe'], ['karate', 'caratê', 'karate', 'karate', 'karaté'],
      ['gymnastics', 'ginástica', 'gimnasia', 'ginnastica', 'gymnastique'], ['skating', 'patinação', 'patinaje', 'pattinaggio', 'patinage'],
      ['skiing', 'esqui', 'esquí', 'sci', 'ski'], ['surfing', 'surfe', 'surf', 'surf', 'surf'],
      ['rowing', 'remo', 'remo', 'canottaggio', 'aviron'], ['bowling', 'boliche', 'bolos', 'bowling', 'bowling'],
      ['dancing', 'dança', 'baile', 'danza', 'danse'], ['jumping rope', 'pular corda', 'saltar la cuerda', 'saltare la corda', 'saut à la corde'],
      ['table tennis', 'tênis de mesa', 'tenis de mesa', 'tennis tavolo', 'tennis de table'], ['badminton', 'badminton', 'bádminton', 'badminton', 'badminton'],
      ['horse riding', 'equitação', 'equitación', 'equitazione', 'équitation'], ['ice hockey', 'hóquei no gelo', 'hockey sobre hielo', 'hockey su ghiaccio', 'hockey sur glace'],
      ['fishing', 'pesca', 'pesca', 'pesca', 'pêche'], ['football', 'futebol americano', 'fútbol americano', 'football americano', 'football américain']
    ],
    professions: [
      ['teacher', 'professor', 'maestro', 'insegnante', 'enseignant'], ['doctor', 'médico', 'médico', 'medico', 'médecin'],
      ['nurse', 'enfermeiro', 'enfermero', 'infermiere', 'infirmier'], ['chef', 'cozinheiro', 'cocinero', 'cuoco', 'cuisinier'],
      ['farmer', 'fazendeiro', 'agricultor', 'contadino', 'agriculteur'], ['firefighter', 'bombeiro', 'bombero', 'pompiere', 'pompier'],
      ['police officer', 'policial', 'policía', 'agente di polizia', 'policier'], ['pilot', 'piloto', 'piloto', 'pilota', 'pilote'],
      ['artist', 'artista', 'artista', 'artista', 'artiste'], ['singer', 'cantor', 'cantante', 'cantante', 'chanteur'],
      ['dancer', 'dançarino', 'bailarín', 'ballerino', 'danseur'], ['driver', 'motorista', 'conductor', 'autista', 'conducteur'],
      ['baker', 'padeiro', 'panadero', 'panettiere', 'boulanger'], ['veterinarian', 'veterinário', 'veterinario', 'veterinario', 'vétérinaire'],
      ['builder', 'construtor', 'constructor', 'costruttore', 'constructeur'], ['astronaut', 'astronauta', 'astronauta', 'astronauta', 'astronaute'],
      ['dentist', 'dentista', 'dentista', 'dentista', 'dentiste'], ['mail carrier', 'carteiro', 'cartero', 'postino', 'facteur'],
      ['lifeguard', 'salva-vidas', 'socorrista', 'bagnino', 'sauveteur'], ['mechanic', 'mecânico', 'mecánico', 'meccanico', 'mécanicien'],
      ['scientist', 'cientista', 'científico', 'scienziato', 'scientifique'], ['coach', 'treinador', 'entrenador', 'allenatore', 'entraîneur'],
      ['shopkeeper', 'lojista', 'tendero', 'negoziante', 'commerçant'], ['photographer', 'fotógrafo', 'fotógrafo', 'fotografo', 'photographe'],
      ['waiter', 'garçom', 'camarero', 'cameriere', 'serveur'], ['hairdresser', 'cabeleireiro', 'peluquero', 'parrucchiere', 'coiffeur']
    ],
    greetings: [
      ['hello', 'olá', 'hola', 'ciao', 'bonjour'], ['hi', 'oi', 'hola', 'ciao', 'salut'],
      ['good morning', 'bom dia', 'buenos días', 'buongiorno', 'bonjour'], ['good afternoon', 'boa tarde', 'buenas tardes', 'buon pomeriggio', 'bon après-midi'],
      ['good evening', 'boa noite', 'buenas noches', 'buonasera', 'bonsoir'], ['good night', 'boa noite', 'buenas noches', 'buonanotte', 'bonne nuit'],
      ['goodbye', 'tchau', 'adiós', 'arrivederci', 'au revoir'], ['bye', 'tchau', 'chao', 'ciao', 'salut'],
      ['see you later', 'até logo', 'hasta luego', 'a più tardi', 'à plus tard'], ['see you soon', 'até breve', 'hasta pronto', 'a presto', 'à bientôt'],
      ['welcome', 'bem-vindo', 'bienvenido', 'benvenuto', 'bienvenue'], ['welcome back', 'bem-vindo de volta', 'bienvenido de nuevo', 'bentornato', 'bon retour'],
      ['please', 'por favor', 'por favor', 'per favore', 's’il vous plaît'], ['thank you', 'obrigado', 'gracias', 'grazie', 'merci'],
      ['thanks', 'valeu', 'gracias', 'grazie', 'merci'], ['you’re welcome', 'de nada', 'de nada', 'prego', 'de rien'],
      ['excuse me', 'com licença', 'disculpe', 'mi scusi', 'excusez-moi'], ['sorry', 'desculpe', 'lo siento', 'mi dispiace', 'désolé'],
      ['how are you?', 'como vai?', '¿cómo estás?', 'come stai?', 'comment ça va ?'], ['I am fine', 'estou bem', 'estoy bien', 'sto bene', 'je vais bien'],
      ['nice to meet you', 'prazer em conhecer', 'encantado de conocerte', 'piacere di conoscerti', 'ravi de vous rencontrer'], ['have a nice day', 'tenha um bom dia', 'que tengas un buen día', 'buona giornata', 'bonne journée'],
      ['take care', 'se cuide', 'cuídate', 'abbi cura di te', 'prends soin de toi'], ['good luck', 'boa sorte', 'buena suerte', 'buona fortuna', 'bonne chance'],
      ['happy birthday', 'feliz aniversário', 'feliz cumpleaños', 'buon compleanno', 'joyeux anniversaire'], ['congratulations', 'parabéns', 'felicidades', 'congratulazioni', 'félicitations']
    ],
    verbs: [
      ['to go', 'ir', 'ir', 'andare', 'aller'], ['to eat', 'comer', 'comer', 'mangiare', 'manger'],
      ['to run', 'correr', 'correr', 'correre', 'courir'], ['to read', 'ler', 'leer', 'leggere', 'lire'],
      ['to play', 'jogar', 'jugar', 'giocare', 'jouer'], ['to write', 'escrever', 'escribir', 'scrivere', 'écrire'],
      ['to sleep', 'dormir', 'dormir', 'dormire', 'dormir'], ['to walk', 'caminhar', 'caminar', 'camminare', 'marcher'],
      ['to speak', 'falar', 'hablar', 'parlare', 'parler'], ['to drink', 'beber', 'beber', 'bere', 'boire'],
      ['to jump', 'pular', 'saltar', 'saltare', 'sauter'], ['to swim', 'nadar', 'nadar', 'nuotare', 'nager'],
      ['to dance', 'dançar', 'bailar', 'ballare', 'danser'], ['to sing', 'cantar', 'cantar', 'cantare', 'chanter'],
      ['to draw', 'desenhar', 'dibujar', 'disegnare', 'dessiner'], ['to clap', 'bater palmas', 'aplaudir', 'battere le mani', 'applaudir'],
      ['to cook', 'cozinhar', 'cocinar', 'cucinare', 'cuisiner'], ['to sit', 'sentar', 'sentarse', 'sedersi', 's’asseoir'],
      ['to stand', 'ficar de pé', 'ponerse de pie', 'stare in piedi', 'se tenir debout'], ['to laugh', 'rir', 'reír', 'ridere', 'rire'],
      ['to cry', 'chorar', 'llorar', 'piangere', 'pleurer'], ['to wave', 'acenar', 'saludar', 'salutare', 'faire signe'],
      ['to wash', 'lavar', 'lavar', 'lavare', 'laver'], ['to brush', 'escovar', 'cepillar', 'spazzolare', 'brosser'],
      ['to kick', 'chutar', 'patear', 'calciare', 'donner un coup de pied'], ['to throw', 'arremessar', 'lanzar', 'lanciare', 'lancer']
    ],
    clothes: [
      ['shirt', 'camisa', 'camisa', 'camicia', 'chemise'], ['pants', 'calças', 'pantalones', 'pantaloni', 'pantalon'],
      ['dress', 'vestido', 'vestido', 'vestito', 'robe'], ['shoes', 'sapatos', 'zapatos', 'scarpe', 'chaussures'],
      ['socks', 'meias', 'calcetines', 'calzini', 'chaussettes'], ['hat', 'chapéu', 'sombrero', 'cappello', 'chapeau'],
      ['coat', 'casaco', 'abrigo', 'cappotto', 'manteau'], ['jacket', 'jaqueta', 'chaqueta', 'giacca', 'veste'],
      ['skirt', 'saia', 'falda', 'gonna', 'jupe'], ['sweater', 'suéter', 'suéter', 'maglione', 'pull'],
      ['shorts', 'shorts', 'pantalones cortos', 'pantaloncini', 'short'], ['boots', 'botas', 'botas', 'stivali', 'bottes'],
      ['sandals', 'sandálias', 'sandalias', 'sandali', 'sandales'], ['scarf', 'cachecol', 'bufanda', 'sciarpa', 'écharpe'],
      ['gloves', 'luvas', 'guantes', 'guanti', 'gants'], ['pajamas', 'pijama', 'pijama', 'pigiama', 'pyjama'],
      ['swimsuit', 'maiô', 'traje de baño', 'costume da bagno', 'maillot de bain'], ['uniform', 'uniforme', 'uniforme', 'uniforme', 'uniforme'],
      ['belt', 'cinto', 'cinturón', 'cintura', 'ceinture'], ['cap', 'boné', 'gorra', 'berretto', 'casquette'],
      ['raincoat', 'capa de chuva', 'impermeable', 'impermeabile', 'imperméable'], ['tie', 'gravata', 'corbata', 'cravatta', 'cravate'],
      ['jeans', 'jeans', 'vaqueros', 'jeans', 'jean'], ['T-shirt', 'camiseta', 'camiseta', 'maglietta', 'tee-shirt'],
      ['leggings', 'legging', 'mallas', 'leggings', 'legging'], ['hoodie', 'moletom com capuz', 'sudadera con capucha', 'felpa con cappuccio', 'sweat à capuche']
    ]
  };

  const topicParts = window.ENL_TOPIC_DATA_PARTS || {};
  const localeKeys = ['en-US', 'pt-BR', 'es-ES', 'it-IT', 'fr-FR'];
  const toId = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const decks = {};

  Object.entries(rawDecks).forEach(([topicId, rows]) => {
    const words = rows.map(([english, portuguese, spanish, italian, french]) => ({
      id: toId(english),
      english,
      portuguese,
      accepted: [english.toLowerCase()],
      translations: { 'es-ES': spanish, 'it-IT': italian, 'fr-FR': french }
    }));
    decks[topicId] = Object.freeze(words.map((word) => Object.freeze(word)));

    // Make the expanded child-friendly Common Volume 1 shared by all Topics games.
    const volume = topicParts[topicId]?.levels?.common?.volumes?.[0];
    if (volume) volume.words = words;
    const commonLevel = topicParts[topicId]?.levels?.common;
    if (commonLevel) commonLevel.volumeSize = words.length;
  });

  window.ENL_PICTURE_MEMORY_DATA = Object.freeze({ rounds, localeKeys, decks });
})();
