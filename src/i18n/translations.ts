import type { Locale } from '../types/game';

export interface Translations {
  brand: {
    name: string;
    tagline: string;
    shortTagline: string;
  };
  languageModal: {
    title: string;
    subtitle: string;
    english: string;
    spanish: string;
    note: string;
  };
  nav: {
    daily: string;
    explore: string;
    friends: string;
    progress: string;
    settings: string;
  };
  common: {
    loading: string;
    errorTitle: string;
    retry: string;
    offlineBanner: string;
    demoBanner: string;
    guestBadge: string;
    close: string;
    save: string;
    copy: string;
    copied: string;
    back: string;
    questionsCount: (n: number) => string;
    secondsShort: (s: number) => string;
    provisionalBadge: string;
    officialBadge: string;
  };
  home: {
    dailyEyebrow: string;
    dailyTitle: string;
    dailyDesc: string;
    playDaily: string;
    continueDaily: string;
    viewResults: string;
    resetsIn: string;
    streakLabel: string;
    daysCount: (n: number) => string;
    howItWorksTitle: string;
    rule1Title: string;
    rule1Body: string;
    rule2Title: string;
    rule2Body: string;
    rule3Title: string;
    rule3Body: string;
    categoryDailiesTitle: string;
    explorePreviewTitle: string;
    seeAll: string;
  };
  play: {
    questionProgress: (current: number, total: number) => string;
    inputLabel: string;
    inputPlaceholder: string;
    oneWordHint: string;
    submitWord: string;
    skipQuestion: string;
    submitting: string;
    timeUp: string;
    receiptSaved: string;
    finishTitle: string;
    finishSubtitle: string;
    finishButton: string;
    errors: {
      empty: string;
      multiple_words: string;
      too_long: string;
      invalid_chars: string;
      url_forbidden: string;
      numbers_only: string;
      submit_failed: string;
    };
    archetypes: {
      everyday_associations: string;
      general_knowledge: string;
      unexpected_connections: string;
      nature_science: string;
      cultural_knowledge: string;
      creative_thinking: string;
      specific_constraints: string;
      pop_culture: string;
    };
  };
  results: {
    title: string;
    totalScore: string;
    outOf: string;
    pendingTitle: string;
    pendingBody: string;
    provisionalNote: string;
    breakdownTitle: string;
    sharedBy: (c: number, n: number) => string;
    invalidLabel: string;
    tiers: {
      invalid: string;
      common: string;
      mid: string;
      uncommon: string;
      rare: string;
    };
    shareButton: string;
    whatsappButton: string;
    copySummary: string;
    leaderboardTitle: string;
    playAnother: string;
    youBadge: string;
  };
  explore: {
    title: string;
    subtitle: string;
    allCategories: string;
    treesSpotlightTitle: string;
    treesSpotlightDesc: string;
    dailySection: string;
    curatedSection: string;
    emptyState: string;
    startChallenge: string;
  };
  friends: {
    title: string;
    subtitle: string;
    yourCodeLabel: string;
    addFriendTitle: string;
    codePlaceholder: string;
    addButton: string;
    friendsListTitle: string;
    groupsTitle: string;
    createGroupTitle: string;
    groupNamePlaceholder: string;
    createGroupButton: string;
    membersCount: (n: number) => string;
    rankLabel: (r: number) => string;
    emptyFriends: string;
    emptyGroups: string;
    addedMessage: string;
    invalidCode: string;
    guestNotice: string;
  };
  progress: {
    title: string;
    subtitle: string;
    currentStreak: string;
    longestStreak: string;
    playedCount: string;
    historyTitle: string;
    emptyHistory: string;
    scorePending: string;
    accountTitle: string;
    guestAccountDesc: string;
    usernameLabel: string;
    languageTitle: string;
    interfaceLocaleLabel: string;
    contentLocaleLabel: string;
    changeLocaleHint: string;
    profileSaved: string;
  };
  share: {
    whatsappHeader: (title: string, date: string | null) => string;
    scoreLine: (score: number, max: number, provisional: boolean) => string;
    pendingLine: string;
    ctaLine: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    brand: {
      name: 'Oddly',
      tagline: 'One question. One word. One odd answer.',
      shortTagline: 'Think differently with one word.',
    },
    languageModal: {
      title: 'Welcome to Oddly',
      subtitle: 'Choose your language to begin / Elige tu idioma para comenzar',
      english: 'English',
      spanish: 'Español',
      note: 'You can change your interface and content language anytime in Progress.',
    },
    nav: {
      daily: 'Daily',
      explore: 'Explore',
      friends: 'Friends',
      progress: 'Progress',
      settings: 'Language',
    },
    common: {
      loading: 'Preparing your cozy corner…',
      errorTitle: 'Something slipped off the shelf',
      retry: 'Try again',
      offlineBanner: 'You appear to be offline. Answers will wait until you reconnect.',
      demoBanner: 'Local preview mode — connect Supabase to enable live global scoring.',
      guestBadge: 'Guest',
      close: 'Close',
      save: 'Save',
      copy: 'Copy',
      copied: 'Copied!',
      back: 'Back',
      questionsCount: (n) => `${n} questions`,
      secondsShort: (s) => `${s}s`,
      provisionalBadge: 'Provisional',
      officialBadge: 'Official',
    },
    home: {
      dailyEyebrow: 'Central Daily Competition',
      dailyTitle: 'Daily General',
      dailyDesc:
        'Ten eclectic questions shared worldwide every day. Submit one valid word per question—the less common it is, the higher you score.',
      playDaily: 'Play Daily General',
      continueDaily: 'Continue Daily General',
      viewResults: 'View Today’s Results',
      resetsIn: 'Resets in',
      streakLabel: 'Streak',
      daysCount: (n) => (n === 1 ? '1 day' : `${n} days`),
      howItWorksTitle: 'How Oddly works',
      rule1Title: 'One word only',
      rule1Body: 'No phrases, lists, or explanations—just a single thoughtful word.',
      rule2Title: 'Valid comes first',
      rule2Body: 'Your answer must genuinely fit the prompt to earn points.',
      rule3Title: 'Stand out to score',
      rule3Body: 'Rare valid answers beat obvious ones. Scored after close.',
      categoryDailiesTitle: 'Daily by Category & Subcategory',
      explorePreviewTitle: 'Curated Explore Challenges',
      seeAll: 'See all',
    },
    play: {
      questionProgress: (current, total) => `Question ${current} of ${total}`,
      inputLabel: 'Your one-word answer',
      inputPlaceholder: 'Type one word…',
      oneWordHint: 'One word only · No spaces or lists',
      submitWord: 'Submit word',
      skipQuestion: 'Skip',
      submitting: 'Saving…',
      timeUp: 'Time’s up! Moving on…',
      receiptSaved: 'Answer tucked away for post-close scoring.',
      finishTitle: 'All 10 words sealed!',
      finishSubtitle:
        'Your answers are locked in. Official rarity scores are calculated after the challenge closes—submission order never gives an advantage.',
      finishButton: 'See challenge summary',
      errors: {
        empty: 'Please enter one word first.',
        multiple_words: 'Use exactly one word—no spaces, commas, or lists.',
        too_long: 'That word is too long. Try a shorter single word.',
        invalid_chars: 'Please use letters (no extra symbols or emojis).',
        url_forbidden: 'Links are not allowed—enter a single word.',
        numbers_only: 'Numbers alone do not count—enter a word.',
        submit_failed: 'Could not save your answer. Please retry.',
      },
      archetypes: {
        everyday_associations: 'Everyday Associations',
        general_knowledge: 'General Knowledge',
        unexpected_connections: 'Unexpected Connections',
        nature_science: 'Nature & Science',
        cultural_knowledge: 'Cultural Knowledge',
        creative_thinking: 'Creative Thinking',
        specific_constraints: 'Specific Constraints',
        pop_culture: 'Pop Culture',
      },
    },
    results: {
      title: 'Challenge Summary',
      totalScore: 'Total Score',
      outOf: '/ 1000',
      pendingTitle: 'Waiting for challenge close',
      pendingBody:
        'Your words are saved safely. Live rarity stays hidden until scoring closes so everyone competes fairly.',
      provisionalNote:
        'Preview / Provisional scoring: low-sample protection is active (max 60 pts per question until enough players join).',
      breakdownTitle: 'Your Answers',
      sharedBy: (c, n) => `${c} of ${n} valid players`,
      invalidLabel: 'Invalid · 0 pts',
      tiers: {
        invalid: 'Invalid',
        common: 'Common',
        mid: 'Solid',
        uncommon: 'Uncommon',
        rare: 'Odd Gem',
      },
      shareButton: 'Share Result',
      whatsappButton: 'Share on WhatsApp',
      copySummary: 'Copy text',
      leaderboardTitle: 'Challenge Leaderboard',
      playAnother: 'Explore more challenges',
      youBadge: 'You',
    },
    explore: {
      title: 'Explore Challenges',
      subtitle:
        'Editorially curated worlds with the exact same one-word rule and independent leaderboards.',
      allCategories: 'All Categories',
      treesSpotlightTitle: 'Spotlight: Trees',
      treesSpotlightDesc:
        'A dedicated subcategory under Animals & Nature—species, ancient giants, forests, and leaves.',
      dailySection: 'Category & Subcategory Dailies',
      curatedSection: 'Curated Collections',
      emptyState: 'No challenges match this category yet. Check back soon!',
      startChallenge: 'Play challenge',
    },
    friends: {
      title: 'Friends & Groups',
      subtitle: 'Compare Daily General and Explore scores with your circle—no noisy chat feeds.',
      yourCodeLabel: 'Your invite code',
      addFriendTitle: 'Add a friend by code',
      codePlaceholder: 'e.g. ODD-4K9M',
      addButton: 'Add',
      friendsListTitle: 'Your Circle',
      groupsTitle: 'Private Groups',
      createGroupTitle: 'Create a group',
      groupNamePlaceholder: 'Weekend Word Club',
      createGroupButton: 'Create',
      membersCount: (n) => (n === 1 ? '1 member' : `${n} members`),
      rankLabel: (r) => `Rank #${r}`,
      emptyFriends: 'Share your invite code above to add your first friend.',
      emptyGroups: 'Create a small group to track shared daily challenges.',
      addedMessage: 'Added to your circle!',
      invalidCode: 'Enter a valid invite code (at least 4 characters).',
      guestNotice: 'Playing as a guest keeps your progress local until you link an account.',
    },
    progress: {
      title: 'Progress & Settings',
      subtitle: 'Your streaks, past challenges, and language preferences.',
      currentStreak: 'Current streak',
      longestStreak: 'Longest streak',
      playedCount: 'Challenges played',
      historyTitle: 'Recent History',
      emptyHistory: 'Complete Daily General to start your history and streak.',
      scorePending: 'Pending close',
      accountTitle: 'Player Profile',
      guestAccountDesc:
        'You are playing as a guest. Your streak and answers stay safe in this session.',
      usernameLabel: 'Display name',
      languageTitle: 'Language Preferences',
      interfaceLocaleLabel: 'Interface language',
      contentLocaleLabel: 'Question content language',
      changeLocaleHint:
        'Interface and question languages are stored separately so you can mix them anytime.',
      profileSaved: 'Profile saved!',
    },
    share: {
      whatsappHeader: (title, date) => `Oddly · ${title}${date ? ` (${date})` : ''}`,
      scoreLine: (score, max, provisional) =>
        `${provisional ? 'Provisional score' : 'Official score'}: ${score}/${max}`,
      pendingLine: 'My 10 one-word answers are locked in—scores reveal after close!',
      ctaLine: 'Think differently with one word:',
    },
  },
  es: {
    brand: {
      name: 'Oddly',
      tagline: 'Una pregunta. Una palabra. Una respuesta inusual.',
      shortTagline: 'Piensa diferente con una sola palabra.',
    },
    languageModal: {
      title: 'Bienvenido a Oddly',
      subtitle: 'Elige tu idioma para comenzar / Choose your language to begin',
      english: 'English',
      spanish: 'Español',
      note: 'Puedes cambiar el idioma de la interfaz y de las preguntas en Progreso.',
    },
    nav: {
      daily: 'Diario',
      explore: 'Explorar',
      friends: 'Amigos',
      progress: 'Progreso',
      settings: 'Idioma',
    },
    common: {
      loading: 'Preparando tu rincón…',
      errorTitle: 'Algo se cayó de la repisa',
      retry: 'Reintentar',
      offlineBanner: 'Parece que no tienes conexión. Tus respuestas esperarán a que vuelvas.',
      demoBanner: 'Modo vista previa local — conecta Supabase para activar el puntaje global real.',
      guestBadge: 'Invitado',
      close: 'Cerrar',
      save: 'Guardar',
      copy: 'Copiar',
      copied: '¡Copiado!',
      back: 'Volver',
      questionsCount: (n) => `${n} preguntas`,
      secondsShort: (s) => `${s}s`,
      provisionalBadge: 'Provisional',
      officialBadge: 'Oficial',
    },
    home: {
      dailyEyebrow: 'Competencia diaria central',
      dailyTitle: 'Diario General',
      dailyDesc:
        'Diez preguntas eclécticas compartidas cada día. Envía una sola palabra válida por pregunta: entre menos común sea, más puntos ganas.',
      playDaily: 'Jugar Diario General',
      continueDaily: 'Continuar Diario General',
      viewResults: 'Ver resultados de hoy',
      resetsIn: 'Reinicia en',
      streakLabel: 'Racha',
      daysCount: (n) => (n === 1 ? '1 día' : `${n} días`),
      howItWorksTitle: 'Cómo funciona Oddly',
      rule1Title: 'Una sola palabra',
      rule1Body: 'Sin frases, listas ni explicaciones: solo una palabra bien pensada.',
      rule2Title: 'Primero que sea válida',
      rule2Body: 'Tu respuesta debe responder realmente a la pregunta para sumar puntos.',
      rule3Title: 'Destaca para ganar',
      rule3Body: 'Las respuestas válidas poco comunes valen más. Se puntúan al cerrar.',
      categoryDailiesTitle: 'Diarios por categoría y subcategoría',
      explorePreviewTitle: 'Retos curados de Explorar',
      seeAll: 'Ver todo',
    },
    play: {
      questionProgress: (current, total) => `Pregunta ${current} de ${total}`,
      inputLabel: 'Tu respuesta de una palabra',
      inputPlaceholder: 'Escribe una palabra…',
      oneWordHint: 'Solo una palabra · Sin espacios ni listas',
      submitWord: 'Enviar palabra',
      skipQuestion: 'Saltar',
      submitting: 'Guardando…',
      timeUp: '¡Tiempo! Pasando a la siguiente…',
      receiptSaved: 'Respuesta guardada para la puntuación final.',
      finishTitle: '¡10 palabras selladas!',
      finishSubtitle:
        'Tus respuestas quedaron registradas. Los puntajes de rareza oficiales se calculan al cerrar el reto; el orden de envío no da ventaja.',
      finishButton: 'Ver resumen del reto',
      errors: {
        empty: 'Escribe una palabra primero.',
        multiple_words: 'Usa exactamente una palabra: sin espacios, comas ni listas.',
        too_long: 'Esa palabra es demasiado larga. Prueba una más corta.',
        invalid_chars: 'Usa solo letras (sin símbolos extra ni emojis).',
        url_forbidden: 'No se permiten enlaces: escribe una palabra.',
        numbers_only: 'Los números solos no cuentan: escribe una palabra.',
        submit_failed: 'No se pudo guardar tu respuesta. Intenta de nuevo.',
      },
      archetypes: {
        everyday_associations: 'Asociaciones cotidianas',
        general_knowledge: 'Conocimiento general',
        unexpected_connections: 'Conexiones inesperadas',
        nature_science: 'Naturaleza y ciencia',
        cultural_knowledge: 'Cultura',
        creative_thinking: 'Pensamiento creativo',
        specific_constraints: 'Condición específica',
        pop_culture: 'Cultura pop',
      },
    },
    results: {
      title: 'Resumen del reto',
      totalScore: 'Puntaje total',
      outOf: '/ 1000',
      pendingTitle: 'Esperando el cierre del reto',
      pendingBody:
        'Tus palabras están guardadas. La rareza permanece oculta hasta el cierre para garantizar justicia.',
      provisionalNote:
        'Puntuación provisional: protección por baja participación activa (máx. 60 pts por pregunta hasta reunir más jugadores).',
      breakdownTitle: 'Tus respuestas',
      sharedBy: (c, n) => `${c} de ${n} jugadores válidos`,
      invalidLabel: 'Inválida · 0 pts',
      tiers: {
        invalid: 'Inválida',
        common: 'Común',
        mid: 'Sólida',
        uncommon: 'Poco común',
        rare: 'Joya rara',
      },
      shareButton: 'Compartir resultado',
      whatsappButton: 'Compartir por WhatsApp',
      copySummary: 'Copiar texto',
      leaderboardTitle: 'Tabla del reto',
      playAnother: 'Explorar más retos',
      youBadge: 'Tú',
    },
    explore: {
      title: 'Explorar retos',
      subtitle:
        'Mundos curados editorialmente con la misma mecánica de una palabra y tablas independientes.',
      allCategories: 'Todas las categorías',
      treesSpotlightTitle: 'Destacado: Árboles',
      treesSpotlightDesc:
        'Una subcategoría formal dentro de Animales y naturaleza: especies, bosques, hojas y gigantes milenarios.',
      dailySection: 'Diarios por categoría y subcategoría',
      curatedSection: 'Colecciones curadas',
      emptyState: 'Aún no hay retos en esta categoría. ¡Vuelve pronto!',
      startChallenge: 'Jugar reto',
    },
    friends: {
      title: 'Amigos y grupos',
      subtitle: 'Compara tus resultados de Diario General y Explorar sin chats ruidosos.',
      yourCodeLabel: 'Tu código de invitación',
      addFriendTitle: 'Agregar amigo por código',
      codePlaceholder: 'ej. ODD-4K9M',
      addButton: 'Agregar',
      friendsListTitle: 'Tu círculo',
      groupsTitle: 'Grupos privados',
      createGroupTitle: 'Crear un grupo',
      groupNamePlaceholder: 'Club de Palabras',
      createGroupButton: 'Crear',
      membersCount: (n) => (n === 1 ? '1 miembro' : `${n} miembros`),
      rankLabel: (r) => `Puesto #${r}`,
      emptyFriends: 'Comparte tu código para agregar a tu primer amigo.',
      emptyGroups: 'Crea un grupo pequeño para seguir retos compartidos.',
      addedMessage: '¡Agregado a tu círculo!',
      invalidCode: 'Ingresa un código válido (mínimo 4 caracteres).',
      guestNotice: 'Como invitado, tu progreso se guarda localmente hasta vincular una cuenta.',
    },
    progress: {
      title: 'Progreso y ajustes',
      subtitle: 'Tus rachas, historial de retos y preferencias de idioma.',
      currentStreak: 'Racha actual',
      longestStreak: 'Mejor racha',
      playedCount: 'Retos jugados',
      historyTitle: 'Historial reciente',
      emptyHistory: 'Completa el Diario General para iniciar tu historial y racha.',
      scorePending: 'Pendiente de cierre',
      accountTitle: 'Perfil de jugador',
      guestAccountDesc:
        'Juegas como invitado. Tu racha y respuestas se conservan en esta sesión.',
      usernameLabel: 'Nombre visible',
      languageTitle: 'Preferencias de idioma',
      interfaceLocaleLabel: 'Idioma de la interfaz',
      contentLocaleLabel: 'Idioma de las preguntas',
      changeLocaleHint:
        'La interfaz y el contenido se guardan por separado para que puedas combinarlos cuando quieras.',
      profileSaved: '¡Perfil guardado!',
    },
    share: {
      whatsappHeader: (title, date) => `Oddly · ${title}${date ? ` (${date})` : ''}`,
      scoreLine: (score, max, provisional) =>
        `${provisional ? 'Puntaje provisional' : 'Puntaje oficial'}: ${score}/${max}`,
      pendingLine: '¡Mis 10 palabras ya están selladas! Los puntajes se revelan al cerrar.',
      ctaLine: 'Piensa diferente con una palabra:',
    },
  },
};
