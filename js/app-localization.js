// Global interface language and speech locale for English Next Level.
(function (root, factory) {
    const api = factory(root);
    if (root && typeof root === 'object') root.EnglishNextLevelLocalization = api;
    if (typeof module === 'object' && module.exports) module.exports = api;
    if (root?.document?.body) api.initialize();
})(typeof window !== 'undefined' ? window : globalThis, (root) => {
    const LOCALES = Object.freeze({
        'en-US': { id: 'en', name: 'English', flagClass: 'us' },
        'es-ES': { id: 'es', name: 'Español', flagClass: 'es' },
        'it-IT': { id: 'it', name: 'Italiano', flagClass: 'it' },
        'fr-FR': { id: 'fr', name: 'Français', flagClass: 'fr' }
    });
    const LANGUAGE_OPTION_LABELS = Object.freeze({
        'en-US': { 'en-US': 'English', 'es-ES': 'Spanish', 'it-IT': 'Italian', 'fr-FR': 'French' },
        'es-ES': { 'en-US': 'Inglés', 'es-ES': 'Español', 'it-IT': 'Italiano', 'fr-FR': 'Francés' },
        'it-IT': { 'en-US': 'Inglese', 'es-ES': 'Spagnolo', 'it-IT': 'Italiano', 'fr-FR': 'Francese' },
        'fr-FR': { 'en-US': 'Anglais', 'es-ES': 'Espagnol', 'it-IT': 'Italien', 'fr-FR': 'Français' }
    });
    const LOCALE_CONTROL_COPY = Object.freeze({
        'en-US': { change: 'Change language', listLabel: 'Language', flags: { us: 'United States flag', es: 'Spain flag', it: 'Italy flag', fr: 'France flag' } },
        'es-ES': { change: 'Cambiar idioma', listLabel: 'Idioma', flags: { us: 'Bandera de Estados Unidos', es: 'Bandera de España', it: 'Bandera de Italia', fr: 'Bandera de Francia' } },
        'it-IT': { change: 'Cambia lingua', listLabel: 'Lingua', flags: { us: 'Bandiera degli Stati Uniti', es: 'Bandiera della Spagna', it: 'Bandiera d’Italia', fr: 'Bandiera della Francia' } },
        'fr-FR': { change: 'Changer de langue', listLabel: 'Langue', flags: { us: 'Drapeau des États-Unis', es: 'Drapeau de l’Espagne', it: 'Drapeau de l’Italie', fr: 'Drapeau de la France' } }
    });
    const BRAND_LABELS = Object.freeze({
        'en-US': ['English', 'Next Level'],
        'es-ES': ['El siguiente nivel', 'del idioma'],
        'it-IT': ['Il prossimo livello', 'della lingua'],
        'fr-FR': ['Le niveau supérieur', 'de la langue']
    });
    const STORAGE_KEY = 'enl-interface-locale';
    const TEXT = Object.create(null);
    const originalText = new WeakMap();
    const translatedText = new WeakMap();
    const originalAttributes = new WeakMap();
    const translatedAttributes = new WeakMap();
    const TRANSLATABLE_ATTRIBUTES = ['aria-label', 'aria-description', 'placeholder', 'title', 'alt'];
    let activeLocale = 'en-US';
    let observer = null;
    let initialized = false;

    function add(source, pt, es, it, fr) {
        TEXT[source] = Object.freeze({ pt, es, it, fr });
    }

    add('Practice. Improve. Succeed.', 'Pratique. Melhore. Evolua.', 'Practica. Mejora. Avanza.', 'Allenati. Migliora. Cresci.', 'Pratiquez. Progressez. Réussissez.');
    add('Sign in to save your progress across activities.', 'Entre para salvar seu progresso nas atividades.', 'Inicia sesión para guardar tu progreso en las actividades.', 'Accedi per salvare i tuoi progressi nelle attività.', 'Connectez-vous pour sauvegarder votre progression.');
    add('LISTEN', 'OUÇA', 'ESCUCHA', 'ASCOLTA', 'ÉCOUTER');
    add('MATCH', 'COMBINE', 'RELACIONA', 'ABBINA', 'ASSOCIER');
    add('SPEAK', 'FALE', 'HABLA', 'PARLA', 'PARLER');
    add('Account access', 'Acesso à conta', 'Acceso a la cuenta', 'Accesso all’account', 'Accès au compte');
    add('Login', 'Entrar', 'Iniciar sesión', 'Accedi', 'Connexion');
    add('Register', 'Criar conta', 'Registrarse', 'Registrati', 'Créer un compte');
    add('Email', 'E-mail', 'Correo electrónico', 'E-mail', 'E-mail');
    add('Password', 'Senha', 'Contraseña', 'Parola d’accesso', 'Mot de passe');
    add('Password (minimum 6 characters)', 'Senha (mínimo de 6 caracteres)', 'Contraseña (mínimo 6 caracteres)', 'Parola d’accesso (almeno 6 caratteri)', 'Mot de passe (6 caractères minimum)');
    add('Your name', 'Seu nome', 'Tu nombre', 'Il tuo nome', 'Votre nom');
    add('Forgot password?', 'Esqueceu a senha?', '¿Olvidaste tu contraseña?', 'Hai dimenticato la parola d’accesso?', 'Mot de passe oublié ?');
    add('Create account', 'Criar conta', 'Crear cuenta', 'Crea account', 'Créer un compte');
    add('Reset your password', 'Redefina sua senha', 'Restablece tu contraseña', 'Reimposta la parola d’accesso', 'Réinitialisez votre mot de passe');
    add('Enter the email address connected to your English Next Level account.', 'Digite o e-mail associado à sua conta do ENL.', 'Escribe el correo asociado a tu cuenta de ENL.', 'Inserisci l’e-mail associata al tuo account ENL.', 'Saisissez l’e-mail associé à votre compte ENL.');
    add('Account email', 'E-mail da conta', 'Correo de la cuenta', 'E-mail dell’account', 'E-mail du compte');
    add('Send reset link', 'Enviar link de redefinição', 'Enviar enlace de restablecimiento', 'Invia il link di reimpostazione', 'Envoyer le lien de réinitialisation');
    add('Listen', 'Ouça', 'Escucha', 'Ascolta', 'Écouter');
    add('Match', 'Combine', 'Relaciona', 'Abbina', 'Associer');
    add('Practice pronunciation with confidence.', 'Pratique a pronúncia com confiança.', 'Practica la pronunciación con confianza.', 'Esercitati nella pronuncia con sicurezza.', 'Entraînez-vous à prononcer avec confiance.');
    add('VOCABULARY MATCH', 'COMBINAÇÃO DE VOCABULÁRIO', 'EMPAREJAR VOCABULARIO', 'ABBINAMENTO VOCABOLARIO', 'ASSOCIATION DE VOCABULAIRE');
    add('VOCABULARY REVIEW', 'REVISÃO DE VOCABULÁRIO', 'REPASO DE VOCABULARIO', 'RIPASSO DEL VOCABOLARIO', 'RÉVISION DU VOCABULAIRE');
    add('Simple Verbs', 'Verbos simples', 'Verbos simples', 'Verbi semplici', 'Verbes simples');
    add('Simple Verbs Past Tense', 'Verbos simples no passado', 'Verbos simples en pasado', 'Verbi semplici al passato', 'Verbes simples au passé');
    add('Days of the Week', 'Dias da semana', 'Días de la semana', 'Giorni della settimana', 'Jours de la semaine');
    add('Months', 'Meses', 'Meses', 'Mesi', 'Mois');
    add('Animals', 'Animais', 'Animales', 'Animali', 'Animaux');
    add('Colors', 'Cores', 'Colores', 'Colori', 'Couleurs');
    add('Nature and Seasons', 'Natureza e estações', 'Naturaleza y estaciones', 'Natura e stagioni', 'Nature et saisons');
    add('Numbers', 'Números', 'Números', 'Numeri', 'Nombres');
    add('Family Members', 'Membros da família', 'Familia', 'Familiari', 'Membres de la famille');
    add('Fruits', 'Frutas', 'Frutas', 'Frutta', 'Fruits');
    add('Foods', 'Comidas', 'Comidas', 'Cibi', 'Aliments');
    add('Sports', 'Esportes', 'Deportes', 'Sport', 'Sports');
    add('Professions', 'Profissões', 'Profesiones', 'Professioni', 'Métiers');
    add('Greetings', 'Cumprimentos', 'Saludos', 'Saluti', 'Salutations');
    add('Verbs', 'Verbos', 'Verbos', 'Verbi', 'Verbes');
    add('Clothes', 'Roupas', 'Ropa', 'Abbigliamento', 'Vêtements');
    add('100 words · 10 games', '100 palavras · 10 jogos', '100 palabras · 10 juegos', '100 parole · 10 giochi', '100 mots · 10 jeux');
    add('7 words', '7 palavras', '7 palabras', '7 parole', '7 mots');
    add('12 words', '12 palavras', '12 palabras', '12 parole', '12 mots');
    add('Spaced Review', 'Revisão espaçada', 'Repaso espaciado', 'Ripasso dilazionato', 'Révision espacée');
    add('due', 'pendentes', 'pendientes', 'da fare', 'à réviser');
    add('ENGLISH', 'INGLÊS', 'INGLÉS', 'INGLESE', 'ANGLAIS');
    add('PORTUGUÊS', 'PORTUGUÊS', 'PORTUGUÉS', 'PORTOGHESE', 'PORTUGAIS');
    add('“English Next Level”', '“Idioma no próximo nível”', '«El siguiente nivel del idioma»', '«Il prossimo livello della lingua»', '« Le niveau supérieur de la langue »');
    add('English Next Level', 'Idioma no próximo nível', 'El siguiente nivel del idioma', 'Il prossimo livello della lingua', 'Le niveau supérieur de la langue');
    add('Choose a topic', 'Escolha um tema', 'Elige un tema', 'Scegli un argomento', 'Choisissez un thème');
    add('Choose a Level', 'Escolha um nível', 'Elige un nivel', 'Scegli un livello', 'Choisissez un niveau');
    add('TOPIC', 'TEMA', 'TEMA', 'ARGOMENTO', 'THÈME');
    add('PLAY', 'JOGAR', 'JUGAR', 'GIOCA', 'JOUER');
    add('Topics', 'Temas', 'Temas', 'Argomenti', 'Thèmes');
    add('REVIEW', 'REVISÃO', 'REPASO', 'RIPASSO', 'RÉVISION');
    add('Find every English word and its matching Portuguese card. The timer starts when you press START.', 'Encontre cada palavra em inglês e seu cartão correspondente em português. O tempo começa ao iniciar.', 'Encuentra cada palabra en inglés y su tarjeta correspondiente en portugués. El cronómetro empieza al comenzar.', 'Trova ogni parola inglese e la carta portoghese corrispondente. Il cronometro parte quando inizi.', 'Trouvez chaque mot anglais et la carte portugaise correspondante. Le chronomètre démarre au lancement.');
    add('Word', 'Palavra', 'Palabra', 'Parola', 'Mot');
    add('CHECK', 'VERIFICAR', 'COMPROBAR', 'VERIFICA', 'VÉRIFIER');
    add('SHOW ANSWER', 'MOSTRAR RESPOSTA', 'MOSTRAR RESPUESTA', 'MOSTRA RISPOSTA', 'AFFICHER LA RÉPONSE');
    add('Controls correct, wrong and completion sounds.', 'Controla os sons de acerto, erro e conclusão.', 'Controla los sonidos de acierto, error y finalización.', 'Regola i suoni di risposta corretta, errore e completamento.', 'Règle les sons de réussite, d’erreur et de fin.');
    add('Multiplier', 'Multiplicador', 'Multiplicador', 'Moltiplicatore', 'Multiplicateur');
    add('Lives', 'Vidas', 'Vidas', 'Vite', 'Vies');
    add('Eagle stage', 'Fase da águia', 'Fase del águila', 'Fase dell’aquila', 'Étape de l’aigle');
    add('Match Pairs', 'Combine os pares', 'Emparejar', 'Abbina le coppie', 'Associer les paires');
    add('Home', 'Início', 'Inicio', 'Pagina iniziale', 'Accueil');
    add('Password', 'Senha', 'Contraseña', 'Parola d’accesso', 'Mot de passe');
    add('ENL - English Next Level', 'ENL - Idioma no próximo nível', 'ENL - El siguiente nivel del idioma', 'ENL - Il prossimo livello della lingua', 'ENL - Le niveau supérieur de la langue');
    add('Back to login', 'Voltar para entrar', 'Volver al inicio de sesión', 'Torna all’accesso', 'Retour à la connexion');
    add('The reset message is sent by Firebase. If you do not see it, check your spam folder.', 'A mensagem de redefinição é enviada pelo Firebase. Se não a encontrar, confira a pasta de spam.', 'Firebase envía el mensaje de restablecimiento. Si no lo ves, revisa la carpeta de spam.', 'Il messaggio di reimpostazione viene inviato da Firebase. Se non lo trovi, controlla lo spam.', 'Firebase envoie le message de réinitialisation. S’il n’apparaît pas, vérifiez les courriers indésirables.');
    add('Verify your email', 'Verifique seu e-mail', 'Verifica tu correo', 'Verifica la tua e-mail', 'Vérifiez votre e-mail');
    add('We sent a verification link to', 'Enviamos um link de verificação para', 'Enviamos un enlace de verificación a', 'Abbiamo inviato un link di verifica a', 'Nous avons envoyé un lien de vérification à');
    add('Open the email, tap the verification link, then return here. Check your spam folder if you do not see it.', 'Abra o e-mail, toque no link de verificação e volte aqui. Confira o spam se não encontrar a mensagem.', 'Abre el correo, pulsa el enlace de verificación y vuelve aquí. Revisa el spam si no lo ves.', 'Apri l’e-mail, tocca il link di verifica e torna qui. Controlla lo spam se non trovi il messaggio.', 'Ouvrez l’e-mail, cliquez sur le lien de vérification puis revenez ici. Vérifiez les courriers indésirables.');
    add("I've verified — Continue", 'Já verifiquei — Continuar', 'Ya lo verifiqué — Continuar', 'Ho verificato — Continua', 'J’ai vérifié — Continuer');
    add('Resend verification email', 'Reenviar e-mail de verificação', 'Reenviar correo de verificación', 'Invia di nuovo l’e-mail di verifica', 'Renvoyer l’e-mail de vérification');
    add('Use another account', 'Usar outra conta', 'Usar otra cuenta', 'Usa un altro account', 'Utiliser un autre compte');
    add('or', 'ou', 'o', 'oppure', 'ou');
    add('Continue as Guest', 'Continuar como visitante', 'Continuar como invitado', 'Continua come ospite', 'Continuer en tant qu’invité');
    add('Based on the ebook', 'Baseado no e-book', 'Basado en el ebook', 'Basato sull’e-book', 'Inspiré de l’e-book');
    add('by Mylena Machado', 'de Mylena Machado', 'de Mylena Machado', 'di Mylena Machado', 'de Mylena Machado');
    add('Open audio settings', 'Abrir configurações de áudio', 'Abrir ajustes de audio', 'Apri le impostazioni audio', 'Ouvrir les paramètres audio');
    add('Open profile and progress', 'Abrir perfil e progresso', 'Abrir perfil y progreso', 'Apri profilo e progressi', 'Ouvrir le profil et la progression');
    add('Sign out', 'Sair', 'Cerrar sesión', 'Esci', 'Déconnexion');
    add('Open Numbers', 'Abrir Números', 'Abrir Números', 'Apri Numeri', 'Ouvrir les nombres');
    add('Open Words', 'Abrir Palavras', 'Abrir Palabras', 'Apri Parole', 'Ouvrir les mots');
    add('Open Topics', 'Abrir Temas', 'Abrir Temas', 'Apri Argomenti', 'Ouvrir les thèmes');
    add('Open Kids', 'Abrir Infantil', 'Abrir Infantil', 'Apri Bambini', 'Ouvrir Enfants');
    add('NUMBERS', 'NÚMEROS', 'NÚMEROS', 'NUMERI', 'NOMBRES');
    add('WORDS', 'PALAVRAS', 'PALABRAS', 'PAROLE', 'MOTS');
    add('TOPICS', 'TEMAS', 'TEMAS', 'ARGOMENTI', 'THÈMES');
    add('KIDS', 'INFANTIL', 'INFANTIL', 'BAMBINI', 'ENFANTS');
    add('Choose your path', 'Escolha seu caminho', 'Elige tu camino', 'Scegli il tuo percorso', 'Choisissez votre parcours');
    add('Practice your way', 'Pratique do seu jeito', 'Practica a tu manera', 'Esercitati a modo tuo', 'Entraînez-vous à votre façon');
    add('Practice modes', 'Modos de prática', 'Modos de práctica', 'Modalità di pratica', 'Modes de pratique');
    add('Picture Memory with fun topics for children.', 'Jogo da memória com temas divertidos para crianças.', 'Memoria visual con temas divertidos para niños.', 'Gioco della memoria con temi divertenti per bambini.', 'Jeu de mémoire avec des thèmes amusants pour les enfants.');
    add('Choose a theme to play Picture Memory.', 'Escolha um tema para jogar memória.', 'Elige un tema para jugar a la memoria visual.', 'Scegli un tema per giocare al gioco della memoria.', 'Choisissez un thème pour jouer au jeu de mémoire.');
    add('Kids topics', 'Temas infantis', 'Temas infantiles', 'Temi per bambini', 'Thèmes pour enfants');
    add('Practice numbers and pronunciation.', 'Pratique números e pronúncia.', 'Practica números y pronunciación.', 'Esercitati con numeri e pronuncia.', 'Entraînez-vous aux nombres et à la prononciation.');
    add('Expand your vocabulary and listening skills.', 'Amplie seu vocabulário e sua compreensão oral.', 'Amplía tu vocabulario y comprensión auditiva.', 'Amplia il vocabolario e la comprensione orale.', 'Enrichissez votre vocabulaire et votre compréhension orale.');
    add('Learn with topics and real-life vocabulary.', 'Aprenda com temas e vocabulário do dia a dia.', 'Aprende con temas y vocabulario cotidiano.', 'Impara con argomenti e vocaboli di uso quotidiano.', 'Apprenez avec des thèmes et du vocabulaire de la vie courante.');
    add('Settings', 'Configurações', 'Ajustes', 'Impostazioni', 'Paramètres');
    add('Language', 'Idioma', 'Idioma', 'Lingua', 'Langue');
    add('Choose a language', 'Escolha um idioma', 'Elige un idioma', 'Scegli una lingua', 'Choisissez une langue');
    add('AUDIO', 'ÁUDIO', 'AUDIO', 'AUDIO', 'AUDIO');
    add('SFX volume', 'Volume dos efeitos', 'Volumen de efectos', 'Volume effetti', 'Volume des effets');
    add('Controls correct, wrong and completion sounds in every game.', 'Controla os sons de acerto, erro e conclusão em todos os jogos.', 'Controla los sonidos de acierto, error y finalización de todos los juegos.', 'Regola i suoni di risposta corretta, errore e completamento in tutti i giochi.', 'Règle les sons de réussite, d’erreur et de fin dans tous les jeux.');
    add('Sound effects volume', 'Volume dos efeitos sonoros', 'Volumen de efectos de sonido', 'Volume degli effetti sonori', 'Volume des effets sonores');
    add('Voice volume', 'Volume da voz', 'Volumen de voz', 'Volume della voce', 'Volume de la voix');
    add('Controls English pronunciation in every game.', 'Controla o volume das falas em todos os jogos.', 'Controla el volumen de la voz en todos los juegos.', 'Regola il volume della voce in tutti i giochi.', 'Règle le volume de la voix dans tous les jeux.');
    add('Speech speed', 'Velocidade da fala', 'Velocidad del habla', 'Velocità del parlato', 'Vitesse de la voix');
    add('Controls speech playback in every game.', 'Controla o volume da fala em todos os jogos.', 'Controla el volumen de la voz en todos los juegos.', 'Regola il volume della voce in tutti i giochi.', 'Règle le volume de la voix dans tous les jeux.');
    add('Adjusts speech speed in every game. Changes apply to the next audio clip.', 'Ajusta a velocidade da fala em todos os jogos. A mudança vale para o próximo áudio.', 'Ajusta la velocidad del habla en todos los juegos. El cambio se aplica al próximo audio.', 'Regola la velocità del parlato in tutti i giochi. La modifica vale dal prossimo audio.', 'Règle la vitesse de la voix dans tous les jeux. Le changement s’applique au prochain audio.');
    add('Hear the pronunciation in the selected language.', 'Ouça a pronúncia no idioma selecionado.', 'Escucha la pronunciación en el idioma seleccionado.', 'Ascolta la pronuncia nella lingua selezionata.', 'Écoutez la prononciation dans la langue sélectionnée.');
    add('English speech speed', 'Velocidade da fala', 'Velocidad del habla', 'Velocità del parlato', 'Vitesse de la voix');
    add('Adjusts English pronunciation in every game. Changes apply to the next audio clip.', 'Ajusta a pronúncia falada em todos os jogos. A mudança vale para o próximo áudio.', 'Ajusta la pronunciación hablada en todos los juegos. El cambio se aplica al próximo audio.', 'Regola la pronuncia parlata in tutti i giochi. La modifica vale dal prossimo audio.', 'Règle la prononciation dans tous les jeux. Le changement s’applique au prochain audio.');
    add('Choose a game', 'Escolha um jogo', 'Elige un juego', 'Scegli un gioco', 'Choisissez un jeu');
    add('Choose a Game', 'Escolha um jogo', 'Elige un juego', 'Scegli un gioco', 'Choisissez un jeu');
    add('Choose a Word Game', 'Escolha um jogo de palavras', 'Elige un juego de palabras', 'Scegli un gioco di parole', 'Choisissez un jeu de mots');
    add('Build vocabulary by matching English forms and meanings.', 'Amplie seu vocabulário relacionando palavras em inglês e seus significados.', 'Amplía tu vocabulario relacionando palabras en inglés con su significado.', 'Arricchisci il vocabolario abbinando parole inglesi e significati.', 'Enrichissez votre vocabulaire en associant les mots anglais à leur sens.');
    add('Choose a set', 'Escolha uma lista', 'Elige una lista', 'Scegli un gruppo', 'Choisissez une série');
    add('Choose a range and train listening, recognition and pronunciation.', 'Escolha um intervalo e pratique compreensão oral, reconhecimento e pronúncia.', 'Elige un rango y practica comprensión auditiva, reconocimiento y pronunciación.', 'Scegli un intervallo e allena ascolto, riconoscimento e pronuncia.', 'Choisissez une plage et entraînez l’écoute, la reconnaissance et la prononciation.');
    add('NUMBER PRACTICE', 'PRÁTICA DE NÚMEROS', 'PRÁCTICA DE NÚMEROS', 'ESERCIZI CON I NUMERI', 'EXERCICES SUR LES NOMBRES');
    add('Choose a level', 'Escolha um nível', 'Elige un nivel', 'Scegli un livello', 'Choisissez un niveau');
    add('Choose Your Game', 'Escolha seu jogo', 'Elige tu juego', 'Scegli il tuo gioco', 'Choisissez votre jeu');
    add('Choose how you want to practice.', 'Escolha como quer praticar.', 'Elige cómo quieres practicar.', 'Scegli come vuoi esercitarti.', 'Choisissez votre mode d’entraînement.');
    add('Select a range and train listening, recognition and pronunciation.', 'Selecione um intervalo e pratique compreensão oral, reconhecimento e pronúncia.', 'Selecciona un rango y practica comprensión auditiva, reconocimiento y pronunciación.', 'Seleziona un intervallo e allena ascolto, riconoscimento e pronuncia.', 'Sélectionnez une plage et entraînez l’écoute, la reconnaissance et la prononciation.');
    add('Numbers 1-10', 'Números de 1 a 10', 'Números del 1 al 10', 'Numeri da 1 a 10', 'Nombres de 1 à 10');
    add('Numbers 1–10', 'Números de 1 a 10', 'Números del 1 al 10', 'Numeri da 1 a 10', 'Nombres de 1 à 10');
    add('Numbers 11-20', 'Números de 11 a 20', 'Números del 11 al 20', 'Numeri da 11 a 20', 'Nombres de 11 à 20');
    add('Numbers 11–20', 'Números de 11 a 20', 'Números del 11 al 20', 'Numeri da 11 a 20', 'Nombres de 11 à 20');
    add('Two-Digit Numbers', 'Números de dois dígitos', 'Números de dos cifras', 'Numeri a due cifre', 'Nombres à deux chiffres');
    add('Three-Digit Numbers', 'Números de três dígitos', 'Números de tres cifras', 'Numeri a tre cifre', 'Nombres à trois chiffres');
    add('Four-Digit Numbers', 'Números de quatro dígitos', 'Números de cuatro cifras', 'Numeri a quattro cifre', 'Nombres à quatre chiffres');
    add('one, two, three...', 'um, dois, três...', 'uno, dos, tres...', 'uno, due, tre...', 'un, deux, trois…');
    add('eleven, twelve...', 'onze, doze...', 'once, doce...', 'undici, dodici...', 'onze, douze…');
    add('twenty, thirty, forty...', 'vinte, trinta, quarenta...', 'veinte, treinta, cuarenta...', 'venti, trenta, quaranta...', 'vingt, trente, quarante…');
    add('twenty-one, thirty-two...', 'vinte e um, trinta e dois...', 'veintiuno, treinta y dos...', 'ventuno, trentadue...', 'vingt et un, trente-deux…');
    add('one hundred, two hundred...', 'cem, duzentos...', 'cien, doscientos...', 'cento, duecento...', 'cent, deux cents…');
    add('one hundred one, two hundred thirty...', 'cento e um, duzentos e trinta...', 'ciento uno, doscientos treinta...', 'centouno, duecentotrenta...', 'cent un, deux cent trente…');
    add('one thousand, two thousand...', 'mil, dois mil...', 'mil, dos mil...', 'mille, duemila...', 'mille, deux mille…');
    add('one thousand one, five thousand two hundred...', 'mil e um, cinco mil e duzentos...', 'mil uno, cinco mil doscientos...', 'milleuno, cinquemiladuecento...', 'mille un, cinq mille deux cents…');
    add('Tens', 'Dezenas', 'Decenas', 'Decine', 'Dizaines');
    add('Hundreds', 'Centenas', 'Centenas', 'Centinaia', 'Centaines');
    add('Thousands', 'Milhares', 'Millares', 'Migliaia', 'Milliers');
    add('Mixed Advanced', 'Mistura avançada', 'Mezcla avanzada', 'Misto avanzato', 'Mélange avancé');
    add('Easy', 'Fácil', 'Fácil', 'Facile', 'Facile');
    add('Medium', 'Médio', 'Medio', 'Intermedio', 'Moyen');
    add('Hard', 'Difícil', 'Difícil', 'Difficile', 'Difficile');
    add('Expert', 'Especialista', 'Experto', 'Esperto', 'Expert');
    add('Best:', 'Recorde:', 'Récord:', 'Record:', 'Record :');
    add('MIX', 'MISTO', 'MEZCLA', 'MISTO', 'MIXTE');
    add('20s', '20–90', '20–90', '20–90', '20–90');
    add('1K', '1 mil', '1 mil', '1 mila', '1 000');
    add('Best points', 'Melhor pontuação', 'Mejor puntuación', 'Miglior punteggio', 'Meilleur score');
    add('Best time', 'Melhor tempo', 'Mejor tiempo', 'Miglior tempo', 'Meilleur temps');
    add('Simple Past', 'Passado simples', 'Pasado simple', 'Passato prossimo', 'Passé composé');
    add('Common', 'Comum', 'Común', 'Comune', 'Courant');
    add('Advanced', 'Avançado', 'Avanzado', 'Avanzato', 'Avancé');
    add('Volume 1', 'Volume 1', 'Volumen 1', 'Volume 1', 'Volume 1');
    add('Volume 2', 'Volume 2', 'Volumen 2', 'Volume 2', 'Volume 2');
    add('From the ebook', 'Do e-book', 'Del ebook', 'Dall’e-book', 'Extrait de l’e-book');
    add('100 essential verbs in English', '100 verbos essenciais em inglês', '100 verbos esenciales en inglés', '100 verbi essenziali in inglese', '100 verbes essentiels en anglais');
    add('100 essential verbs in the past', '100 verbos essenciais no passado', '100 verbos esenciales en pasado', '100 verbi essenziali al passato', '100 verbes essentiels au passé');
    add('PRESENT', 'PRESENTE', 'PRESENTE', 'PRESENTE', 'PRÉSENT');
    add('PAST TENSE', 'TEMPO PASSADO', 'PASADO', 'PASSATO', 'PASSÉ');
    add('SIMPLE VERBS', 'VERBOS SIMPLES', 'VERBOS SIMPLES', 'VERBI SEMPLICI', 'VERBES SIMPLES');
    add('SIMPLE VERBS PAST TENSE', 'VERBOS SIMPLES NO PASSADO', 'VERBOS SIMPLES EN PASADO', 'VERBI SEMPLICI AL PASSATO', 'VERBES SIMPLES AU PASSÉ');
    add('SIMPLE PRESENT', 'PRESENTE SIMPLES', 'PRESENTE SIMPLE', 'PRESENTE SEMPLICE', 'PRÉSENT SIMPLE');
    add('SIMPLE PAST', 'PASSADO SIMPLES', 'PASADO SIMPLE', 'PASSATO SEMPLICE', 'PASSÉ SIMPLE');
    add('Everyday verbs', 'Verbos do dia a dia', 'Verbos cotidianos', 'Verbi di uso quotidiano', 'Verbes du quotidien');
    add('Common verbs', 'Verbos comuns', 'Verbos comunes', 'Verbi comuni', 'Verbes courants');
    add('Core verbs', 'Verbos essenciais', 'Verbos esenciales', 'Verbi fondamentali', 'Verbes essentiels');
    add('Regular Verbs', 'Verbos regulares', 'Verbos regulares', 'Verbi regolari', 'Verbes réguliers');
    add('Irregular Verbs', 'Verbos irregulares', 'Verbos irregulares', 'Verbi irregolari', 'Verbes irréguliers');
    add('Basic -ed', 'Passado regular', 'Pasado regular', 'Passato regolare', 'Passé régulier');
    add('Final -e', 'Terminação em -e', 'Terminación en -e', 'Termina in -e', 'Terminaison en -e');
    add('Consonant + y', 'Consoante + i grego', 'Consonante + i griega', 'Consonante + i greca', 'Consonne + i grec');
    add('Double Consonant', 'Consoante dupla', 'Consonante doble', 'Doppia consonante', 'Consonne double');
    add('Core Set 1', 'Lista essencial 1', 'Lista esencial 1', 'Gruppo essenziale 1', 'Série essentielle 1');
    add('Core Set 2', 'Lista essencial 2', 'Lista esencial 2', 'Gruppo essenziale 2', 'Série essentielle 2');
    add('Core Set 3', 'Lista essencial 3', 'Lista esencial 3', 'Gruppo essenziale 3', 'Série essentielle 3');
    add('Core Set 4', 'Lista essencial 4', 'Lista esencial 4', 'Gruppo essenziale 4', 'Série essentielle 4');
    add('VOCABULARY PRACTICE', 'PRÁTICA DE VOCABULÁRIO', 'PRÁCTICA DE VOCABULARIO', 'ESERCIZI DI VOCABOLARIO', 'EXERCICES DE VOCABULAIRE');
    add('SPACED REVIEW', 'REVISÃO ESPAÇADA', 'REPASO ESPACIADO', 'RIPASSO DILAZIONATO', 'RÉVISION ESPACÉE');
    add('SMART PRACTICE', 'PRÁTICA INTELIGENTE', 'PRÁCTICA INTELIGENTE', 'ESERCIZIO INTELLIGENTE', 'ENTRAÎNEMENT INTELLIGENT');
    add('Review words at the right time', 'Revise as palavras no momento certo', 'Repasa las palabras en el momento adecuado', 'Ripassa le parole al momento giusto', 'Révisez les mots au bon moment');
    add('Quick review', 'Revisão rápida', 'Repaso rápido', 'Ripasso rapido', 'Révision rapide');
    add('Show answer', 'Mostrar resposta', 'Mostrar respuesta', 'Mostra risposta', 'Afficher la réponse');
    add('Again', 'De novo', 'Otra vez', 'Ancora', 'Encore');
    add('Hard', 'Difícil', 'Difícil', 'Difficile', 'Difficile');
    add('Good', 'Bom', 'Bien', 'Bene', 'Bien');
    add('Easy', 'Fácil', 'Fácil', 'Facile', 'Facile');
    add('Words order', 'Ordem das palavras', 'Orden de las palabras', 'Ordine delle parole', 'Ordre des mots');
    add('Word order', 'Ordem das palavras', 'Orden de las palabras', 'Ordine delle parole', 'Ordre des mots');
    add('In order', 'Em ordem', 'En orden', 'In ordine', 'Dans l’ordre');
    add('Shuffled', 'Embaralhado', 'Mezclado', 'Mescolato', 'Mélangé');
    add('Ready?', 'Pronto?', '¿Listo?', 'Pronto?', 'Prêt ?');
    add('START', 'INICIAR', 'EMPEZAR', 'INIZIA', 'DÉMARRER');
    add('START GAME', 'INICIAR JOGO', 'EMPEZAR JUEGO', 'INIZIA GIOCO', 'LANCER LE JEU');
    add('Press START to begin', 'Pressione INICIAR para começar', 'Pulsa EMPEZAR para comenzar', 'Premi INIZIA per cominciare', 'Appuyez sur DÉMARRER pour commencer');
    add('Match all the pairs as fast as you can. The timer starts when you press START.', 'Combine todos os pares o mais rápido que puder. O tempo começa ao tocar em INICIAR.', 'Relaciona todos los pares lo más rápido posible. El cronómetro empieza al pulsar EMPEZAR.', 'Abbina tutte le coppie più velocemente possibile. Il cronometro parte quando premi INIZIA.', 'Associez toutes les paires le plus vite possible. Le chronomètre démarre en appuyant sur DÉMARRER.');
    add('Match each present verb with its simple past form. Drag cards or use Enter/Space. The timer starts when you press START.', 'Combine cada verbo no presente com sua forma no passado. Arraste os cartões ou use Enter/Espaço. O tempo começa ao iniciar.', 'Relaciona cada verbo en presente con su forma en pasado. Arrastra las tarjetas o usa Enter/Espacio. El cronómetro empieza al comenzar.', 'Abbina ogni verbo al presente alla sua forma al passato. Trascina le carte o usa Invio/Spazio. Il cronometro parte all’avvio.', 'Associez chaque verbe au présent à sa forme au passé. Faites glisser les cartes ou utilisez Entrée/Espace. Le chronomètre démarre au lancement.');
    add('Match each English verb with its Portuguese meaning. Drag cards or use Enter/Space. The timer starts when you press START.', 'Combine cada verbo em inglês com seu significado em português. Arraste os cartões ou use Enter/Espaço. O tempo começa ao iniciar.', 'Relaciona cada verbo en inglés con su significado en portugués. Arrastra las tarjetas o usa Enter/Espacio. El cronómetro empieza al comenzar.', 'Abbina ogni verbo inglese al suo significato in portoghese. Trascina le carte o usa Invio/Spazio. Il cronometro parte all’avvio.', 'Associez chaque verbe anglais à son sens en portugais. Faites glisser les cartes ou utilisez Entrée/Espace. Le chronomètre démarre au lancement.');
    add('Drag each English verb to its matching meaning.', 'Arraste cada verbo em inglês até seu significado.', 'Arrastra cada verbo en inglés hasta su significado.', 'Trascina ogni verbo inglese sul significato corrispondente.', 'Faites glisser chaque verbe anglais vers son sens.');
    add('Drag each present verb to its simple past form, or select a word and its match with Enter or Space.', 'Arraste cada verbo no presente até sua forma no passado ou selecione o par com Enter ou Espaço.', 'Arrastra cada verbo en presente hasta su forma en pasado o selecciona el par con Enter o Espacio.', 'Trascina ogni verbo al presente sulla forma al passato o seleziona la coppia con Invio o Spazio.', 'Faites glisser chaque verbe au présent vers sa forme au passé ou sélectionnez la paire avec Entrée ou Espace.');
    add('Drag each English verb to its Portuguese meaning, or select a word and its match with Enter or Space.', 'Arraste cada verbo em inglês até seu significado em português ou selecione o par com Enter ou Espaço.', 'Arrastra cada verbo en inglés hasta su significado en portugués o selecciona el par con Enter o Espacio.', 'Trascina ogni verbo inglese sul significato in portoghese o seleziona la coppia con Invio o Spazio.', 'Faites glisser chaque verbe anglais vers son sens en portugais ou sélectionnez la paire avec Entrée ou Espace.');
    add('SPANISH', 'ESPANHOL', 'ESPAÑOL', 'SPAGNOLO', 'ESPAGNOL');
    add('ITALIAN', 'ITALIANO', 'ITALIANO', 'ITALIANO', 'ITALIEN');
    add('FRENCH', 'FRANCÊS', 'FRANCÉS', 'FRANCESE', 'FRANÇAIS');
    add('PORTUGUESE', 'PORTUGUÊS', 'PORTUGUÉS', 'PORTOGHESE', 'PORTUGAIS');
    add('SPANISH INFINITIVE', 'INFINITIVO EM ESPANHOL', 'INFINITIVO', 'INFINITO SPAGNOLO', 'INFINITIF ESPAGNOL');
    add('ITALIAN INFINITIVE', 'INFINITIVO EM ITALIANO', 'INFINITIVO ITALIANO', 'INFINITO', 'INFINITIF ITALIEN');
    add('FRENCH INFINITIVE', 'INFINITIVO EM FRANCÊS', 'INFINITIVO FRANCÉS', 'INFINITO FRANCESE', 'INFINITIF');
    add('SPANISH PAST', 'PASSADO EM ESPANHOL', 'PASADO', 'PASSATO SPAGNOLO', 'PASSÉ ESPAGNOL');
    add('ITALIAN PAST', 'PASSADO EM ITALIANO', 'PASADO ITALIANO', 'PASSATO', 'PASSÉ ITALIEN');
    add('FRENCH PAST', 'PASSADO EM FRANCÊS', 'PASADO FRANCÉS', 'PASSATO FRANCESE', 'PASSÉ');
    add('Drag each Spanish verb to its Portuguese meaning, or select a word and its match with Enter or Space.', 'Arraste cada verbo em espanhol até seu significado em português ou selecione o par com Enter ou Espaço.', 'Arrastra cada verbo en español hasta su significado en portugués o selecciona el par con Enter o Espacio.', 'Trascina ogni verbo spagnolo sul significato in portoghese o seleziona la coppia con Invio o Spazio.', 'Faites glisser chaque verbe espagnol vers son sens en portugais ou sélectionnez la paire avec Entrée ou Espace.');
    add('Drag each Italian verb to its Portuguese meaning, or select a word and its match with Enter or Space.', 'Arraste cada verbo em italiano até seu significado em português ou selecione o par com Enter ou Espaço.', 'Arrastra cada verbo en italiano hasta su significado en portugués o selecciona el par con Enter o Espacio.', 'Trascina ogni verbo italiano sul significato in portoghese o seleziona la coppia con Invio o Spazio.', 'Faites glisser chaque verbe italien vers son sens en portugais ou sélectionnez la paire avec Entrée ou Espace.');
    add('Drag each French verb to its Portuguese meaning, or select a word and its match with Enter or Space.', 'Arraste cada verbo em francês até seu significado em português ou selecione o par com Enter ou Espaço.', 'Arrastra cada verbo en francés hasta su significado en portugués o selecciona el par con Enter o Espacio.', 'Trascina ogni verbo francese sul significato in portoghese o seleziona la coppia con Invio o Spazio.', 'Faites glisser chaque verbe français vers son sens en portugais ou sélectionnez la paire avec Entrée ou Espace.');
    add('Match each Spanish verb with its Portuguese meaning. Drag cards or use Enter/Space. The timer starts when you press START.', 'Combine cada verbo em espanhol com seu significado em português. Arraste os cartões ou use Enter/Espaço. O tempo começa ao iniciar.', 'Relaciona cada verbo en español con su significado en portugués. Arrastra las tarjetas o usa Enter/Espacio. El cronómetro empieza al comenzar.', 'Abbina ogni verbo spagnolo al suo significato in portoghese. Trascina le carte o usa Invio/Spazio. Il cronometro parte all’avvio.', 'Associez chaque verbe espagnol à son sens en portugais. Faites glisser les cartes ou utilisez Entrée/Espace. Le chronomètre démarre au lancement.');
    add('Match each Italian verb with its Portuguese meaning. Drag cards or use Enter/Space. The timer starts when you press START.', 'Combine cada verbo em italiano com seu significado em português. Arraste os cartões ou use Enter/Espaço. O tempo começa ao iniciar.', 'Relaciona cada verbo en italiano con su significado en portugués. Arrastra las tarjetas o usa Enter/Espacio. El cronómetro empieza al comenzar.', 'Abbina ogni verbo italiano al suo significato in portoghese. Trascina le carte o usa Invio/Spazio. Il cronometro parte all’avvio.', 'Associez chaque verbe italien à son sens en portugais. Faites glisser les cartes ou utilisez Entrée/Espace. Le chronomètre démarre au lancement.');
    add('Match each French verb with its Portuguese meaning. Drag cards or use Enter/Space. The timer starts when you press START.', 'Combine cada verbo em francês com seu significado em português. Arraste os cartões ou use Enter/Espaço. O tempo começa ao iniciar.', 'Relaciona cada verbo en francés con su significado en portugués. Arrastra las tarjetas o usa Enter/Espacio. El cronómetro empieza al comenzar.', 'Abbina ogni verbo francese al suo significato in portoghese. Trascina le carte o usa Invio/Spazio. Il cronometro parte all’avvio.', 'Associez chaque verbe français à son sens en portugais. Faites glisser les cartes ou utilisez Entrée/Espace. Le chronomètre démarre au lancement.');
    add('Match each Spanish infinitive with its past form, or select a word and its match with Enter or Space.', 'Combine cada infinitivo em espanhol com sua forma no passado ou selecione o par com Enter ou Espaço.', 'Relaciona cada infinitivo español con su forma en pasado o selecciona el par con Enter o Espacio.', 'Abbina ogni infinito spagnolo alla sua forma al passato o seleziona la coppia con Invio o Spazio.', 'Associez chaque infinitif espagnol à sa forme au passé ou sélectionnez la paire avec Entrée ou Espace.');
    add('Match each Italian infinitive with its past form, or select a word and its match with Enter or Space.', 'Combine cada infinitivo em italiano com sua forma no passado ou selecione o par com Enter ou Espaço.', 'Relaciona cada infinitivo italiano con su forma en pasado o selecciona el par con Enter o Espacio.', 'Abbina ogni infinito italiano alla sua forma al passato o seleziona la coppia con Invio o Spazio.', 'Associez chaque infinitif italien à sa forme au passé ou sélectionnez la paire avec Entrée ou Espace.');
    add('Match each French infinitive with its past form, or select a word and its match with Enter or Space.', 'Combine cada infinitivo em francês com sua forma no passado ou selecione o par com Enter ou Espaço.', 'Relaciona cada infinitivo francés con su forma en pasado o selecciona el par con Enter o Espacio.', 'Abbina ogni infinito francese alla sua forma al passato o seleziona la coppia con Invio o Spazio.', 'Associez chaque infinitif français à sa forme au passé ou sélectionnez la paire avec Entrée ou Espace.');
    add('Match each Spanish infinitive with its past form. Drag cards or use Enter/Space. The timer starts when you press START.', 'Combine cada infinitivo em espanhol com sua forma no passado. Arraste os cartões ou use Enter/Espaço. O tempo começa ao iniciar.', 'Relaciona cada infinitivo español con su forma en pasado. Arrastra las tarjetas o usa Enter/Espacio. El cronómetro empieza al comenzar.', 'Abbina ogni infinito spagnolo alla sua forma al passato. Trascina le carte o usa Invio/Spazio. Il cronometro parte all’avvio.', 'Associez chaque infinitif espagnol à sa forme au passé. Faites glisser les cartes ou utilisez Entrée/Espace. Le chronomètre démarre au lancement.');
    add('Match each Italian infinitive with its past form. Drag cards or use Enter/Space. The timer starts when you press START.', 'Combine cada infinitivo em italiano com sua forma no passado. Arraste os cartões ou use Enter/Espaço. O tempo começa ao iniciar.', 'Relaciona cada infinitivo italiano con su forma en pasado. Arrastra las tarjetas o usa Enter/Espacio. El cronómetro empieza al comenzar.', 'Abbina ogni infinito italiano alla sua forma al passato. Trascina le carte o usa Invio/Spazio. Il cronometro parte all’avvio.', 'Associez chaque infinitif italien à sa forme au passé. Faites glisser les cartes ou utilisez Entrée/Espace. Le chronomètre démarre au lancement.');
    add('Match each French infinitive with its past form. Drag cards or use Enter/Space. The timer starts when you press START.', 'Combine cada infinitivo em francês com sua forma no passado. Arraste os cartões ou use Enter/Espaço. O tempo começa ao iniciar.', 'Relaciona cada infinitivo francés con su forma en pasado. Arrastra las tarjetas o usa Enter/Espacio. El cronómetro empieza al comenzar.', 'Abbina ogni infinito francese alla sua forma al passato. Trascina le carte o usa Invio/Spazio. Il cronometro parte all’avvio.', 'Associez chaque infinitif français à sa forme au passé. Faites glisser les cartes ou utilisez Entrée/Espace. Le chronomètre démarre au lancement.');
    add('Read each Portuguese word, then say or type it in Spanish. The timer starts when you press START.', 'Leia cada palavra em português e fale ou digite em espanhol. O tempo começa ao iniciar.', 'Lee cada palabra en portugués y dilo o escríbelo en español. El cronómetro empieza al comenzar.', 'Leggi ogni parola in portoghese e pronunciala o scrivila in spagnolo. Il cronometro parte all’avvio.', 'Lis chaque mot en portugais, puis dis-le ou écris-le en espagnol. Le chronomètre démarre au lancement.');
    add('Read each Portuguese word, then say or type it in Italian. The timer starts when you press START.', 'Leia cada palavra em português e fale ou digite em italiano. O tempo começa ao iniciar.', 'Lee cada palabra en portugués y dilo o escríbelo en italiano. El cronómetro empieza al comenzar.', 'Leggi ogni parola in portoghese e pronunciala o scrivila in italiano. Il cronometro parte all’avvio.', 'Lis chaque mot en portugais, puis dis-le ou écris-le en italien. Le chronomètre démarre au lancement.');
    add('Read each Portuguese word, then say or type it in French. The timer starts when you press START.', 'Leia cada palavra em português e fale ou digite em francês. O tempo começa ao iniciar.', 'Lee cada palabra en portugués y dilo o escríbelo en francés. El cronómetro empieza al comenzar.', 'Leggi ogni parola in portoghese e pronunciala o scrivila in francese. Il cronometro parte all’avvio.', 'Lis chaque mot en portugais, puis dis-le ou écris-le en français. Le chronomètre démarre au lancement.');
    add('Type the Spanish word', 'Digite a palavra em espanhol', 'Escribe la palabra en español', 'Scrivi la parola in spagnolo', 'Saisissez le mot espagnol');
    add('Type the Italian word', 'Digite a palavra em italiano', 'Escribe la palabra en italiano', 'Scrivi la parola in italiano', 'Saisissez le mot italien');
    add('Type the French word', 'Digite a palavra em francês', 'Escribe la palabra en francés', 'Scrivi la parola in francese', 'Saisissez le mot français');
    add('Type the Spanish word below.', 'Digite a palavra em espanhol abaixo.', 'Escribe la palabra en español.', 'Scrivi la parola in spagnolo qui sotto.', 'Saisissez le mot espagnol ci-dessous.');
    add('Type the Italian word below.', 'Digite a palavra em italiano abaixo.', 'Escribe la palabra en italiano.', 'Scrivi la parola in italiano qui sotto.', 'Saisissez le mot italien ci-dessous.');
    add('Type the French word below.', 'Digite a palavra em francês abaixo.', 'Escribe la palabra en francés.', 'Scrivi la parola in francese qui sotto.', 'Saisissez le mot français ci-dessous.');
    add('Type the Spanish word first.', 'Digite primeiro a palavra em espanhol.', 'Escribe primero la palabra en español.', 'Scrivi prima la parola in spagnolo.', 'Saisissez d’abord le mot espagnol.');
    add('Type the Italian word first.', 'Digite primeiro a palavra em italiano.', 'Escribe primero la palabra en italiano.', 'Scrivi prima la parola in italiano.', 'Saisissez d’abord le mot italien.');
    add('Type the French word first.', 'Digite primeiro a palavra em francês.', 'Escribe primero la palabra en francés.', 'Scrivi prima la parola in francese.', 'Saisissez d’abord le mot français.');
    add('Listening… say the Spanish word now.', 'Ouvindo… fale a palavra em espanhol agora.', 'Escuchando… di la palabra en español.', 'In ascolto… pronuncia ora la parola in spagnolo.', 'Écoute… prononcez le mot espagnol maintenant.');
    add('Listening… say the Italian word now.', 'Ouvindo… fale a palavra em italiano agora.', 'Escuchando… di la palabra en italiano.', 'In ascolto… pronuncia ora la parola in italiano.', 'Écoute… prononcez le mot italien maintenant.');
    add('Listening… say the French word now.', 'Ouvindo… fale a palavra em francês agora.', 'Escuchando… di la palabra en francés.', 'In ascolto… pronuncia ora la parola in francese.', 'Écoute… prononcez le mot français maintenant.');
    add('Find the matching Spanish and Portuguese cards.', 'Encontre os cartões correspondentes em espanhol e português.', 'Encuentra las tarjetas correspondientes en español y portugués.', 'Trova le carte corrispondenti in spagnolo e portoghese.', 'Trouvez les cartes espagnoles et portugaises qui vont ensemble.');
    add('Find the matching Italian and Portuguese cards.', 'Encontre os cartões correspondentes em italiano e português.', 'Encuentra las tarjetas correspondientes en italiano y portugués.', 'Trova le carte corrispondenti in italiano e portoghese.', 'Trouvez les cartes italiennes et portugaises qui vont ensemble.');
    add('Find the matching French and Portuguese cards.', 'Encontre os cartões correspondentes em francês e português.', 'Encuentra las tarjetas correspondientes en francés y portugués.', 'Trova le carte corrispondenti in francese e portoghese.', 'Trouvez les cartes françaises et portugaises qui vont ensemble.');
    add('Find every Spanish word and its matching Portuguese card. The timer starts when you press START.', 'Encontre cada palavra em espanhol e o cartão correspondente em português. O tempo começa ao iniciar.', 'Encuentra cada palabra en español y su tarjeta correspondiente en portugués. El cronómetro empieza al comenzar.', 'Trova ogni parola in spagnolo e la carta corrispondente in portoghese. Il cronometro parte all’avvio.', 'Trouvez chaque mot espagnol et la carte portugaise correspondante. Le chronomètre démarre au lancement.');
    add('Find every Italian word and its matching Portuguese card. The timer starts when you press START.', 'Encontre cada palavra em italiano e o cartão correspondente em português. O tempo começa ao iniciar.', 'Encuentra cada palabra en italiano y su tarjeta correspondiente en portugués. El cronómetro empieza al comenzar.', 'Trova ogni parola in italiano e la carta corrispondente in portoghese. Il cronometro parte all’avvio.', 'Trouvez chaque mot italien et la carte portugaise correspondante. Le chronomètre démarre au lancement.');
    add('Find every French word and its matching Portuguese card. The timer starts when you press START.', 'Encontre cada palavra em francês e o cartão correspondente em português. O tempo começa ao iniciar.', 'Encuentra cada palabra en francés y su tarjeta correspondiente en portugués. El cronómetro empieza al comenzar.', 'Trova ogni parola in francese e la carta corrispondente in portoghese. Il cronometro parte all’avvio.', 'Trouvez chaque mot français et la carte portugaise correspondante. Le chronomètre démarre au lancement.');
    add('Review the words from this round and listen to the pronunciation in Spanish.', 'Revise as palavras desta rodada e ouça a pronúncia em espanhol.', 'Repasa las palabras de esta ronda y escucha la pronunciación en español.', 'Ripassa le parole del round e ascoltane la pronuncia in spagnolo.', 'Révisez les mots de cette manche et écoutez leur prononciation en espagnol.');
    add('Review the words from this round and listen to the pronunciation in Italian.', 'Revise as palavras desta rodada e ouça a pronúncia em italiano.', 'Repasa las palabras de esta ronda y escucha la pronunciación en italiano.', 'Ripassa le parole del round e ascoltane la pronuncia in italiano.', 'Révisez les mots de cette manche et écoutez leur prononciation en italien.');
    add('Review the words from this round and listen to the pronunciation in French.', 'Revise as palavras desta rodada e ouça a pronúncia em francês.', 'Repasa las palabras de esta ronda y escucha la pronunciación en francés.', 'Ripassa le parole del round e ascoltane la pronuncia in francese.', 'Révisez les mots de cette manche et écoutez leur prononciation en français.');
    add('Spanish · es-ES', 'Espanhol · es-ES', 'Español · es-ES', 'Spagnolo · es-ES', 'Espagnol · es-ES');
    add('Italian · it-IT', 'Italiano · it-IT', 'Italiano · it-IT', 'Italiano · it-IT', 'Italien · it-IT');
    add('French · fr-FR', 'Francês · fr-FR', 'Francés · fr-FR', 'Francese · fr-FR', 'Français · fr-FR');
    add('Read the Portuguese word and say it in Spanish.', 'Leia a palavra em português e fale em espanhol.', 'Lee la palabra en portugués y dilo en español.', 'Leggi la parola in portoghese e pronunciala in spagnolo.', 'Lisez le mot portugais et dites-le en espagnol.');
    add('Read the Portuguese word and say it in Italian.', 'Leia a palavra em português e fale em italiano.', 'Lee la palabra en portugués y dilo en italiano.', 'Leggi la parola in portoghese e pronunciala in italiano.', 'Lisez le mot portugais et dites-le en italien.');
    add('Read the Portuguese word and say it in French.', 'Leia a palavra em português e fale em francês.', 'Lee la palabra en portugués y dilo en francés.', 'Leggi la parola in portoghese e pronunciala in francese.', 'Lisez le mot portugais et dites-le en français.');
    add('Say it in Spanish', 'Fale em espanhol', 'Dilo en español', 'Dillo in spagnolo', 'Dites-le en espagnol');
    add('Say it in Italian', 'Fale em italiano', 'Dilo en italiano', 'Dillo in italiano', 'Dites-le en italien');
    add('Say it in French', 'Fale em francês', 'Dilo en francés', 'Dillo in francese', 'Dites-le en français');
    add('Tap the microphone and say the word in Spanish.', 'Toque no microfone e fale a palavra em espanhol.', 'Toca el micrófono y di la palabra en español.', 'Tocca il microfono e pronuncia la parola in spagnolo.', 'Touchez le micro et prononcez le mot en espagnol.');
    add('Tap the microphone and say the word in Italian.', 'Toque no microfone e fale a palavra em italiano.', 'Toca el micrófono y di la palabra en italiano.', 'Tocca il microfono e pronuncia la parola in italiano.', 'Touchez le micro et prononcez le mot en italien.');
    add('Tap the microphone and say the word in French.', 'Toque no microfone e fale a palavra em francês.', 'Toca el micrófono y di la palabra en francés.', 'Tocca il microfono e pronuncia la parola in francese.', 'Touchez le micro et prononcez le mot en français.');
    add('You can still study the word and listen to the Spanish pronunciation.', 'Você ainda pode estudar a palavra e ouvir a pronúncia em espanhol.', 'Aún puedes estudiar la palabra y escuchar la pronunciación en español.', 'Puoi ancora studiare la parola e ascoltare la pronuncia in spagnolo.', 'Vous pouvez toujours étudier le mot et écouter la prononciation espagnole.');
    add('You can still study the word and listen to the Italian pronunciation.', 'Você ainda pode estudar a palavra e ouvir a pronúncia em italiano.', 'Aún puedes estudiar la palabra y escuchar la pronunciación en italiano.', 'Puoi ancora studiare la parola e ascoltare la pronuncia in italiano.', 'Vous pouvez toujours étudier le mot et écouter la prononciation italienne.');
    add('You can still study the word and listen to the French pronunciation.', 'Você ainda pode estudar a palavra e ouvir a pronúncia em francês.', 'Aún puedes estudiar la palabra y escuchar la pronunciación en francés.', 'Puoi ancora studiare la parola e ascoltare la pronuncia in francese.', 'Vous pouvez toujours étudier le mot et écouter la prononciation française.');
    add('Review the words and listen to the pronunciation in Spanish.', 'Revise as palavras e ouça a pronúncia em espanhol.', 'Repasa las palabras y escucha la pronunciación en español.', 'Ripassa le parole e ascolta la pronuncia in spagnolo.', 'Révisez les mots et écoutez leur prononciation en espagnol.');
    add('Review the words and listen to the pronunciation in Italian.', 'Revise as palavras e ouça a pronúncia em italiano.', 'Repasa las palabras y escucha la pronunciación en italiano.', 'Ripassa le parole e ascolta la pronuncia in italiano.', 'Révisez les mots et écoutez leur prononciation en italien.');
    add('Review the words and listen to the pronunciation in French.', 'Revise as palavras e ouça a pronúncia em francês.', 'Repasa las palabras y escucha la pronunciación en francés.', 'Ripassa le parole e ascolta la pronuncia in francese.', 'Révisez les mots et écoutez leur prononciation en français.');
    add('See the Portuguese word and say it in Spanish.', 'Veja a palavra em português e fale em espanhol.', 'Mira la palabra en portugués y dilo en español.', 'Guarda la parola in portoghese e pronunciala in spagnolo.', 'Regardez le mot portugais et dites-le en espagnol.');
    add('See the Portuguese word and say it in Italian.', 'Veja a palavra em português e fale em italiano.', 'Mira la palabra en portugués y dilo en italiano.', 'Guarda la parola in portoghese e pronunciala in italiano.', 'Regardez le mot portugais et dites-le en italien.');
    add('See the Portuguese word and say it in French.', 'Veja a palavra em português e fale em francês.', 'Mira la palabra en portugués y dilo en francés.', 'Guarda la parola in portoghese e pronunciala in francese.', 'Regardez le mot portugais et dites-le en français.');
    add('Type your answer below, or show the answer and listen to its Spanish pronunciation.', 'Digite sua resposta abaixo ou mostre a resposta e ouça a pronúncia em espanhol.', 'Escribe tu respuesta abajo o muestra la respuesta y escucha su pronunciación en español.', 'Scrivi la risposta qui sotto oppure mostralo e ascolta la pronuncia in spagnolo.', 'Saisissez votre réponse ci-dessous ou affichez-la et écoutez la prononciation espagnole.');
    add('Type your answer below, or show the answer and listen to its Italian pronunciation.', 'Digite sua resposta abaixo ou mostre a resposta e ouça a pronúncia em italiano.', 'Escribe tu respuesta abajo o muestra la respuesta y escucha su pronunciación en italiano.', 'Scrivi la risposta qui sotto oppure mostralo e ascolta la pronuncia in italiano.', 'Saisissez votre réponse ci-dessous ou affichez-la et écoutez la prononciation italienne.');
    add('Type your answer below, or show the answer and listen to its French pronunciation.', 'Digite sua resposta abaixo ou mostre a resposta e ouça a pronúncia em francês.', 'Escribe tu respuesta abajo o muestra la respuesta y escucha su pronunciación en francés.', 'Scrivi la risposta qui sotto oppure mostralo e ascolta la pronuncia in francese.', 'Saisissez votre réponse ci-dessous ou affichez-la et écoutez la prononciation française.');
    add('Displays a 🔊 button so you can hear the word in Spanish before speaking.', 'Mostra um botão 🔊 para ouvir a palavra em espanhol antes de falar.', 'Muestra un botón 🔊 para escuchar la palabra en español antes de hablar.', 'Mostra un pulsante 🔊 per ascoltare la parola in spagnolo prima di parlare.', 'Affiche un bouton 🔊 pour écouter le mot espagnol avant de parler.');
    add('Displays a 🔊 button so you can hear the word in Italian before speaking.', 'Mostra um botão 🔊 para ouvir a palavra em italiano antes de falar.', 'Muestra un botón 🔊 para escuchar la palabra en italiano antes de hablar.', 'Mostra un pulsante 🔊 per ascoltare la parola in italiano prima di parlare.', 'Affiche un bouton 🔊 pour écouter le mot italien avant de parler.');
    add('Displays a 🔊 button so you can hear the word in French before speaking.', 'Mostra um botão 🔊 para ouvir a palavra em francês antes de falar.', 'Muestra un botón 🔊 para escuchar la palabra en francés antes de hablar.', 'Mostra un pulsante 🔊 per ascoltare la parola in francese prima di parlare.', 'Affiche un bouton 🔊 pour écouter le mot français avant de parler.');
    add('Controls all Spanish pronunciation in Speak.', 'Controla a pronúncia em espanhol no jogo Falar.', 'Controla toda la pronunciación en español en el juego Hablar.', 'Controlla tutta la pronuncia spagnola nel gioco Parla.', 'Contrôle toute la prononciation espagnole dans le jeu Parler.');
    add('Controls all Italian pronunciation in Speak.', 'Controla a pronúncia em italiano no jogo Falar.', 'Controla toda la pronunciación en italiano en el juego Hablar.', 'Controlla tutta la pronuncia italiana nel gioco Parla.', 'Contrôle toute la prononciation italienne dans le jeu Parler.');
    add('Controls all French pronunciation in Speak.', 'Controla a pronúncia em francês no jogo Falar.', 'Controla toda la pronunciación en francés en el juego Hablar.', 'Controlla tutta la pronuncia francese nel gioco Parla.', 'Contrôle toute la prononciation française dans le jeu Parler.');
    add('You matched every pair.', 'Você encontrou todos os pares.', 'Has encontrado todos los pares.', 'Hai abbinato tutte le coppie.', 'Vous avez trouvé toutes les paires.');
    add('Set Complete', 'Lista concluída', 'Lista completada', 'Gruppo completato', 'Série terminée');
    add('Round complete!', 'Rodada concluída!', '¡Ronda completada!', 'Partita completata!', 'Manche terminée !');
    add('All pairs matched!', 'Todos os pares encontrados!', '¡Todos los pares encontrados!', 'Tutte le coppie abbinate!', 'Toutes les paires sont associées !');
    add('Matches', 'Pares', 'Parejas', 'Coppie', 'Paires');
    add('Points', 'Pontos', 'Puntos', 'Punti', 'Points');
    add('Time', 'Tempo', 'Tiempo', 'Tempo', 'Temps');
    add('Best', 'Recorde', 'Récord', 'Record', 'Record');
    add('PLAY AGAIN', 'JOGAR DE NOVO', 'JUGAR OTRA VEZ', 'GIOCA ANCORA', 'REJOUER');
    add('Play Again', 'Jogar de novo', 'Jugar otra vez', 'Gioca ancora', 'Rejouer');
    add('GAME OVER', 'FIM DE JOGO', 'FIN DEL JUEGO', 'FINE PARTITA', 'FIN DE PARTIE');
    add('Checking your final score...', 'Verificando sua pontuação final...', 'Comprobando tu puntuación final...', 'Verifica del punteggio finale...', 'Vérification du score final…');
    add('Preparing your round...', 'Preparando sua rodada...', 'Preparando tu ronda...', 'Preparazione del round...', 'Préparation de la manche…');
    add('Choose the matching number', 'Escolha o número correspondente', 'Elige el número correspondiente', 'Scegli il numero corrispondente', 'Choisissez le nombre correspondant');
    add('Round complete', 'Rodada concluída', 'Ronda completada', 'Partita completata', 'Manche terminée');
    add('Round ended', 'Rodada encerrada', 'Ronda terminada', 'Partita terminata', 'Manche terminée');
    add('Excellent work', 'Muito bem', 'Excelente trabajo', 'Ottimo lavoro', 'Excellent travail');
    add('Game Over', 'Fim de jogo', 'Fin del juego', 'Fine partita', 'Fin de partie');
    add('Your final score includes your speed and remaining-lives bonuses.', 'Sua pontuação final inclui bônus de velocidade e vidas restantes.', 'Tu puntuación final incluye bonificaciones por velocidad y vidas restantes.', 'Il punteggio finale include i bonus per la velocità e le vite rimaste.', 'Votre score final comprend les bonus de vitesse et de vies restantes.');
    add('Review your score and try again when you are ready.', 'Confira sua pontuação e tente de novo quando estiver pronto.', 'Revisa tu puntuación e inténtalo de nuevo cuando quieras.', 'Controlla il punteggio e riprova quando vuoi.', 'Consultez votre score et réessayez quand vous le souhaitez.');
    add('New Best Score', 'Novo recorde', 'Nuevo récord', 'Nuovo record', 'Nouveau record');
    add('Base Score', 'Pontuação base', 'Puntuación base', 'Punteggio base', 'Score de base');
    add('Speed Bonus', 'Bônus de velocidade', 'Bonus de velocidad', 'Bonus velocità', 'Bonus de vitesse');
    add('Lives Bonus', 'Bônus de vidas', 'Bonus de vidas', 'Bonus vite', 'Bonus de vies');
    add('Final Score', 'Pontuação final', 'Puntuación final', 'Punteggio finale', 'Score final');
    add('The time for an online score may include internet delay, so it can be longer than the timer shown during play.', 'O tempo de uma pontuação online pode incluir o atraso da internet e ser maior que o cronômetro mostrado durante o jogo.', 'El tiempo de una puntuación en línea puede incluir el retraso de internet y ser mayor que el cronómetro del juego.', 'Il tempo di un punteggio online può includere il ritardo di rete e risultare più lungo di quello mostrato durante la partita.', 'Le temps d’un score en ligne peut inclure le délai Internet et être supérieur à celui affiché pendant la partie.');
    add('Global Leaderboard', 'Classificação global', 'Clasificación global', 'Classifica globale', 'Classement mondial');
    add('Device-only score', 'Pontuação salva só neste dispositivo', 'Puntuación guardada solo en este dispositivo', 'Punteggio salvato solo su questo dispositivo', 'Score enregistré uniquement sur cet appareil');
    add('This verified run can be added to the global leaderboard using your account profile. If online saving fails, you can keep a device-only copy.', 'Esta rodada verificada pode entrar na classificação global usando seu perfil. Se o salvamento online falhar, você poderá guardar uma cópia neste dispositivo.', 'Esta partida verificada puede añadirse a la clasificación global con tu perfil. Si falla el guardado en línea, puedes conservar una copia en este dispositivo.', 'Questa partita verificata può essere aggiunta alla classifica globale tramite il tuo profilo. Se il salvataggio online non riesce, puoi conservarne una copia su questo dispositivo.', 'Cette partie vérifiée peut être ajoutée au classement mondial avec votre profil. Si l’enregistrement en ligne échoue, vous pouvez en garder une copie sur cet appareil.');
    add('This run was not verified for global scores. You can save it on this device; sign in with a verified email to submit a global score.', 'Esta rodada não foi verificada para a classificação global. Você pode salvá-la neste dispositivo ou entrar com um e-mail verificado para enviar uma pontuação global.', 'Esta partida no se verificó para la clasificación global. Puedes guardarla en este dispositivo o iniciar sesión con un correo verificado para enviar una puntuación global.', 'Questa partita non è stata verificata per la classifica globale. Puoi salvarla su questo dispositivo oppure accedere con un’e-mail verificata per inviare un punteggio globale.', 'Cette partie n’a pas été vérifiée pour le classement mondial. Vous pouvez l’enregistrer sur cet appareil ou vous connecter avec une adresse vérifiée pour envoyer un score mondial.');
    add('Name for the leaderboard', 'Nome para a classificação', 'Nombre para la clasificación', 'Nome per la classifica', 'Nom pour le classement');
    add('Save Score', 'Salvar pontuação', 'Guardar puntuación', 'Salva punteggio', 'Enregistrer le score');
    add('Back to Menu', 'Voltar ao menu', 'Volver al menú', 'Torna al menu', 'Retour au menu');
    add('Anonymous', 'Anônimo', 'Anónimo', 'Anonimo', 'Anonyme');
    add('Could not save your score. Check your connection or local storage, then try again.', 'Não foi possível salvar sua pontuação. Verifique a conexão ou o armazenamento local e tente de novo.', 'No se pudo guardar tu puntuación. Comprueba la conexión o el almacenamiento local e inténtalo de nuevo.', 'Impossibile salvare il punteggio. Controlla la connessione o la memoria locale e riprova.', 'Impossible d’enregistrer votre score. Vérifiez la connexion ou le stockage local, puis réessayez.');
    add('Best score kept', 'Recorde anterior mantido', 'Se conserva el mejor resultado', 'Miglior record mantenuto', 'Meilleur score conservé');
    add('Saved in test mode', 'Salvo no modo de teste', 'Guardado en modo de prueba', 'Salvato in modalità di test', 'Enregistré en mode test');
    add('Saved in QA', 'Salvo no ambiente de QA', 'Guardado en el entorno de QA', 'Salvato nell’ambiente QA', 'Enregistré dans l’environnement QA');
    add('Saved', 'Salvo', 'Guardado', 'Salvato', 'Enregistré');
    add('Track the best scores for each Numbers mode.', 'Acompanhe as melhores pontuações de cada modo de números.', 'Consulta las mejores puntuaciones de cada modo de números.', 'Consulta i migliori punteggi di ogni modalità Numeri.', 'Consultez les meilleurs scores de chaque mode de nombres.');
    add('Numbers modes', 'Modos de números', 'Modos de números', 'Modalità Numeri', 'Modes de nombres');
    add('Showing leaderboard for', 'Classificação de', 'Clasificación de', 'Classifica di', 'Classement de');
    add('Top 20 scores', '20 melhores pontuações', '20 mejores puntuaciones', '20 migliori punteggi', '20 meilleurs scores');
    add('Loading...', 'Carregando...', 'Cargando...', 'Caricamento...', 'Chargement…');
    add('Try again', 'Tente novamente', 'Inténtalo de nuevo', 'Riprova', 'Réessayez');
    add('Be the first to set a record in this mode.', 'Seja o primeiro a estabelecer um recorde neste modo.', 'Sé la primera persona en establecer un récord en este modo.', 'Stabilisci per primo un record in questa modalità.', 'Soyez la première personne à établir un record dans ce mode.');
    add('Device Leaderboards', 'Classificações neste dispositivo', 'Clasificaciones de este dispositivo', 'Classifiche su questo dispositivo', 'Classements sur cet appareil');
    add('QA Leaderboards', 'Classificações de QA', 'Clasificaciones de QA', 'Classifiche QA', 'Classements QA');
    add('Test Leaderboards', 'Classificações de teste', 'Clasificaciones de prueba', 'Classifiche di test', 'Classements de test');
    add('Rank', 'Posição', 'Puesto', 'Posizione', 'Rang');
    add('Score', 'Pontuação', 'Puntuación', 'Punteggio', 'Score');
    add('Tens', 'Dezenas', 'Decenas', 'Decine', 'Dizaines');
    add('100s', 'Centenas', 'Centenas', 'Centinaia', 'Centaines');
    add('101–999', '101–999', '101–999', '101–999', '101–999');
    add('1,000s', 'Milhares', 'Miles', 'Migliaia', 'Milliers');
    add('1K–9K', '1 mil–9 mil', '1 mil–9 mil', '1 mila–9 mila', '1 000–9 000');
    add('Mixed', 'Misturados', 'Mezclados', 'Misti', 'Mélangés');
    add('Scores are unavailable', 'Pontuações indisponíveis', 'Puntuaciones no disponibles', 'Punteggi non disponibili', 'Scores indisponibles');
    add('Shared scores could not be loaded, and scores saved on this device could not be read.', 'Não foi possível carregar as pontuações compartilhadas nem ler as salvas neste dispositivo.', 'No se pudieron cargar las puntuaciones compartidas ni leer las guardadas en este dispositivo.', 'Impossibile caricare i punteggi condivisi e leggere quelli salvati su questo dispositivo.', 'Impossible de charger les scores partagés et de lire ceux enregistrés sur cet appareil.');
    add('Device-only scores', 'Pontuações salvas neste dispositivo', 'Puntuaciones guardadas en este dispositivo', 'Punteggi salvati su questo dispositivo', 'Scores enregistrés sur cet appareil');
    add('Showing scores saved on this device. Shared scores could not be loaded.', 'Mostrando as pontuações salvas neste dispositivo. Não foi possível carregar as compartilhadas.', 'Se muestran las puntuaciones guardadas en este dispositivo. No se pudieron cargar las compartidas.', 'Sono mostrati i punteggi salvati su questo dispositivo. Impossibile caricare quelli condivisi.', 'Affichage des scores enregistrés sur cet appareil. Impossible de charger les scores partagés.');
    add('Shared scores are unavailable', 'Pontuações compartilhadas indisponíveis', 'Puntuaciones compartidas no disponibles', 'Punteggi condivisi non disponibili', 'Scores partagés indisponibles');
    add('We could not load the shared leaderboard. Check your connection and try again.', 'Não foi possível carregar a classificação compartilhada. Verifique sua conexão e tente novamente.', 'No se pudo cargar la clasificación compartida. Comprueba tu conexión e inténtalo de nuevo.', 'Impossibile caricare la classifica condivisa. Controlla la connessione e riprova.', 'Impossible de charger le classement partagé. Vérifiez votre connexion et réessayez.');
    add('Scores saved on this device could not be read.', 'Não foi possível ler as pontuações salvas neste dispositivo.', 'No se pudieron leer las puntuaciones guardadas en este dispositivo.', 'Impossibile leggere i punteggi salvati su questo dispositivo.', 'Impossible de lire les scores enregistrés sur cet appareil.');
    add('No scores saved on this device', 'Nenhuma pontuação salva neste dispositivo', 'No hay puntuaciones guardadas en este dispositivo', 'Nessun punteggio salvato su questo dispositivo', 'Aucun score enregistré sur cet appareil');
    add('Play a Numbers mode to save a score here.', 'Jogue um modo de números para salvar uma pontuação aqui.', 'Juega en un modo de números para guardar aquí una puntuación.', 'Gioca a una modalità Numeri per salvare qui un punteggio.', 'Jouez à un mode de nombres pour enregistrer un score ici.');
    add('These scores are saved on this device and are not shared.', 'Estas pontuações estão salvas neste dispositivo e não são compartilhadas.', 'Estas puntuaciones se guardan en este dispositivo y no se comparten.', 'Questi punteggi sono salvati su questo dispositivo e non vengono condivisi.', 'Ces scores sont enregistrés sur cet appareil et ne sont pas partagés.');
    add('Audio is not supported in this browser.', 'Este navegador não oferece suporte a áudio.', 'Este navegador no admite audio.', 'Questo browser non supporta l’audio.', 'Ce navigateur ne prend pas en charge l’audio.');
    add('Choose another number', 'Escolha outro número', 'Elige otro número', 'Scegli un altro numero', 'Choisissez un autre nombre');
    add('Keep going', 'Continue assim', 'Sigue así', 'Continua così', 'Continuez ainsi');
    add('Correct match', 'Par correto', 'Pareja correcta', 'Abbinamento corretto', 'Bonne association');
    add('Set complete', 'Lista concluída', 'Lista completada', 'Gruppo completato', 'Série terminée');
    add('Match found', 'Par encontrado', 'Pareja encontrada', 'Abbinamento trovato', 'Paire trouvée');
    add('Try a different pair', 'Tente outro par', 'Prueba con otra pareja', 'Prova un’altra coppia', 'Essayez une autre paire');
    add('Select an English word first.', 'Selecione primeiro uma palavra em inglês.', 'Selecciona primero una palabra en inglés.', 'Seleziona prima una parola inglese.', 'Sélectionnez d’abord un mot anglais.');
    add('Word selection cleared.', 'Seleção de palavra desfeita.', 'Selección de palabra borrada.', 'Selezione della parola annullata.', 'Sélection du mot annulée.');
    add('Not played', 'Não iniciado', 'Sin jugar', 'Non giocato', 'Pas encore joué');
    add('Complete a Words set to add its verbs to your review queue.', 'Conclua uma lista de verbos para adicioná-los à fila de revisão.', 'Completa una lista de verbos para añadirlos a la cola de repaso.', 'Completa una serie di verbi per aggiungerli alla coda di ripasso.', 'Terminez une série de verbes pour les ajouter à votre liste de révision.');
    add('No words are due yet.', 'Nenhuma palavra está pendente.', 'Aún no hay palabras pendientes.', 'Non ci sono ancora parole da ripassare.', 'Aucun mot n’est encore à réviser.');
    add('What is the simple past of this verb?', 'Qual é o passado simples deste verbo?', '¿Cuál es el pasado simple de este verbo?', 'Qual è il passato semplice di questo verbo?', 'Quel est le prétérit de ce verbe ?');
    add('What does this verb mean?', 'O que este verbo significa?', '¿Qué significa este verbo?', 'Che cosa significa questo verbo?', 'Que signifie ce verbe ?');
    add('You are all caught up. Come back when more words are due.', 'Você está em dia. Volte quando houver mais palavras para revisar.', 'Ya estás al día. Vuelve cuando haya más palabras pendientes.', 'Hai finito il ripasso. Torna quando ci saranno altre parole da rivedere.', 'Vous êtes à jour. Revenez lorsque d’autres mots seront à réviser.');
    add('You matched every present verb with its simple past form.', 'Você combinou todos os verbos no presente com suas formas no passado simples.', 'Has relacionado todos los verbos en presente con su forma en pasado simple.', 'Hai abbinato tutti i verbi al presente alla loro forma al passato semplice.', 'Vous avez associé tous les verbes au présent à leur forme au prétérit.');
    add('You matched every English verb with its Portuguese meaning.', 'Você combinou todos os verbos em inglês com seus significados em português.', 'Has relacionado todos los verbos en inglés con su significado en portugués.', 'Hai abbinato tutti i verbi inglesi al loro significato in portoghese.', 'Vous avez associé tous les verbes anglais à leur sens en portugais.');
    add('You matched every Spanish verb with its Portuguese meaning.', 'Você combinou todos os verbos em espanhol com seus significados em português.', 'Has relacionado todos los verbos en español con su significado en portugués.', 'Hai abbinato tutti i verbi spagnoli al loro significato in portoghese.', 'Vous avez associé tous les verbes espagnols à leur sens en portugais.');
    add('You matched every Italian verb with its Portuguese meaning.', 'Você combinou todos os verbos em italiano com seus significados em português.', 'Has relacionado todos los verbos en italiano con su significado en portugués.', 'Hai abbinato tutti i verbi italiani al loro significato in portoghese.', 'Vous avez associé tous les verbes italiens à leur sens en portugais.');
    add('You matched every French verb with its Portuguese meaning.', 'Você combinou todos os verbos em francês com seus significados em português.', 'Has relacionado todos los verbos en francés con su significado en portugués.', 'Hai abbinato tutti i verbi francesi al loro significato in portoghese.', 'Vous avez associé tous les verbes français à leur sens en portugais.');
    add('The browser default microphone will be used.', 'Será usado o microfone padrão do navegador.', 'Se usará el micrófono predeterminado del navegador.', 'Verrà usato il microfono predefinito del browser.', 'Le micro par défaut du navigateur sera utilisé.');
    add('That microphone is no longer available. Choose another microphone in Settings.', 'Esse microfone não está mais disponível. Escolha outro nas configurações.', 'Ese micrófono ya no está disponible. Elige otro en Ajustes.', 'Quel microfono non è più disponibile. Scegline un altro nelle impostazioni.', 'Ce micro n’est plus disponible. Choisissez-en un autre dans les réglages.');
    add('Could not open that microphone. Choose the device default in Settings or answer by typing.', 'Não foi possível abrir esse microfone. Escolha o padrão do dispositivo nas configurações ou digite a resposta.', 'No se pudo activar ese micrófono. Elige el predeterminado del dispositivo en Ajustes o escribe la respuesta.', 'Impossibile attivare quel microfono. Scegli quello predefinito nelle impostazioni o digita la risposta.', 'Impossible d’activer ce micro. Choisissez celui de l’appareil dans les réglages ou saisissez la réponse.');
    add('Too large to sync; saved locally', 'Grande demais para sincronizar; salvo localmente', 'Demasiado grande para sincronizar; guardado localmente', 'Troppo grande per la sincronizzazione; salvato in locale', 'Trop volumineux pour la synchronisation ; enregistré localement');
    add('Match the English words with their Portuguese cards.', 'Encontre as palavras em inglês e seus cartões correspondentes em português.', 'Encuentra las palabras en inglés y sus tarjetas correspondientes en portugués.', 'Trova le parole inglesi e le carte portoghesi corrispondenti.', 'Associez les mots anglais à leurs cartes en portugais.');
    add('MY PROGRESS', 'MEU PROGRESSO', 'MI PROGRESO', 'I MIEI PROGRESSI', 'MA PROGRESSION');
    add('YOUR PROFILE', 'SEU PERFIL', 'TU PERFIL', 'IL TUO PROFILO', 'VOTRE PROFIL');
    add('Profile', 'Perfil', 'Perfil', 'Profilo', 'Profil');
    add('Progress', 'Progresso', 'Progreso', 'Progressi', 'Progression');
    add('Home', 'Início', 'Inicio', 'Pagina iniziale', 'Accueil');
    add('Activities completed', 'Atividades concluídas', 'Actividades completadas', 'Attività completate', 'Activités terminées');
    add('Modes practiced', 'Modos praticados', 'Modos practicados', 'Modalità praticate', 'Modes pratiqués');
    add('Sets completed', 'Listas concluídas', 'Listas completadas', 'Gruppi completati', 'Séries terminées');
    add('Overall progress', 'Progresso geral', 'Progreso general', 'Progressi complessivi', 'Progression générale');
    add('Personal bests', 'Recordes pessoais', 'Récords personales', 'Record personali', 'Records personnels');
    add('Global Leaderboards', 'Classificações globais', 'Clasificaciones globales', 'Classifiche globali', 'Classements mondiaux');
    add('Compare your best scores', 'Compare seus melhores resultados', 'Compara tus mejores resultados', 'Confronta i tuoi migliori risultati', 'Comparez vos meilleurs scores');
    add('Highest: 0', 'Maior: 0', 'Máximo: 0', 'Massimo: 0', 'Maximum : 0');
    add('Saved on this device', 'Salvo neste dispositivo', 'Guardado en este dispositivo', 'Salvato su questo dispositivo', 'Enregistré sur cet appareil');
    add('Saved locally', 'Salvo localmente', 'Guardado localmente', 'Salvato localmente', 'Enregistré localement');
    add('Progress not saved', 'Progresso não salvo', 'Progreso no guardado', 'Progressi non salvati', 'Progression non enregistrée');
    add('Guest progress is stored on this device.', 'O progresso de visitante fica salvo neste dispositivo.', 'El progreso de invitado se guarda en este dispositivo.', 'I progressi dell’ospite vengono salvati su questo dispositivo.', 'La progression de l’invité est enregistrée sur cet appareil.');
    add('Player', 'Jogador', 'Jugador', 'Giocatore', 'Joueur');
    add('Choose a Topic', 'Escolha um tema', 'Elige un tema', 'Scegli un argomento', 'Choisissez un thème');
    add('Choose a level', 'Escolha um nível', 'Elige un nivel', 'Scegli un livello', 'Choisissez un niveau');
    add('Choose a Common Volume', 'Escolha um volume comum', 'Elige un volumen común', 'Scegli un volume comune', 'Choisissez un volume courant');
    add('Choose an Advanced Volume', 'Escolha um volume avançado', 'Elige un volumen avanzado', 'Scegli un volume avanzato', 'Choisissez un volume avancé');
    add('Choose an Expert Volume', 'Escolha um volume de nível especialista', 'Elige un volumen experto', 'Scegli un volume esperto', 'Choisissez un volume expert');
    add('Choose a Game', 'Escolha um jogo', 'Elige un juego', 'Scegli un gioco', 'Choisissez un jeu');
    add('PRACTICE YOUR WAY', 'PRATIQUE DO SEU JEITO', 'PRACTICA A TU MANERA', 'ESERCITATI A MODO TUO', 'ENTRAÎNEZ-VOUS À VOTRE FAÇON');
    add('Build confidence with three complementary skills.', 'Ganhe confiança com três habilidades que se complementam.', 'Gana confianza con tres habilidades complementarias.', 'Acquisisci sicurezza con tre abilità complementari.', 'Gagnez en confiance grâce à trois compétences complémentaires.');
    add('Connect words, forms and meanings.', 'Conecte palavras, formas e significados.', 'Relaciona palabras, formas y significados.', 'Collega parole, forme e significati.', 'Reliez les mots, les formes et leurs sens.');
    add('Practice useful vocabulary organized by everyday situations.', 'Pratique vocabulário útil organizado por situações do dia a dia.', 'Practica vocabulario útil organizado por situaciones cotidianas.', 'Esercitati con vocaboli utili divisi per situazioni quotidiane.', 'Entraînez-vous avec du vocabulaire utile classé par situations courantes.');
    add('Choose how you want to practice.', 'Escolha como quer praticar.', 'Elige cómo quieres practicar.', 'Scegli come vuoi esercitarti.', 'Choisissez votre mode d’entraînement.');
    add('MATCH PAIRS', 'ENCONTRE OS PARES', 'EMPAREJAR', 'ABBINA LE COPPIE', 'ASSOCIER LES PAIRES');
    add('Match + Speak', 'Combine + Fale', 'Relaciona + Habla', 'Abbina + Parla', 'Associer + Parler');
    add('Find the matching English and Portuguese cards', 'Encontre os cartões correspondentes em inglês e português', 'Encuentra las tarjetas correspondientes en inglés y portugués', 'Trova le carte corrispondenti in inglese e portoghese', 'Trouvez les cartes correspondantes en anglais et en portugais');
    add('See the word in Portuguese and say it in English', 'Veja a palavra em português e diga-a em inglês', 'Mira la palabra en portugués y dilo en inglés', 'Leggi la parola in portoghese e dilla in inglese', 'Lisez le mot en portugais et dites-le en anglais');
    add('Tap two cards to find each English–Portuguese pair.', 'Toque em dois cartões para encontrar cada par inglês–português.', 'Toca dos tarjetas para encontrar cada pareja inglés–portugués.', 'Tocca due carte per trovare ogni coppia inglese-portoghese.', 'Touchez deux cartes pour trouver chaque paire anglais-portugais.');
    add('Read the Portuguese word and say it in English.', 'Leia a palavra em português e diga-a em inglês.', 'Lee la palabra en portugués y dilo en inglés.', 'Leggi la parola in portoghese e dilla in inglese.', 'Lisez le mot en portugais et dites-le en anglais.');
    add('Read each Portuguese word, then say or type it in English. The timer starts when you press START.', 'Leia cada palavra em português e diga ou digite em inglês. O tempo começa ao iniciar.', 'Lee cada palabra en portugués y dilo o escríbelo en inglés. El cronómetro empieza al comenzar.', 'Leggi ogni parola in portoghese e dilla o scrivila in inglese. Il cronometro parte all’avvio.', 'Lisez chaque mot en portugais, puis dites-le ou saisissez-le en anglais. Le chronomètre démarre au lancement.');
    add('Tap the microphone and say the word in English.', 'Toque no microfone e diga a palavra em inglês.', 'Pulsa el micrófono y di la palabra en inglés.', 'Tocca il microfono e pronuncia la parola in inglese.', 'Touchez le micro et dites le mot en anglais.');
    add('Type the English word', 'Digite a palavra em inglês', 'Escribe la palabra en inglés', 'Scrivi la parola inglese', 'Saisissez le mot anglais');
    add('TYPE ANSWER', 'DIGITAR RESPOSTA', 'ESCRIBIR RESPUESTA', 'SCRIVI LA RISPOSTA', 'SAISIR LA RÉPONSE');
    add('I heard', 'Entendi', 'He oído', 'Ho sentito', 'J’ai entendu');
    add('Correct word', 'Palavra correta', 'Palabra correcta', 'Parola corretta', 'Mot correct');
    add('Correct!', 'Correto!', '¡Correcto!', 'Corretto!', 'Correct !');
    add('Not quite. Tap Speak to try again.', 'Quase. Toque em FALAR para tentar de novo.', 'Casi. Pulsa HABLAR para intentarlo de nuevo.', 'Quasi. Tocca PARLA per riprovare.', 'Presque. Touchez PARLER pour réessayer.');
    add('Say it in English', 'Diga em inglês', 'Dilo en inglés', 'Dillo in inglese', 'Dites-le en anglais');
    add('Speak', 'Falar', 'Hablar', 'Parla', 'Parler');
    add('Current word', 'Palavra atual', 'Palabra actual', 'Parola attuale', 'Mot actuel');
    add('FIND MICROPHONES', 'BUSCAR MICROFONES', 'BUSCAR MICRÓFONOS', 'CERCA MICROFONI', 'RECHERCHER LES MICROPHONES');
    add('Microphone', 'Microfone', 'Micrófono', 'Microfono', 'Micro');
    add('Microphone input', 'Entrada do microfone', 'Entrada del micrófono', 'Ingresso microfono', 'Entrée du micro');
    add('Choose a connected microphone. This works only in browsers that can send a selected mic to speech recognition.', 'Escolha um microfone conectado. Isso só funciona em navegadores que permitem selecionar o microfone para o reconhecimento de voz.', 'Elige un micrófono conectado. Solo funciona en navegadores que permiten seleccionar el micrófono para el reconocimiento de voz.', 'Scegli un microfono collegato. Funziona solo nei browser che consentono di selezionare il microfono per il riconoscimento vocale.', 'Choisissez un micro connecté. Cette option fonctionne uniquement dans les navigateurs qui permettent de le sélectionner pour la reconnaissance vocale.');
    add('Use device default', 'Usar padrão do dispositivo', 'Usar el predeterminado del dispositivo', 'Usa quello predefinito del dispositivo', 'Utiliser celui de l’appareil');
    add('Voice recognition is not available in this browser.', 'O reconhecimento de voz não está disponível neste navegador.', 'El reconocimiento de voz no está disponible en este navegador.', 'Il riconoscimento vocale non è disponibile in questo browser.', 'La reconnaissance vocale n’est pas disponible dans ce navigateur.');
    add('Allow microphone access to list connected microphones.', 'Permita o acesso ao microfone para listar os microfones conectados.', 'Permite el acceso al micrófono para mostrar los micrófonos conectados.', 'Consenti l’accesso al microfono per elencare quelli collegati.', 'Autorisez l’accès au micro pour afficher les micros connectés.');
    add('Choose a connected microphone. The choice applies when you next tap Speak.', 'Escolha um microfone conectado. A seleção será usada quando você tocar em Falar.', 'Elige un micrófono conectado. Se usará la próxima vez que pulses Hablar.', 'Scegli un microfono collegato. Verrà usato quando toccherai Parla.', 'Choisissez un micro connecté. Il sera utilisé lorsque vous appuierez sur Parler.');
    add('No microphones were listed. The browser default will be used.', 'Nenhum microfone foi encontrado. Será usado o microfone padrão do navegador.', 'No se encontraron micrófonos. Se usará el predeterminado del navegador.', 'Nessun microfono trovato. Verrà usato quello predefinito del browser.', 'Aucun micro n’a été trouvé. Le micro par défaut du navigateur sera utilisé.');
    add('Microphone permission was denied. Allow it in browser settings, then try again.', 'A permissão do microfone foi negada. Libere-a nas configurações do navegador e tente novamente.', 'Se denegó el permiso del micrófono. Actívalo en los ajustes del navegador e inténtalo de nuevo.', 'Il permesso del microfono è stato negato. Attivalo nelle impostazioni del browser e riprova.', 'L’accès au micro a été refusé. Autorisez-le dans les réglages du navigateur, puis réessayez.');
    add('Could not list microphones. The browser default will be used.', 'Não foi possível listar os microfones. Será usado o microfone padrão do navegador.', 'No se pudieron mostrar los micrófonos. Se usará el predeterminado del navegador.', 'Impossibile elencare i microfoni. Verrà usato quello predefinito del browser.', 'Impossible d’afficher les micros. Le micro par défaut du navigateur sera utilisé.');
    add('Microphone saved. It will be used the next time you tap Speak.', 'Microfone salvo. Ele será usado na próxima vez que você tocar em Falar.', 'Micrófono guardado. Se usará la próxima vez que pulses Hablar.', 'Microfono salvato. Verrà usato la prossima volta che toccherai Parla.', 'Micro enregistré. Il sera utilisé la prochaine fois que vous appuierez sur Parler.');
    add('Microphone changed. Tap Speak to reconnect.', 'O microfone mudou. Toque em Falar para reconectar.', 'El micrófono cambió. Pulsa Hablar para volver a conectarlo.', 'Il microfono è cambiato. Tocca Parla per riconnetterlo.', 'Le micro a changé. Appuyez sur Parler pour le reconnecter.');
    add('Listening… say the English word now.', 'Ouvindo… diga a palavra em inglês agora.', 'Escuchando… di ahora la palabra en inglés.', 'In ascolto… pronuncia ora la parola inglese.', 'Écoute… dites maintenant le mot anglais.');
    add('Voice recognition is unavailable here. Type your answer to keep playing.', 'O reconhecimento de voz não está disponível aqui. Digite sua resposta para continuar.', 'Aquí no está disponible el reconocimiento de voz. Escribe tu respuesta para seguir jugando.', 'Il riconoscimento vocale non è disponibile qui. Scrivi la risposta per continuare.', 'La reconnaissance vocale n’est pas disponible ici. Saisissez votre réponse pour continuer.');
    add('Microphone ready.', 'Microfone pronto.', 'Micrófono listo.', 'Microfono pronto.', 'Micro prêt.');
    add('Microphone is busy or unavailable. Type your answer, or free it and tap Speak to retry.', 'O microfone está ocupado ou indisponível. Digite a resposta ou libere-o e toque em Falar para tentar de novo.', 'El micrófono está ocupado o no disponible. Escribe la respuesta o libéralo y pulsa Hablar para intentarlo de nuevo.', 'Il microfono è occupato o non disponibile. Scrivi la risposta oppure liberalo e tocca Parla per riprovare.', 'Le micro est occupé ou indisponible. Saisissez votre réponse ou libérez-le et appuyez sur Parler pour réessayer.');
    add('Voice recognition stopped. Try again.', 'O reconhecimento de voz parou. Tente novamente.', 'El reconocimiento de voz se detuvo. Inténtalo de nuevo.', 'Il riconoscimento vocale si è fermato. Riprova.', 'La reconnaissance vocale s’est arrêtée. Réessayez.');
    add('Voice recognition is blocked in this browser.', 'O reconhecimento de voz está bloqueado neste navegador.', 'El reconocimiento de voz está bloqueado en este navegador.', 'Il riconoscimento vocale è bloccato in questo browser.', 'La reconnaissance vocale est bloquée dans ce navigateur.');
    add('No microphone was detected.', 'Nenhum microfone foi detectado.', 'No se detectó ningún micrófono.', 'Nessun microfono rilevato.', 'Aucun micro n’a été détecté.');
    add('I did not hear a word. Try again.', 'Não ouvi uma palavra. Tente novamente.', 'No oí ninguna palabra. Inténtalo de nuevo.', 'Non ho sentito una parola. Riprova.', 'Je n’ai pas entendu de mot. Réessayez.');
    add('Voice recognition could not connect. Check your connection and try again.', 'O reconhecimento de voz não conseguiu se conectar. Verifique sua conexão e tente novamente.', 'El reconocimiento de voz no pudo conectarse. Comprueba la conexión e inténtalo de nuevo.', 'Impossibile collegarsi al riconoscimento vocale. Controlla la connessione e riprova.', 'La reconnaissance vocale n’a pas pu se connecter. Vérifiez votre connexion et réessayez.');
    add('Microphone permission was denied. Allow microphone access and try again.', 'A permissão do microfone foi negada. Permita o acesso ao microfone e tente novamente.', 'Se denegó el permiso del micrófono. Permite el acceso e inténtalo de nuevo.', 'Il permesso del microfono è stato negato. Consenti l’accesso e riprova.', 'L’accès au micro a été refusé. Autorisez-le, puis réessayez.');
    add('Microphone access is blocked.', 'O acesso ao microfone está bloqueado.', 'El acceso al micrófono está bloqueado.', 'L’accesso al microfono è bloccato.', 'L’accès au micro est bloqué.');
    add('Could not use that microphone. Choose another one in Settings, use the default, or type your answer.', 'Não foi possível usar esse microfone. Escolha outro nas configurações, use o padrão ou digite sua resposta.', 'No se pudo usar ese micrófono. Elige otro en los ajustes, usa el predeterminado o escribe la respuesta.', 'Impossibile usare quel microfono. Scegline un altro nelle impostazioni, usa quello predefinito oppure scrivi la risposta.', 'Impossible d’utiliser ce micro. Choisissez-en un autre dans les paramètres, utilisez celui par défaut ou saisissez votre réponse.');
    add('Could not start the microphone yet. Tap Speak to retry.', 'Ainda não foi possível iniciar o microfone. Toque em Falar para tentar novamente.', 'Aún no se pudo iniciar el micrófono. Pulsa Hablar para volver a intentarlo.', 'Impossibile avviare il microfono. Tocca Parla per riprovare.', 'Le micro n’a pas pu démarrer. Appuyez sur Parler pour réessayer.');
    add('Type the English word below.', 'Digite a palavra em inglês abaixo.', 'Escribe la palabra en inglés aquí abajo.', 'Scrivi qui sotto la parola inglese.', 'Saisissez le mot anglais ci-dessous.');
    add('Type the English word first.', 'Digite primeiro a palavra em inglês.', 'Escribe primero la palabra en inglés.', 'Scrivi prima la parola inglese.', 'Saisissez d’abord le mot anglais.');
    add('Microphone paused. Tap Speak to continue.', 'Microfone pausado. Toque em Falar para continuar.', 'Micrófono en pausa. Pulsa Hablar para continuar.', 'Microfono in pausa. Tocca Parla per continuare.', 'Micro en pause. Appuyez sur Parler pour continuer.');
    add('Starting microphone…', 'Iniciando o microfone…', 'Iniciando el micrófono…', 'Avvio del microfono…', 'Démarrage du micro…');
    add('Press START to begin.', 'Pressione INICIAR para começar.', 'Pulsa EMPEZAR para comenzar.', 'Premi INIZIA per cominciare.', 'Appuyez sur DÉMARRER pour commencer.');
    add('Correct! Moving to the next word…', 'Correto! Indo para a próxima palavra…', '¡Correcto! Pasando a la siguiente palabra…', 'Corretto! Passiamo alla parola successiva…', 'Correct ! Passage au mot suivant…');
    add('Answer shown. Moving to the next word…', 'Resposta exibida. Indo para a próxima palavra…', 'Respuesta mostrada. Pasando a la siguiente palabra…', 'Risposta mostrata. Passiamo alla parola successiva…', 'Réponse affichée. Passage au mot suivant…');
    add('Answer', 'Resposta', 'Respuesta', 'Risposta', 'Réponse');
    add('Guest', 'Visitante', 'Invitado', 'Ospite', 'Invité');
    add('Account services are unavailable. Continue as Guest to practice; progress stays on this device.', 'Os serviços de conta estão indisponíveis. Continue como visitante para praticar; o progresso ficará neste dispositivo.', 'Los servicios de cuenta no están disponibles. Continúa como invitado; el progreso se guardará en este dispositivo.', 'I servizi dell’account non sono disponibili. Continua come ospite; i progressi resteranno su questo dispositivo.', 'Les services de compte sont indisponibles. Continuez comme invité ; votre progression restera sur cet appareil.');
    add('Your browser uses its default microphone for speech recognition. On phones, connect a headset and choose it in device audio settings. An active class call may still reserve the microphone.', 'Seu navegador usa o microfone padrão no reconhecimento de voz. No celular, conecte um fone e escolha-o nas configurações de áudio. Uma chamada de aula ativa ainda pode reservar o microfone.', 'Tu navegador usa el micrófono predeterminado para reconocer la voz. En móviles, conecta unos auriculares y selecciónalos en los ajustes de audio. Una llamada de clase activa aún puede reservar el micrófono.', 'Il browser usa il microfono predefinito per il riconoscimento vocale. Sul telefono, collega un auricolare e selezionalo nelle impostazioni audio. Una chiamata di lezione può comunque occupare il microfono.', 'Votre navigateur utilise le micro par défaut pour la reconnaissance vocale. Sur téléphone, branchez un casque et sélectionnez-le dans les réglages audio. Un appel de cours peut toujours monopoliser le micro.');
    add('Controls all American English pronunciation in Speak.', 'Controla o volume da fala na atividade Falar, usando a voz do idioma selecionado.', 'Controla el volumen de Hablar con la voz del idioma seleccionado.', 'Regola il volume di Parla usando la voce della lingua selezionata.', 'Règle le volume de Parler avec la voix de la langue sélectionnée.');
    add('Displays a 🔊 button so you can hear the word in American English before speaking.', 'Mostra um botão 🔊 para ouvir a palavra com a voz do idioma selecionado antes de falar.', 'Muestra un botón 🔊 para escuchar la palabra con la voz del idioma seleccionado antes de hablar.', 'Mostra un pulsante 🔊 per ascoltare la parola con la voce selezionata prima di parlare.', 'Affiche un bouton 🔊 pour écouter le mot avec la voix sélectionnée avant de parler.');
    add('Hear clear English pronunciation.', 'Ouça as palavras com a voz do idioma selecionado.', 'Escucha las palabras con la voz del idioma seleccionado.', 'Ascolta le parole con la voce della lingua selezionata.', 'Écoutez les mots avec la voix de la langue sélectionnée.');
    add('Review the words and listen to the American English pronunciation.', 'Revise as palavras e ouça a pronúncia com a voz selecionada.', 'Repasa las palabras y escucha su pronunciación con la voz seleccionada.', 'Ripassa le parole e ascoltane la pronuncia con la voce selezionata.', 'Révisez les mots et écoutez leur prononciation avec la voix sélectionnée.');
    add('Review the words from this round and listen to the American English pronunciation.', 'Revise as palavras desta rodada e ouça a pronúncia com a voz selecionada.', 'Repasa las palabras de esta ronda y escucha su pronunciación con la voz seleccionada.', 'Ripassa le parole di questo round e ascoltane la pronuncia con la voce selezionata.', 'Révisez les mots de cette manche et écoutez leur prononciation avec la voix sélectionnée.');
    add('You can still study the word and listen to the American English pronunciation.', 'Você ainda pode estudar a palavra e ouvir a pronúncia com a voz selecionada.', 'Aún puedes estudiar la palabra y escuchar su pronunciación con la voz seleccionada.', 'Puoi ancora studiare la parola e ascoltarne la pronuncia con la voce selezionata.', 'Vous pouvez encore étudier le mot et écouter sa prononciation avec la voix sélectionnée.');
    add('Words from this round', 'Palavras desta rodada', 'Palabras de esta ronda', 'Parole di questo turno', 'Mots de cette manche');
    add('The review scheduler could not load. Reload the app. If it is still unavailable, open the app online to update its cached files.', 'Não foi possível carregar o agendador de revisão. Recarregue o app. Se continuar indisponível, abra o app online para atualizar os arquivos em cache.', 'No se pudo cargar el programador de repasos. Recarga la aplicación. Si sigue sin funcionar, ábrela en línea para actualizar los archivos en caché.', 'Impossibile caricare il pianificatore di ripasso. Ricarica l’app. Se non è disponibile, aprila online per aggiornare i file memorizzati.', 'Le planificateur de révision n’a pas pu charger. Rechargez l’application. Si le problème persiste, ouvrez-la en ligne pour actualiser les fichiers en cache.');
    add('Spaced review is unavailable right now.', 'A revisão espaçada está indisponível no momento.', 'El repaso espaciado no está disponible ahora.', 'Il ripasso dilazionato non è disponibile al momento.', 'La révision espacée est indisponible pour le moment.');
    add('The review could not be saved. Try again.', 'Não foi possível salvar a revisão. Tente novamente.', 'No se pudo guardar el repaso. Inténtalo de nuevo.', 'Impossibile salvare il ripasso. Riprova.', 'Impossible d’enregistrer la révision. Réessayez.');
    add('No topic progress yet.', 'Ainda não há progresso em Temas.', 'Aún no hay progreso en Temas.', 'Non ci sono ancora progressi negli argomenti.', 'Aucune progression dans les thèmes pour le moment.');
    add('Available', 'Disponível', 'Disponible', 'Disponibile', 'Disponible');
    add('Best Scores', 'Melhores pontuações', 'Mejores puntuaciones', 'Migliori punteggi', 'Meilleurs scores');
    add('Saved on this device', 'Salvo neste dispositivo', 'Guardado en este dispositivo', 'Salvato su questo dispositivo', 'Enregistré sur cet appareil');
    add('Highest: 0', 'Maior: 0', 'Máximo: 0', 'Massimo: 0', 'Maximum : 0');
    add('English', 'Inglês', 'Inglés', 'Inglese', 'Anglais');
    add('English Next Level eagle logo', 'Logo da águia do ENL', 'Logotipo del águila de ENL', 'Logo dell’aquila ENL', 'Logo de l’aigle ENL');
    add('Answer choices', 'Opções de resposta', 'Opciones de respuesta', 'Opzioni di risposta', 'Choix de réponse');
    add('Back to Home', 'Voltar ao início', 'Volver al inicio', 'Torna alla home', 'Retour à l’accueil');
    add('Back to Topics', 'Voltar aos temas', 'Volver a los temas', 'Torna agli argomenti', 'Retour aux thèmes');
    add('Back to level selection', 'Voltar à escolha de nível', 'Volver a elegir nivel', 'Torna alla scelta del livello', 'Retour au choix du niveau');
    add('Close review', 'Fechar revisão', 'Cerrar repaso', 'Chiudi il ripasso', 'Fermer la révision');
    add('Close settings', 'Fechar configurações', 'Cerrar ajustes', 'Chiudi le impostazioni', 'Fermer les paramètres');
    add('Eagle animation stage', 'Fase da animação da águia', 'Fase de animación del águila', 'Fase dell’animazione dell’aquila', 'Étape de l’animation de l’aigle');
    add('Game statistics', 'Estatísticas do jogo', 'Estadísticas del juego', 'Statistiche di gioco', 'Statistiques du jeu');
    add('Again, I forgot', 'De novo, esqueci', 'Otra vez, lo olvidé', 'Ancora, l’ho dimenticato', 'Encore, j’ai oublié');
    add('Hard to remember', 'Difícil de lembrar', 'Difícil de recordar', 'Difficile da ricordare', 'Difficile à retenir');
    add('Open Speak settings', 'Abrir configurações de fala', 'Abrir ajustes de Hablar', 'Apri le impostazioni di Parla', 'Ouvrir les paramètres de Parler');
    add('Open Words settings', 'Abrir configurações de Palavras', 'Abrir ajustes de Palabras', 'Apri le impostazioni di Parole', 'Ouvrir les paramètres des mots');
    add('Password (min 6 characters)', 'Senha (mín. 6 caracteres)', 'Contraseña (mín. 6 caracteres)', 'Parola d’accesso (almeno 6 caratteri)', 'Mot de passe (6 caractères minimum)');
    add('Practice modes', 'Modos de prática', 'Modos de práctica', 'Modalità di esercizio', 'Modes d’entraînement');
    add('Practice overview', 'Visão geral das atividades', 'Resumen de actividades', 'Panoramica delle attività', 'Aperçu des activités');
    add('Primary navigation', 'Navegação principal', 'Navegación principal', 'Navigazione principale', 'Navigation principale');
    add('Progress overview', 'Visão geral do progresso', 'Resumen del progreso', 'Panoramica dei progressi', 'Aperçu de la progression');
    add('Remembered', 'Lembrei', 'Recordado', 'Ricordato', 'Mémorisé');
    add('Round results', 'Resultados da rodada', 'Resultados de la ronda', 'Risultati del round', 'Résultats de la manche');
    add('Shuffled vocabulary cards', 'Cartões de vocabulário embaralhados', 'Tarjetas de vocabulario mezcladas', 'Carte di vocaboli mescolate', 'Cartes de vocabulaire mélangées');
    add('Start speaking', 'Começar a falar', 'Empezar a hablar', 'Inizia a parlare', 'Commencer à parler');
    add('Very easy to remember', 'Muito fácil de lembrar', 'Muy fácil de recordar', 'Molto facile da ricordare', 'Très facile à retenir');
    add('Vocabulary volumes', 'Volumes de vocabulário', 'Volúmenes de vocabulario', 'Volumi di vocaboli', 'Volumes de vocabulaire');
    add('Português', 'Português', 'Portugués', 'Portoghese', 'Portugais');
    add('American English · en-US', 'Português · pt-BR', 'Español · es-ES', 'Italiano · it-IT', 'Français · fr-FR');
    add('Listen to the English pronunciation', 'Ouvir a pronúncia com a voz selecionada', 'Escuchar la pronunciación con la voz seleccionada', 'Ascoltare la pronuncia con la voce selezionata', 'Écouter la prononciation avec la voix sélectionnée');
    add('Listen in American English', 'Ouvir com a voz do idioma selecionado', 'Escuchar con la voz del idioma seleccionado', 'Ascoltare con la voce della lingua selezionata', 'Écouter avec la voix de la langue sélectionnée');
    add('Listen to the correct pronunciation', 'Ouvir a pronúncia correta com a voz selecionada', 'Escuchar la pronunciación correcta con la voz seleccionada', 'Ascoltare la pronuncia corretta con la voce selezionata', 'Écouter la prononciation correcte avec la voix sélectionnée');
    add('Words', 'Palavras', 'Palabras', 'Parole', 'Mots');
    add('Vocabulary Match', 'Combinação de vocabulário', 'Emparejar vocabulario', 'Abbinamento del vocabolario', 'Association de vocabulaire');
    add('WORDS · VOCABULARY MATCH', 'PALAVRAS · COMBINAÇÃO DE VOCABULÁRIO', 'PALABRAS · EMPAREJAR VOCABULARIO', 'PAROLE · ABBINAMENTO VOCABOLARIO', 'MOTS · ASSOCIATION DE VOCABULAIRE');
    add('WORDS · SET COMPLETE', 'PALAVRAS · LISTA CONCLUÍDA', 'PALABRAS · LISTA COMPLETADA', 'PAROLE · GRUPPO COMPLETATO', 'MOTS · SÉRIE TERMINÉE');
    add('Vocabulary set', 'Lista de vocabulário', 'Lista de vocabulario', 'Gruppo di vocaboli', 'Série de vocabulaire');
    add('VOCABULARY SET', 'LISTA DE VOCABULÁRIO', 'LISTA DE VOCABULARIO', 'GRUPPO DI VOCABOLI', 'SÉRIE DE VOCABULAIRE');
    add('Words', 'Palavras', 'Palabras', 'Parole', 'Mots');
    add('Choose a Topic', 'Escolha um tema', 'Elige un tema', 'Scegli un argomento', 'Choisissez un thème');
    add('Topic Progress', 'Progresso dos temas', 'Progreso de los temas', 'Progressi degli argomenti', 'Progression des thèmes');
    add('HOW TO PLAY', 'COMO JOGAR', 'CÓMO JUGAR', 'COME SI GIOCA', 'COMMENT JOUER');
    add('BACK', 'VOLTAR', 'VOLVER', 'INDIETRO', 'RETOUR');
    add('Back', 'Voltar', 'Volver', 'Indietro', 'Retour');
    add('BACK TO TOPIC', 'VOLTAR AO TEMA', 'VOLVER AL TEMA', 'TORNA ALL’ARGOMENTO', 'RETOUR AU THÈME');
    add('Back to Words', 'Voltar para Palavras', 'Volver a Palabras', 'Torna alle Parole', 'Retour aux mots');
    add('Back to Numbers', 'Voltar para Números', 'Volver a Números', 'Torna ai Numeri', 'Retour aux nombres');
    add('Next Level', 'Próximo nível', 'Siguiente nivel', 'Livello successivo', 'Niveau suivant');
    add('NUMBER PRACTICE', 'PRÁTICA DE NÚMEROS', 'PRÁCTICA DE NÚMEROS', 'ESERCIZI CON I NUMERI', 'EXERCICES SUR LES NOMBRES');
    add('PRACTICE YOUR WAY', 'PRATIQUE DO SEU JEITO', 'PRACTICA A TU MANERA', 'ESERCITATI A MODO TUO', 'ENTRAÎNEZ-VOUS À VOTRE FAÇON');
    add('Choose a word game', 'Escolha um jogo de palavras', 'Elige un juego de palabras', 'Scegli un gioco di parole', 'Choisissez un jeu de mots');
    add('Choose a game', 'Escolha um jogo', 'Elige un juego', 'Scegli un gioco', 'Choisissez un jeu');
    add('Choose a level', 'Escolha um nível', 'Elige un nivel', 'Scegli un livello', 'Choisissez un niveau');
    add('Choose a set', 'Escolha uma lista', 'Elige una lista', 'Scegli un gruppo', 'Choisissez une série');
    add('WORD', 'PALAVRA', 'PALABRA', 'PAROLA', 'MOT');
    add('Words that describe people, objects and situations', 'Palavras para descrever pessoas, objetos e situações', 'Palabras para describir personas, objetos y situaciones', 'Parole per descrivere persone, oggetti e situazioni', 'Des mots pour décrire les personnes, les objets et les situations');
    add('Common emotions and ways to describe how you feel', 'Emoções comuns e formas de descrever como você se sente', 'Emociones habituales y formas de describir cómo te sientes', 'Emozioni comuni e modi per descrivere come ti senti', 'Émotions courantes et façons de décrire ce que vous ressentez');
    add('Common objects and tools you use in the kitchen', 'Objetos e utensílios comuns usados na cozinha', 'Objetos y utensilios habituales de cocina', 'Oggetti e utensili comuni che si usano in cucina', 'Objets et ustensiles courants de la cuisine');
    add('Common objects you use in the kitchen', 'Objetos comuns usados na cozinha', 'Objetos habituales de la cocina', 'Oggetti comuni che si usano in cucina', 'Objets courants de la cuisine');
    add('Everyday objects commonly found in the bathroom', 'Objetos do dia a dia encontrados no banheiro', 'Objetos cotidianos del baño', 'Oggetti di uso quotidiano che si trovano in bagno', 'Objets courants de la salle de bains');
    add('Furniture and objects commonly found in a bedroom', 'Móveis e objetos comuns de um quarto', 'Muebles y objetos habituales de un dormitorio', 'Mobili e oggetti comuni di una camera da letto', 'Meubles et objets courants d’une chambre');
    add('Furniture and objects used in the living room', 'Móveis e objetos usados na sala de estar', 'Muebles y objetos de la sala de estar', 'Mobili e oggetti del soggiorno', 'Meubles et objets du salon');
    add('Rooms and areas found around a home', 'Cômodos e áreas de uma casa', 'Habitaciones y espacios de una casa', 'Stanze e ambienti della casa', 'Pièces et espaces de la maison');
    add('Basic and useful vocabulary for parts of the body', 'Vocabulário básico e útil sobre partes do corpo', 'Vocabulario básico y útil sobre las partes del cuerpo', 'Vocabolario di base e utile sulle parti del corpo', 'Vocabulaire de base utile sur les parties du corps');
    add('Clothes and accessories commonly worn in hot weather', 'Roupas e acessórios usados em dias quentes', 'Ropa y accesorios habituales para el calor', 'Abiti e accessori comuni per il caldo', 'Vêtements et accessoires courants par temps chaud');
    add('Clothes and accessories used to stay warm in cold weather', 'Roupas e acessórios para se aquecer no frio', 'Ropa y accesorios para abrigarse cuando hace frío', 'Abiti e accessori per stare al caldo quando fa freddo', 'Vêtements et accessoires pour rester au chaud');
    add('Light layers for mild and changing weather', 'Roupas leves para clima ameno e variável', 'Capas ligeras para un clima templado y cambiante', 'Abiti leggeri per un clima mite e variabile', 'Couches légères pour un temps doux et changeant');
    add('Essential words for navigating an airport and taking a flight', 'Palavras essenciais para circular no aeroporto e embarcar', 'Palabras esenciales para moverse por un aeropuerto y tomar un vuelo', 'Parole essenziali per orientarsi in aeroporto e prendere un volo', 'Mots essentiels pour se repérer à l’aéroport et prendre un vol');
    add('Connect ideas and make sentences flow more naturally', 'Conecte ideias e deixe as frases mais naturais', 'Conecta ideas y haz que las frases fluyan con naturalidad', 'Collega le idee e rendi le frasi più naturali', 'Reliez les idées et rendez les phrases plus fluides');
    add('Easy and frequently used vocabulary', 'Vocabulário fácil e frequente', 'Vocabulario fácil y frecuente', 'Vocabolario semplice e frequente', 'Vocabulaire simple et courant');
    add('Less common and more challenging vocabulary', 'Vocabulário menos comum e mais desafiador', 'Vocabulario menos frecuente y más difícil', 'Vocabolario meno comune e più impegnativo', 'Vocabulaire moins courant et plus difficile');
    add('COMMON', 'COMUM', 'COMÚN', 'COMUNE', 'COURANT');
    add('ADVANCED', 'AVANÇADO', 'AVANZADO', 'AVANZATO', 'AVANCÉ');
    add('COMMON · 10 WORDS', 'COMUM · 10 PALAVRAS', 'COMÚN · 10 PALABRAS', 'COMUNE · 10 PAROLE', 'COURANT · 10 MOTS');
    add('Each volume uses a different word set.', 'Cada volume usa uma lista de palavras diferente.', 'Cada volumen usa una lista de palabras diferente.', 'Ogni volume usa un gruppo di parole diverso.', 'Chaque volume utilise une série de mots différente.');
    add('2 volumes · 12 words', '2 volumes · 12 palavras', '2 volúmenes · 12 palabras', '2 volumi · 12 parole', '2 volumes · 12 mots');
    add('2 volumes · 20 words', '2 volumes · 20 palavras', '2 volúmenes · 20 palabras', '2 volumi · 20 parole', '2 volumes · 20 mots');
    add('Airport Vocabulary', 'Vocabulário do aeroporto', 'Vocabulario del aeropuerto', 'Vocabolario dell’aeroporto', 'Vocabulaire de l’aéroport');
    add('Adjectives', 'Adjetivos', 'Adjetivos', 'Aggettivi', 'Adjectifs');
    add('Feelings', 'Sentimentos', 'Sentimientos', 'Emozioni', 'Émotions');
    add('Kitchen Objects', 'Objetos da cozinha', 'Objetos de cocina', 'Oggetti della cucina', 'Objets de cuisine');
    add('Bathroom Objects', 'Objetos do banheiro', 'Objetos del baño', 'Oggetti del bagno', 'Objets de salle de bains');
    add('Bedroom Objects', 'Objetos do quarto', 'Objetos del dormitorio', 'Oggetti della camera', 'Objets de la chambre');
    add('Living Room Objects', 'Objetos da sala de estar', 'Objetos de la sala de estar', 'Oggetti del soggiorno', 'Objets du salon');
    add('Body Parts', 'Partes do corpo', 'Partes del cuerpo', 'Parti del corpo', 'Parties du corps');
    add('Parts of the House', 'Partes da casa', 'Partes de la casa', 'Parti della casa', 'Parties de la maison');
    add('Summer Clothes', 'Roupas de verão', 'Ropa de verano', 'Abbigliamento estivo', 'Vêtements d’été');
    add('Winter Clothes', 'Roupas de inverno', 'Ropa de invierno', 'Abbigliamento invernale', 'Vêtements d’hiver');
    add('Spring / Autumn Clothes', 'Roupas de primavera / outono', 'Ropa de primavera / otoño', 'Abbigliamento primavera / autunno', 'Vêtements de printemps / automne');
    add('Linking Words', 'Palavras de ligação', 'Conectores', 'Connettivi', 'Mots de liaison');
    add('Show pronunciation before answering', 'Mostrar pronúncia antes de responder', 'Mostrar pronunciación antes de responder', 'Mostra la pronuncia prima di rispondere', 'Afficher la prononciation avant de répondre');
    add('FIND MICROPHONES', 'BUSCAR MICROFONES', 'BUSCAR MICRÓFONOS', 'CERCA MICROFONI', 'RECHERCHER LES MICROPHONES');
    add('LISTEN', 'OUÇA', 'ESCUCHA', 'ASCOLTA', 'ÉCOUTER');
    add('Ready?', 'Pronto?', '¿Listo?', 'Pronto?', 'Prêt ?');
    add('Continue', 'Continuar', 'Continuar', 'Continua', 'Continuer');
    add('Loading...', 'Carregando...', 'Cargando...', 'Caricamento...', 'Chargement…');
    add('Saving...', 'Salvando...', 'Guardando...', 'Salvataggio...', 'Enregistrement…');
    add('Sending...', 'Enviando...', 'Enviando...', 'Invio...', 'Envoi…');
    add('Logging in...', 'Entrando...', 'Iniciando sesión...', 'Accesso in corso...', 'Connexion…');
    add('Creating account...', 'Criando conta...', 'Creando cuenta...', 'Creazione account...', 'Création du compte…');
    add('Checking...', 'Verificando...', 'Comprobando...', 'Verifica...', 'Vérification…');
    add('Could not save your score. Check your connection or local storage, then try again.', 'Não foi possível salvar sua pontuação. Verifique a conexão ou o armazenamento local e tente novamente.', 'No se pudo guardar tu puntuación. Comprueba la conexión o el almacenamiento local e inténtalo de nuevo.', 'Impossibile salvare il punteggio. Controlla la connessione o la memoria locale e riprova.', 'Impossible d’enregistrer votre score. Vérifiez la connexion ou le stockage local, puis réessayez.');
    add('Try Again', 'Tentar novamente', 'Intentar de nuevo', 'Riprova', 'Réessayer');
    add('Send reset link', 'Enviar link de redefinição', 'Enviar enlace de restablecimiento', 'Invia il link di reimpostazione', 'Envoyer le lien de réinitialisation');
    add('Please enter your email', 'Digite seu e-mail', 'Escribe tu correo electrónico', 'Inserisci la tua e-mail', 'Saisissez votre e-mail');
    add('Please enter your email address.', 'Digite seu endereço de e-mail.', 'Escribe tu dirección de correo electrónico.', 'Inserisci il tuo indirizzo e-mail.', 'Saisissez votre adresse e-mail.');
    add('Please enter a valid email address.', 'Digite um endereço de e-mail válido.', 'Escribe una dirección de correo válida.', 'Inserisci un indirizzo e-mail valido.', 'Saisissez une adresse e-mail valide.');
    add('Please enter your password', 'Digite sua senha', 'Escribe tu contraseña', 'Inserisci la password', 'Saisissez votre mot de passe');
    add('Please enter a password', 'Digite uma senha', 'Escribe una contraseña', 'Inserisci una password', 'Saisissez un mot de passe');
    add('No account found with this email', 'Nenhuma conta encontrada com este e-mail', 'No se encontró ninguna cuenta con este correo', 'Nessun account trovato con questa e-mail', 'Aucun compte trouvé avec cette adresse e-mail');
    add('Incorrect password', 'Senha incorreta', 'Contraseña incorrecta', 'Password errata', 'Mot de passe incorrect');
    add('Incorrect email or password', 'E-mail ou senha incorretos', 'Correo o contraseña incorrectos', 'E-mail o password errati', 'Adresse e-mail ou mot de passe incorrect');
    add('Invalid email format', 'Formato de e-mail inválido', 'Formato de correo no válido', 'Formato e-mail non valido', 'Format d’adresse e-mail invalide');
    add('Too many attempts. Please wait and try again.', 'Muitas tentativas. Aguarde e tente novamente.', 'Demasiados intentos. Espera e vuelve a intentarlo.', 'Troppi tentativi. Attendi e riprova.', 'Trop de tentatives. Patientez et réessayez.');
    add('Login failed', 'Não foi possível entrar', 'No se pudo iniciar sesión', 'Accesso non riuscito', 'Échec de la connexion');
    add('Please enter your name', 'Digite seu nome', 'Escribe tu nombre', 'Inserisci il tuo nome', 'Saisissez votre nom');
    add('Your name must be 50 characters or fewer', 'Seu nome deve ter no máximo 50 caracteres', 'Tu nombre debe tener 50 caracteres o menos', 'Il nome deve contenere al massimo 50 caratteri', 'Votre nom doit comporter 50 caractères maximum');
    add('Password must be at least 6 characters', 'A senha deve ter pelo menos 6 caracteres', 'La contraseña debe tener al menos 6 caracteres', 'La password deve contenere almeno 6 caratteri', 'Le mot de passe doit comporter au moins 6 caractères');
    add('Email already registered', 'Este e-mail já está cadastrado', 'Este correo ya está registrado', 'E-mail già registrata', 'Cette adresse e-mail est déjà enregistrée');
    add('Password too weak (min 6 chars)', 'Senha muito fraca (mínimo de 6 caracteres)', 'Contraseña demasiado débil (mínimo 6 caracteres)', 'Password troppo debole (almeno 6 caratteri)', 'Mot de passe trop faible (6 caractères minimum)');
    add('Email registration is not enabled.', 'O cadastro por e-mail não está ativado.', 'El registro por correo no está habilitado.', 'La registrazione via e-mail non è attiva.', 'L’inscription par e-mail n’est pas activée.');
    add('Registration failed', 'Não foi possível criar a conta', 'No se pudo crear la cuenta', 'Registrazione non riuscita', 'Échec de la création du compte');
    add('Could not sign out. Please try again.', 'Não foi possível sair da conta. Tente novamente.', 'No se pudo cerrar la sesión. Inténtalo de nuevo.', 'Impossibile uscire dall’account. Riprova.', 'Impossible de vous déconnecter. Réessayez.');
    add('If an account exists for this email, a password reset link has been sent. Check your inbox and spam folder.', 'Se houver uma conta com este e-mail, enviamos um link para redefinir a senha. Confira a caixa de entrada e o spam.', 'Si existe una cuenta con este correo, se ha enviado un enlace para restablecer la contraseña. Revisa la bandeja de entrada y el spam.', 'Se esiste un account con questa e-mail, è stato inviato un link per reimpostare la password. Controlla la posta in arrivo e lo spam.', 'Si un compte existe pour cette adresse, un lien de réinitialisation a été envoyé. Vérifiez votre boîte de réception et les courriers indésirables.');
    add('Too many reset requests. Wait a little before trying again.', 'Muitos pedidos de redefinição. Aguarde um pouco e tente novamente.', 'Demasiadas solicitudes de restablecimiento. Espera un poco e inténtalo de nuevo.', 'Troppe richieste di reimpostazione. Attendi un po’ e riprova.', 'Trop de demandes de réinitialisation. Patientez un peu, puis réessayez.');
    add('Network error while sending the reset email.', 'Erro de rede ao enviar o e-mail de redefinição.', 'Error de red al enviar el correo de restablecimiento.', 'Errore di rete durante l’invio dell’e-mail di reimpostazione.', 'Erreur réseau lors de l’envoi de l’e-mail de réinitialisation.');
    add('Password reset is not enabled for this project.', 'A redefinição de senha não está ativada neste projeto.', 'El restablecimiento de contraseña no está habilitado en este proyecto.', 'La reimpostazione della password non è attiva per questo progetto.', 'La réinitialisation du mot de passe n’est pas activée pour ce projet.');
    add('Could not send the reset email. Please try again.', 'Não foi possível enviar o e-mail de redefinição. Tente novamente.', 'No se pudo enviar el correo de restablecimiento. Inténtalo de nuevo.', 'Impossibile inviare l’e-mail di reimpostazione. Riprova.', 'Impossible d’envoyer l’e-mail de réinitialisation. Réessayez.');
    add('Too many verification requests. Wait a little before trying again.', 'Muitos pedidos de verificação. Aguarde um pouco e tente novamente.', 'Demasiadas solicitudes de verificación. Espera un poco e inténtalo de nuevo.', 'Troppe richieste di verifica. Attendi un po’ e riprova.', 'Trop de demandes de vérification. Patientez un peu, puis réessayez.');
    add('Network error while sending the verification email.', 'Erro de rede ao enviar o e-mail de verificação.', 'Error de red al enviar el correo de verificación.', 'Errore di rete durante l’invio dell’e-mail di verifica.', 'Erreur réseau lors de l’envoi de l’e-mail de vérification.');
    add('This account has been disabled.', 'Esta conta foi desativada.', 'Esta cuenta ha sido desactivada.', 'Questo account è stato disattivato.', 'Ce compte a été désactivé.');
    add('The verification link domain is not authorized in Firebase.', 'O domínio do link de verificação não está autorizado no Firebase.', 'El dominio del enlace de verificación no está autorizado en Firebase.', 'Il dominio del link di verifica non è autorizzato in Firebase.', 'Le domaine du lien de vérification n’est pas autorisé dans Firebase.');
    add('The verification link configuration is invalid.', 'A configuração do link de verificação é inválida.', 'La configuración del enlace de verificación no es válida.', 'La configurazione del link di verifica non è valida.', 'La configuration du lien de vérification est invalide.');
    add('The verification link configuration is incomplete.', 'A configuração do link de verificação está incompleta.', 'La configuración del enlace de verificación está incompleta.', 'La configurazione del link di verifica è incompleta.', 'La configuration du lien de vérification est incomplète.');
    add('We could not send the verification email automatically.', 'Não foi possível enviar o e-mail de verificação automaticamente.', 'No se pudo enviar automáticamente el correo de verificación.', 'Impossibile inviare automaticamente l’e-mail di verifica.', 'L’e-mail de vérification n’a pas pu être envoyé automatiquement.');
    add('Could not resend the verification email. Please try again.', 'Não foi possível reenviar o e-mail de verificação. Tente novamente.', 'No se pudo reenviar el correo de verificación. Inténtalo de nuevo.', 'Impossibile inviare di nuovo l’e-mail di verifica. Riprova.', 'Impossible de renvoyer l’e-mail de vérification. Réessayez.');
    add('Sending verification email...', 'Enviando e-mail de verificação...', 'Enviando el correo de verificación...', 'Invio dell’e-mail di verifica...', 'Envoi de l’e-mail de vérification…');
    add('Verification email sent. Check your inbox.', 'E-mail de verificação enviado. Confira sua caixa de entrada.', 'Correo de verificación enviado. Revisa tu bandeja de entrada.', 'E-mail di verifica inviato. Controlla la posta in arrivo.', 'E-mail de vérification envoyé. Vérifiez votre boîte de réception.');
    add('Your session expired. Please log in again.', 'Sua sessão expirou. Entre novamente.', 'Tu sesión ha caducado. Inicia sesión de nuevo.', 'La sessione è scaduta. Accedi di nuovo.', 'Votre session a expiré. Veuillez vous reconnecter.');
    add('Email verified!', 'E-mail verificado!', '¡Correo verificado!', 'E-mail verificata!', 'E-mail vérifié !');
    add('Not verified yet. Open the link in your email, then try again.', 'Ainda não foi verificado. Abra o link enviado por e-mail e tente novamente.', 'Aún no está verificado. Abre el enlace del correo e inténtalo de nuevo.', 'Non è ancora verificata. Apri il link ricevuto via e-mail e riprova.', 'L’adresse n’est pas encore vérifiée. Ouvrez le lien reçu par e-mail, puis réessayez.');
    add('Could not check verification. Please try again.', 'Não foi possível verificar. Tente novamente.', 'No se pudo comprobar la verificación. Inténtalo de nuevo.', 'Impossibile controllare la verifica. Riprova.', 'Impossible de vérifier l’adresse. Réessayez.');
    add('A new verification email was sent.', 'Um novo e-mail de verificação foi enviado.', 'Se ha enviado un nuevo correo de verificación.', 'È stata inviata una nuova e-mail di verifica.', 'Un nouvel e-mail de vérification a été envoyé.');
    add('Type your answer below, or show the answer and listen to its American English pronunciation.', 'Digite sua resposta abaixo ou mostre a resposta e ouça sua pronúncia com a voz selecionada.', 'Escribe tu respuesta aquí o muestra la respuesta y escucha su pronunciación con la voz seleccionada.', 'Scrivi la risposta qui sotto oppure mostrala e ascolta la pronuncia con la voce selezionata.', 'Saisissez votre réponse ci-dessous ou affichez la réponse et écoutez sa prononciation avec la voix sélectionnée.');

    function normalize(value) {
        return String(value ?? '').replace(/\s+/g, ' ').trim();
    }

    function translateDynamic(source, localeId) {
        const exact = TEXT[source]?.[localeId];
        if (exact) return exact;

        let match = /^Close (global|device|qa|test) leaderboards$/.exec(source);
        if (match) {
            const labels = {
                global: { pt: 'Fechar classificações globais', es: 'Cerrar clasificaciones globales', it: 'Chiudi le classifiche globali', fr: 'Fermer les classements mondiaux' },
                device: { pt: 'Fechar classificações neste dispositivo', es: 'Cerrar clasificaciones de este dispositivo', it: 'Chiudi le classifiche su questo dispositivo', fr: 'Fermer les classements sur cet appareil' },
                qa: { pt: 'Fechar classificações de QA', es: 'Cerrar clasificaciones de QA', it: 'Chiudi le classifiche QA', fr: 'Fermer les classements QA' },
                test: { pt: 'Fechar classificações de teste', es: 'Cerrar clasificaciones de prueba', it: 'Chiudi le classifiche di test', fr: 'Fermer les classements de test' }
            };
            return labels[match[1]][localeId];
        }

        match = /^No scores yet for (.+)$/.exec(source);
        if (match) {
            const mode = translateDynamic(match[1], localeId);
            return {
                pt: `Ainda não há pontuações para ${mode}`,
                es: `Aún no hay puntuaciones para ${mode}`,
                it: `Non ci sono ancora punteggi per ${mode}`,
                fr: `Aucun score pour le moment : ${mode}`
            }[localeId];
        }

        match = /^(.+) selected\. Now choose its match\.$/.exec(source);
        if (match) return {
            pt: `${match[1]} selecionada. Agora escolha o par correspondente.`,
            es: `${match[1]} seleccionada. Ahora elige su pareja.`,
            it: `${match[1]} selezionata. Ora scegli il suo abbinamento.`,
            fr: `${match[1]} sélectionné. Choisissez maintenant son association.`
        }[localeId];

        match = /^(\d+) reviewed this session\.$/.exec(source);
        if (match) {
            const count = Number(match[1]);
            return {
                pt: `${count} ${count === 1 ? 'palavra revisada' : 'palavras revisadas'} nesta sessão.`,
                es: `${count} ${count === 1 ? 'palabra repasada' : 'palabras repasadas'} en esta sesión.`,
                it: `${count} ${count === 1 ? 'parola ripassata' : 'parole ripassate'} in questa sessione.`,
                fr: `${count} ${count === 1 ? 'mot révisé' : 'mots révisés'} pendant cette session.`
            }[localeId];
        }

        match = /^(\d+) of up to (\d+) words in this review\.$/.exec(source);
        if (match) return {
            pt: `${match[1]} de até ${match[2]} palavras nesta revisão.`,
            es: `${match[1]} de hasta ${match[2]} palabras en este repaso.`,
            it: `${match[1]} di massimo ${match[2]} parole in questo ripasso.`,
            fr: `${match[1]} mots sur ${match[2]} au maximum pour cette révision.`
        }[localeId];

        match = /^Your score did not beat the existing (test|QA|online) leaderboard record for (.+); the previous best remains\.$/.exec(source);
        if (match) {
            const places = {
                test: { pt: 'classificação de teste', es: 'clasificación de prueba', it: 'classifica di test', fr: 'classement de test' },
                QA: { pt: 'classificação de QA', es: 'clasificación de QA', it: 'classifica QA', fr: 'classement QA' },
                online: { pt: 'classificação online', es: 'clasificación en línea', it: 'classifica online', fr: 'classement en ligne' }
            };
            const messages = {
                pt: `Sua pontuação não superou o recorde da ${places[match[1]].pt} para ${match[2]}; o melhor resultado continua valendo.`,
                es: `Tu puntuación no superó el récord de la ${places[match[1]].es} de ${match[2]}; se conserva el mejor resultado.`,
                it: `Il tuo punteggio non ha superato il record della ${places[match[1]].it} per ${match[2]}; resta valido il risultato migliore.`,
                fr: `Votre score n’a pas dépassé le record du ${places[match[1]].fr} pour ${match[2]} ; le meilleur résultat est conservé.`
            };
            return messages[localeId];
        }

        match = /^Score saved on this device as (.+)\. We could not confirm whether it was added to the shared leaderboard\.$/.exec(source);
        if (match) return {
            pt: `Pontuação salva neste dispositivo para ${match[1]}. Não foi possível confirmar se ela entrou na classificação compartilhada.`,
            es: `Puntuación guardada en este dispositivo para ${match[1]}. No se pudo confirmar si se añadió a la clasificación compartida.`,
            it: `Punteggio salvato su questo dispositivo per ${match[1]}. Non è stato possibile confermare l’aggiunta alla classifica condivisa.`,
            fr: `Score enregistré sur cet appareil pour ${match[1]}. Impossible de confirmer son ajout au classement partagé.`
        }[localeId];

        match = /^Score saved to the local Firebase test environment as (.+)\. It will not appear on the online leaderboard\.$/.exec(source);
        if (match) return {
            pt: `Pontuação salva no ambiente local de teste do Firebase para ${match[1]}. Ela não aparecerá na classificação online.`,
            es: `Puntuación guardada en el entorno local de pruebas de Firebase para ${match[1]}. No aparecerá en la clasificación en línea.`,
            it: `Punteggio salvato nell’ambiente locale di test Firebase per ${match[1]}. Non apparirà nella classifica online.`,
            fr: `Score enregistré dans l’environnement de test Firebase local pour ${match[1]}. Il n’apparaîtra pas dans le classement en ligne.`
        }[localeId];

        match = /^Score saved to the separate QA Firebase project as (.+)\. It will not appear on the production leaderboard\.$/.exec(source);
        if (match) return {
            pt: `Pontuação salva no projeto Firebase separado de QA para ${match[1]}. Ela não aparecerá na classificação de produção.`,
            es: `Puntuación guardada en el proyecto de QA separado de Firebase para ${match[1]}. No aparecerá en la clasificación de producción.`,
            it: `Punteggio salvato nel progetto Firebase QA separato per ${match[1]}. Non apparirà nella classifica di produzione.`,
            fr: `Score enregistré dans le projet Firebase QA séparé pour ${match[1]}. Il n’apparaîtra pas dans le classement de production.`
        }[localeId];

        match = /^Score saved online as (.+)\.$/.exec(source);
        if (match) return {
            pt: `Pontuação salva online para ${match[1]}.`,
            es: `Puntuación guardada en línea para ${match[1]}.`,
            it: `Punteggio salvato online per ${match[1]}.`,
            fr: `Score enregistré en ligne pour ${match[1]}.`
        }[localeId];

        match = /^(.+) \((auth\/[a-z-]+|unknown-error)\)$/.exec(source);
        if (match) {
            const translatedMessage = translateDynamic(match[1], localeId);
            if (translatedMessage) return `${translatedMessage} (${match[2]})`;
        }

        match = /^Listen to (.+) in American English$/.exec(source);
        if (match) {
            const prompts = {
                pt: `Ouça ${match[1]} com a voz selecionada`,
                es: `Escucha ${match[1]} con la voz seleccionada`,
                it: `Ascolta ${match[1]} con la voce selezionata`,
                fr: `Écoutez ${match[1]} avec la voix sélectionnée`
            };
            return prompts[localeId];
        }

        match = /^Listen to the English pronunciation for (.+)$/.exec(source);
        if (match) {
            const prompts = {
                pt: `Ouça a pronúncia de ${match[1]} com a voz selecionada`,
                es: `Escucha la pronunciación de ${match[1]} con la voz seleccionada`,
                it: `Ascolta la pronuncia di ${match[1]} con la voce selezionata`,
                fr: `Écoutez la prononciation de ${match[1]} avec la voix sélectionnée`
            };
            return prompts[localeId];
        }

        match = /^(\d+) games$/.exec(source);
        if (match) {
            const count = Number(match[1]);
            const forms = {
                pt: `${count} jogos`, es: `${count} juegos`, it: `${count} giochi`, fr: `${count} jeux`
            };
            return forms[localeId];
        }

        match = /^(\d+) words?$/.exec(source);
        if (match) {
            const count = Number(match[1]);
            const words = {
                pt: ['palavra', 'palavras'], es: ['palabra', 'palabras'],
                it: ['parola', 'parole'], fr: ['mot', 'mots']
            };
            return `${count} ${words[localeId][count === 1 ? 0 : 1]}`;
        }

        match = /^(\d+) volumes? · (\d+) words$/.exec(source);
        if (match) {
            const volumeCount = Number(match[1]);
            const wordCount = Number(match[2]);
            const volume = {
                pt: `volume${volumeCount === 1 ? '' : 's'}`,
                es: volumeCount === 1 ? 'volumen' : 'volúmenes',
                it: volumeCount === 1 ? 'volume' : 'volumi',
                fr: `volume${volumeCount === 1 ? '' : 's'}`
            }[localeId];
            const word = { pt: 'palavras', es: 'palabras', it: 'parole', fr: 'mots' }[localeId];
            return `${volumeCount} ${volume} · ${wordCount} ${word}`;
        }

        match = /^Volume (\d+)$/i.exec(source);
        if (match) {
            const volume = { pt: 'Volume', es: 'Volumen', it: 'Volume', fr: 'Volume' }[localeId];
            return `${volume} ${match[1]}`;
        }

        match = /^(EASY|COMMON|ADVANCED) · VOLUME (\d+) · (\d+) WORDS?$/i.exec(source);
        if (match) {
            const levels = {
                EASY: { pt: 'FÁCIL', es: 'FÁCIL', it: 'FACILE', fr: 'FACILE' },
                COMMON: { pt: 'COMUM', es: 'COMÚN', it: 'COMUNE', fr: 'COURANT' },
                ADVANCED: { pt: 'AVANÇADO', es: 'AVANZADO', it: 'AVANZATO', fr: 'AVANCÉ' }
            };
            const volume = { pt: 'VOLUME', es: 'VOLUMEN', it: 'VOLUME', fr: 'VOLUME' }[localeId];
            const word = { pt: 'PALAVRAS', es: 'PALABRAS', it: 'PAROLE', fr: 'MOTS' }[localeId];
            return `${levels[match[1].toUpperCase()][localeId]} · ${volume} ${match[2]} · ${match[3]} ${word}`;
        }

        match = /^(Simple Verbs|Regular Verbs|Irregular Verbs) (\d+)$/i.exec(source);
        if (match) {
            const labels = {
                'simple verbs': { pt: 'Verbos simples', es: 'Verbos simples', it: 'Verbi semplici', fr: 'Verbes simples' },
                'regular verbs': { pt: 'Verbos regulares', es: 'Verbos regulares', it: 'Verbi regolari', fr: 'Verbes réguliers' },
                'irregular verbs': { pt: 'Verbos irregulares', es: 'Verbos irregulares', it: 'Verbi irregolari', fr: 'Verbes irréguliers' }
            };
            return `${labels[match[1].toLowerCase()][localeId]} ${match[2]}`;
        }

        match = /^Choose a (.+) Volume$/.exec(source);
        if (match) {
            const levels = {
                easy: { pt: 'fácil', es: 'fácil', it: 'facile', fr: 'facile' },
                common: { pt: 'comum', es: 'común', it: 'comune', fr: 'courant' },
                advanced: { pt: 'avançado', es: 'avanzado', it: 'avanzato', fr: 'avancé' }
            };
            const level = levels[match[1].toLowerCase()];
            if (level) {
                const choose = { pt: 'Escolha um volume', es: 'Elige un volumen', it: 'Scegli un volume', fr: 'Choisissez un volume' };
                return `${choose[localeId]} ${level[localeId]}`;
            }
        }

        match = /^(.+?) · (\d+) WORDS?$/i.exec(source);
        if (match) {
            const labels = {
                easy: { pt: 'FÁCIL', es: 'FÁCIL', it: 'FACILE', fr: 'FACILE' },
                common: { pt: 'COMUM', es: 'COMÚN', it: 'COMUNE', fr: 'COURANT' },
                advanced: { pt: 'AVANÇADO', es: 'AVANZADO', it: 'AVANZATO', fr: 'AVANCÉ' }
            };
            const level = labels[match[1].toLowerCase()];
            const word = { pt: 'PALAVRAS', es: 'PALABRAS', it: 'PAROLE', fr: 'MOTS' };
            if (level) return `${level[localeId]} · ${match[2]} ${word[localeId]}`;
        }

        match = /^(\d+) due$/.exec(source);
        if (match) {
            const count = Number(match[1]);
            const forms = {
                pt: `${count} pendente${count === 1 ? '' : 's'}`,
                es: `${count} pendiente${count === 1 ? '' : 's'}`,
                it: `${count} da ripassare`,
                fr: `${count} à réviser`
            };
            return forms[localeId];
        }

        match = /^(Highest|Best):\s*(.+)$/.exec(source);
        if (match) {
            const label = translateDynamic(`${match[1]}:`, localeId);
            return `${label} ${match[2]}`;
        }

        const labels = {
            pt: { 'Highest:': 'Maior:', 'Best:': 'Recorde:' },
            es: { 'Highest:': 'Máximo:', 'Best:': 'Récord:' },
            it: { 'Highest:': 'Massimo:', 'Best:': 'Record:' },
            fr: { 'Highest:': 'Maximum :', 'Best:': 'Record :' }
        };
        if (labels[localeId]?.[source]) return labels[localeId][source];

        match = /^(Resend available in|Send again in) (\d+)s$/.exec(source);
        if (match) {
            const seconds = match[2];
            const phrases = {
                pt: `Reenviar em ${seconds}s`,
                es: `Reenviar en ${seconds}s`,
                it: `Invia di nuovo tra ${seconds}s`,
                fr: `Renvoyer dans ${seconds}s`
            };
            return phrases[localeId];
        }
        return null;
    }

    function translateText(source, locale = activeLocale) {
        const normalized = normalize(source);
        if (!normalized || locale === 'en-US') return source;
        const localeId = LOCALES[locale]?.id;
        const translated = translateDynamic(normalized, localeId);
        if (!translated) return source;

        const leading = String(source).match(/^\s*/)?.[0] || '';
        const trailing = String(source).match(/\s*$/)?.[0] || '';
        return `${leading}${translated}${trailing}`;
    }

    function translateTextNode(node, locale) {
        if (node.parentElement?.closest?.('[data-locale-skip]')) return;

        const current = node.nodeValue;
        const lastTranslated = translatedText.get(node);
        if (!originalText.has(node) || (lastTranslated !== undefined && current !== lastTranslated)) {
            originalText.set(node, current);
        }
        const source = originalText.get(node);
        const translated = translateText(source, locale);
        translatedText.set(node, translated);
        if (node.nodeValue !== translated) node.nodeValue = translated;
    }

    function translateAttributes(element, locale) {
        let values = originalAttributes.get(element);
        let translatedValues = translatedAttributes.get(element);
        for (const attribute of TRANSLATABLE_ATTRIBUTES) {
            if (!element.hasAttribute?.(attribute)) continue;
            if (!values) {
                values = new Map();
                originalAttributes.set(element, values);
            }
            if (!translatedValues) {
                translatedValues = new Map();
                translatedAttributes.set(element, translatedValues);
            }
            const current = element.getAttribute(attribute);
            const lastTranslated = translatedValues.get(attribute);
            if (!values.has(attribute) || (lastTranslated !== undefined && current !== lastTranslated)) {
                values.set(attribute, current);
            }
            const source = values.get(attribute);
            const translated = translateText(source, locale);
            translatedValues.set(attribute, translated);
            if (translated !== current) element.setAttribute(attribute, translated);
        }
    }

    function translateNode(node, locale) {
        if (!node) return;
        if (node.nodeType === 3) {
            translateTextNode(node, locale);
            return;
        }
        if (node.nodeType !== 1 && node.nodeType !== 9 && node.nodeType !== 11) return;
        if (node.nodeType === 1) {
            if (node.matches?.('[data-locale-skip]')) return;
            translateAttributes(node, locale);
        }
        for (const child of node.childNodes || []) translateNode(child, locale);
    }

    function getActiveLocale() {
        return activeLocale;
    }

    function getLocaleInfo(locale = activeLocale) {
        return LOCALES[locale] || LOCALES['en-US'];
    }

    function updateLocalizedBrands(locale) {
        const labels = BRAND_LABELS[locale] || BRAND_LABELS['en-US'];
        root.document.querySelectorAll('[data-app-localized-brand]').forEach((brand) => {
            const main = brand.querySelector('[data-app-brand-main]');
            const ending = brand.querySelector('[data-app-brand-ending]');
            if (main) main.textContent = labels[0];
            if (ending) ending.textContent = labels[1];
        });
    }

    function updateLocalePickers(locale) {
        const info = getLocaleInfo(locale);
        const pickerCopy = LOCALE_CONTROL_COPY[locale] || LOCALE_CONTROL_COPY['en-US'];
        const optionLabels = LANGUAGE_OPTION_LABELS[locale] || LANGUAGE_OPTION_LABELS['en-US'];
        root.document.querySelectorAll('[data-app-locale-picker]').forEach((picker) => {
            const trigger = picker.querySelector('[data-app-locale-trigger]');
            const activeLabel = picker.querySelector('[data-app-locale-active-label]');
            const flag = picker.querySelector('[data-app-locale-flag]');
            const listbox = picker.querySelector('[role="listbox"]');
            if (activeLabel) activeLabel.textContent = info.name;
            if (listbox) listbox.setAttribute('aria-label', pickerCopy.listLabel);
            if (flag) {
                flag.className = 'language-flag language-flag--' + info.flagClass;
                flag.setAttribute('aria-label', pickerCopy.flags[info.flagClass]);
            }
            picker.querySelectorAll('[data-app-locale-option]').forEach((option) => {
                const optionLocale = option.dataset.appLocaleOption;
                const selected = optionLocale === locale;
                const optionLabel = option.querySelector('[data-app-locale-option-label]');
                option.setAttribute('aria-selected', String(selected));
                option.tabIndex = selected ? 0 : -1;
                if (optionLabel && optionLabels[optionLocale]) {
                    optionLabel.textContent = optionLabels[optionLocale];
                }
            });
            if (trigger) trigger.setAttribute('aria-label', `${info.name}, ${pickerCopy.change}`);
        });
    }

    function closeLocalePicker(picker, { restoreFocus = false } = {}) {
        if (!picker) return;
        const trigger = picker.querySelector('[data-app-locale-trigger]');
        const menu = picker.querySelector('[role="listbox"]');
        if (menu) menu.hidden = true;
        trigger?.setAttribute('aria-expanded', 'false');
        if (restoreFocus) trigger?.focus();
    }

    function openLocalePicker(picker, direction = 0) {
        if (!picker) return;
        const trigger = picker.querySelector('[data-app-locale-trigger]');
        const menu = picker.querySelector('[role="listbox"]');
        const options = Array.from(picker.querySelectorAll('[data-app-locale-option]'));
        if (!trigger || !menu || !options.length) return;
        menu.hidden = false;
        trigger.setAttribute('aria-expanded', 'true');
        const selectedIndex = Math.max(0, options.findIndex((option) => option.getAttribute('aria-selected') === 'true'));
        options[selectedIndex].focus();
        if (direction !== 0) {
            const nextIndex = (selectedIndex + direction + options.length) % options.length;
            options[nextIndex].focus();
        }
    }

    function moveLocaleOption(picker, currentOption, offset) {
        const options = Array.from(picker.querySelectorAll('[data-app-locale-option]'));
        if (!options.length) return;
        const currentIndex = Math.max(0, options.indexOf(currentOption));
        const nextIndex = (currentIndex + offset + options.length) % options.length;
        options[nextIndex].focus();
    }

    function setLocale(locale, { persist = true } = {}) {
        if (!LOCALES[locale] || !root.document?.body) return false;
        activeLocale = locale;
        root.document.documentElement?.setAttribute('lang', locale);
        root.document.body.dataset.locale = getLocaleInfo(locale).id;
        root.document.body.dataset.localeTag = locale;
        if (root.document.title) root.document.title = translateText('ENL - English Next Level', locale);
        updateLocalizedBrands(locale);
        updateLocalePickers(locale);
        translateNode(root.document.body, locale);

        if (persist) {
            try {
                root.localStorage?.setItem(STORAGE_KEY, locale);
            } catch {
                // The language still applies for the current page when storage is blocked.
            }
        }

        if (typeof root.dispatchEvent === 'function' && typeof root.CustomEvent === 'function') {
            root.dispatchEvent(new root.CustomEvent('enl:locale-change', {
                detail: { locale, language: locale.split('-')[0], info: getLocaleInfo(locale) }
            }));
        }
        return true;
    }

    function initialize() {
        if (initialized || !root.document?.body) return;
        initialized = true;
        let savedLocale = 'en-US';
        try {
            const candidate = root.localStorage?.getItem(STORAGE_KEY);
            if (LOCALES[candidate]) savedLocale = candidate;
        } catch {
            // Storage can be disabled in private browsing; English remains the default.
        }

        root.document.addEventListener('click', (event) => {
            const option = event.target?.closest?.('[data-app-locale-option]');
            if (option) {
                setLocale(option.dataset.appLocaleOption);
                closeLocalePicker(option.closest('[data-app-locale-picker]'), { restoreFocus: true });
                return;
            }

            const trigger = event.target?.closest?.('[data-app-locale-trigger]');
            if (trigger) {
                const picker = trigger.closest('[data-app-locale-picker]');
                if (trigger.getAttribute('aria-expanded') === 'true') closeLocalePicker(picker);
                else openLocalePicker(picker);
                return;
            }

            root.document.querySelectorAll('[data-app-locale-picker]').forEach((picker) => {
                if (!picker.contains(event.target)) closeLocalePicker(picker);
            });
        });

        root.document.addEventListener('keydown', (event) => {
            const trigger = event.target?.closest?.('[data-app-locale-trigger]');
            const option = event.target?.closest?.('[data-app-locale-option]');
            if (trigger && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
                event.preventDefault();
                openLocalePicker(trigger.closest('[data-app-locale-picker]'), event.key === 'ArrowUp' ? -1 : 0);
                return;
            }
            if (!option) return;
            const picker = option.closest('[data-app-locale-picker]');
            const options = Array.from(picker?.querySelectorAll('[data-app-locale-option]') || []);
            if (event.key === 'Escape') {
                event.preventDefault();
                closeLocalePicker(picker, { restoreFocus: true });
            } else if (event.key === 'ArrowDown') {
                event.preventDefault();
                moveLocaleOption(picker, option, 1);
            } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                moveLocaleOption(picker, option, -1);
            } else if (event.key === 'Home' && options.length) {
                event.preventDefault();
                options[0].focus();
            } else if (event.key === 'End' && options.length) {
                event.preventDefault();
                options[options.length - 1].focus();
            } else if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                option.click();
            }
        });

        if (typeof root.MutationObserver === 'function') {
            observer = new root.MutationObserver((records) => {
                for (const record of records) {
                    if (record.type === 'characterData') translateTextNode(record.target, activeLocale);
                    if (record.type === 'attributes') translateAttributes(record.target, activeLocale);
                    for (const node of record.addedNodes || []) translateNode(node, activeLocale);
                }
            });
            observer.observe(root.document.body, {
                subtree: true,
                childList: true,
                characterData: true,
                attributes: true,
                attributeFilter: TRANSLATABLE_ATTRIBUTES
            });
        }
        setLocale(savedLocale, { persist: false });
    }

    return Object.freeze({
        initialize,
        getActiveLocale,
        getLocaleInfo,
        getSpeechLocale: getActiveLocale,
        setLocale,
        translateText,
        locales: LOCALES
    });
});
