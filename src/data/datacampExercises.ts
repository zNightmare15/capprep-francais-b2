export interface DataCampBlank {
  id: string; // e.g. "b1", "b2", "b3"
  number: number;
  instructionEs: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  chipOptions: string[]; // For 1-tap iPhone selection OR typing
  hintEs: string;
  errorFeedbackEs: string;
}

export interface DataCampExercise {
  id: string;
  chapterNumber: number;
  fileName: string;
  titleEs: string;
  xpReward: number;
  theoryTitleEs: string;
  theorySummaryEs: string;
  theoryFormulaFr: string;
  codeCommentHeader: string;
  // Segments of the script: strings interspersed with blank IDs like "{{b1}}"
  scriptLines: {
    lineNumber: number;
    commentEs?: string;
    contentFr: string; // Contains {{b1}}, {{b2}}, etc.
  }[];
  blanks: DataCampBlank[];
  compiledFullAudioFr: string;
}

export const DATACAMP_EXERCISES: DataCampExercise[] = [
  {
    id: 'dc-1',
    chapterNumber: 1,
    fileName: '01_pitch_etse_capgemini.fr',
    titleEs: 'Lab 1: Compila tu Pitch Inicial y tu Certificado Capgemini 2025',
    xpReward: 50,
    theoryTitleEs: 'Estructura de Presentación + Passé Composé con "Suivre"',
    theorySummaryEs:
      'En francés, para decir en qué año de la carrera estás usamos "en quatrième et dernière année d\'études". Para decir que hiciste un curso o certificación en el pasado (2025), NUNCA usamos "faire un cours", sino el verbo SUIVRE en Passé Composé ("j\'ai suivi la formation").',
    theoryFormulaFr:
      'Actuellement, je suis en... + En 2025, j’ai suivi la formation... + afin de réaliser mon stage',
    codeCommentHeader: '# CAPGEMINI ADC VALENCIA — SCRIPT DE PRÉSENTATION B2',
    scriptLines: [
      {
        lineNumber: 1,
        commentEs: '# 1. Indica que estás en 4º año de estudios (no "carrière")',
        contentFr:
          "Bonjour, je m'appelle Samuel et je suis actuellement en quatrième année d'{{b1}} d'Ingénierie Télématique à l'ETSE-UV.",
      },
      {
        lineNumber: 2,
        commentEs: '# 2. Conjuga SUIVRE en Passé Composé para tu certificado de 2025',
        contentFr:
          "En 2025, {{b2}} la formation « Testing et Intégration Continue » dispensée par Capgemini.",
      },
      {
        lineNumber: 3,
        commentEs: '# 3. Usa el conector B2 de finalidad (+ infinitivo) y "prácticas"',
        contentFr:
          "Je candidate aujourd'hui {{b3}} réaliser mon {{b4}} au sein de l'Agile Delivery Center de Valence.",
      },
    ],
    blanks: [
      {
        id: 'b1',
        number: 1,
        instructionEs: 'Usa la palabra correcta para "estudios universitarios" (evita el falso amigo "carrière").',
        acceptedAnswers: ['études', 'etudes'],
        displayAnswer: 'études',
        chipOptions: ['études', 'carrière', 'pratiques'],
        hintEs: 'En francés, la carrera universitaria son "les études".',
        errorFeedbackEs: 'Cuidado: "carrière" es la vida laboral. Para la universidad usa "études".',
      },
      {
        id: 'b2',
        number: 2,
        instructionEs: 'Conjuga "suivre" en Passé Composé (1ª persona: "yo cursé/seguí").',
        acceptedAnswers: ["j'ai suivi", 'jai suivi'],
        displayAnswer: "j'ai suivi",
        chipOptions: ["j'ai suivi", 'je suis suivi', "j'ai fait"],
        hintEs: 'Auxiliar avoir (j\'ai) + participio pasado de suivre (suivi).',
        errorFeedbackEs: 'Para formaciones en francés se usa "j\'ai suivi" (con auxiliar avoir).',
      },
      {
        id: 'b3',
        number: 3,
        instructionEs: 'Inserta el conector B2 que significa "con el fin de" (seguido de infinitivo).',
        acceptedAnswers: ['afin de'],
        displayAnswer: 'afin de',
        chipOptions: ['afin de', 'parce que', 'bien que'],
        hintEs: 'Empieza por "afin...".',
        errorFeedbackEs: 'Delante de un verbo en infinitivo ("réaliser"), usa "afin de".',
      },
      {
        id: 'b4',
        number: 4,
        instructionEs: 'Inserta el término exacto en francés para "prácticas curriculares de fin de grado".',
        acceptedAnswers: ["stage de fin d'études", 'stage de fin detudes', 'stage'],
        displayAnswer: "stage de fin d'études",
        chipOptions: ["stage de fin d'études", 'pratique finale', 'travail'],
        hintEs: 'Las prácticas de empresa se llaman "un stage de fin d\'études".',
        errorFeedbackEs: 'Nunca digas "pratique" para prácticas de empresa; usa "stage de fin d\'études".',
      },
    ],
    compiledFullAudioFr:
      "Bonjour, je m'appelle Samuel et je suis actuellement en quatrième année d'études d'Ingénierie Télématique à l'ETSE-UV. En 2025, j'ai suivi la formation Testing et Intégration Continue dispensée par Capgemini. Je candidate aujourd'hui afin de réaliser mon stage de fin d'études au sein de l'Agile Delivery Center de Valence.",
  },
  {
    id: 'dc-2',
    chapterNumber: 2,
    fileName: '02_architecture_tfg_pytorch.fr',
    titleEs: 'Lab 2: Programa la Defensa Técnica de tu TFG (DRL + PyTorch)',
    xpReward: 60,
    theoryTitleEs: 'Verbos Técnicos B2 ("Concevoir", "Porter sur") y Comparación ("Tandis que")',
    theorySummaryEs:
      'Para explicar tu TFG como un ingeniero B2/C1: 1) Usa "Mon projet porte sur..." (Mi proyecto trata sobre...), 2) Usa el verbo CONCEVOIR en pasado ("j\'ai conçu une architecture"), y 3) Contrapón el cliente y el servidor con "tandis que" (mientras que).',
    theoryFormulaFr:
      'Mon TFG porte sur... + J’ai conçu une architecture... + Gymnasium agit comme client, tandis que PyTorch fonctionne comme serveur.',
    codeCommentHeader: '# ARCHITECTURE TÉLÉMATIQUE & IA — PROJET DE FIN D’ÉTUDES (TFG)',
    scriptLines: [
      {
        lineNumber: 1,
        commentEs: '# 1. Expresión B2 para decir "trata sobre" + aprendizaje por refuerzo',
        contentFr:
          "Mon projet de fin d'études {{b1}} l'apprentissage par {{b2}} profond avec PyTorch.",
      },
      {
        lineNumber: 2,
        commentEs: '# 2. Conjuga CONCEVOIR en Passé Composé ("yo he diseñado")',
        contentFr:
          "Sur le plan télématique, {{b3}} une architecture client-serveur.",
      },
      {
        lineNumber: 3,
        commentEs: '# 3. Conecta el cliente Gymnasium con el servidor PyTorch ("mientras que")',
        contentFr:
          "Le simulateur Gymnasium agit comme client, {{b4}} le réseau de neurones fonctionne comme serveur.",
      },
    ],
    blanks: [
      {
        id: 'b1',
        number: 1,
        instructionEs: 'Expresión francesa B2 para decir "trata sobre / se centra en".',
        acceptedAnswers: ['porte sur'],
        displayAnswer: 'porte sur',
        chipOptions: ['porte sur', 'est de', 'parle en'],
        hintEs: 'Verbo porter + preposición sur -> "porte sur".',
        errorFeedbackEs: 'En francés académico y profesional se dice "Mon projet porte sur...".',
      },
      {
        id: 'b2',
        number: 2,
        instructionEs: '¿Cómo se dice "refuerzo" en "aprendizaje por refuerzo" (Reinforcement Learning)?',
        acceptedAnswers: ['renforcement'],
        displayAnswer: 'renforcement',
        chipOptions: ['renforcement', 'récompense', 'entraînement'],
        hintEs: 'L\'apprentissage par renforcement profond (DRL).',
        errorFeedbackEs: 'Reinforcement Learning se traduce como "apprentissage par renforcement".',
      },
      {
        id: 'b3',
        number: 3,
        instructionEs: 'Conjuga "concevoir" (diseñar/concebir) en 1ª persona del Passé Composé.',
        acceptedAnswers: ["j'ai conçu", 'jai conçu', "j'ai concu"],
        displayAnswer: "j'ai conçu",
        chipOptions: ["j'ai conçu", "j'ai concevoir", 'je suis conçu'],
        hintEs: 'El participio pasado de concevoir es "conçu" (con ç).',
        errorFeedbackEs: 'Usa "j\'ai conçu" [zhe kon-sü]. Es un verbo clave de ingeniería.',
      },
      {
        id: 'b4',
        number: 4,
        instructionEs: 'Conector B2 para contrastar dos componentes ("mientras que").',
        acceptedAnswers: ["tandis qu'", 'tandis que'],
        displayAnswer: 'tandis que',
        chipOptions: ['tandis que', 'par conséquent', 'grâce à'],
        hintEs: 'Se escribe "tandis que".',
        errorFeedbackEs: 'Para comparar el rol del cliente con el del servidor, usa "tandis que" (mientras que).',
      },
    ],
    compiledFullAudioFr:
      "Mon projet de fin d'études porte sur l'apprentissage par renforcement profond avec PyTorch. Sur le plan télématique, j'ai conçu une architecture client-serveur. Le simulateur Gymnasium agit comme client, tandis que le réseau de neurones fonctionne comme serveur.",
  },
  {
    id: 'dc-3',
    chapterNumber: 3,
    fileName: '03_projets_ollama_et_java.fr',
    titleEs: 'Lab 3: Automatización con Ollama y Servidor Java en Producción',
    xpReward: 55,
    theoryTitleEs: 'Verbos de Acción en Pasado: "Mettre en place", "Permettre de", "Résoudre"',
    theorySummaryEs:
      'Cuando cuentas tus proyectos del CV (tu pipeline de TikTok/Reels con Ollama y tu servidor Java DuoLegends), necesitas 3 verbos clave en Passé Composé: "j\'ai mis en place" (implementé), "cela m\'a permis de" (eso me permitió) y "j\'ai résolu" (resolví).',
    theoryFormulaFr:
      'J’ai mis en place une pipeline... + Cette expérience m’a appris à... + J’ai résolu les problèmes rapidement.',
    codeCommentHeader: '# EXPÉRIENCE PRATIQUE — PIPELINE IA OLLAMA & SERVEUR JAVA',
    scriptLines: [
      {
        lineNumber: 1,
        commentEs: '# 1. Conjuga "mettre" en Passé Composé para formar "implementé"',
        contentFr:
          "En Python, {{b1}} en place une pipeline automatisée utilisant Ollama et la synthèse vocale.",
      },
      {
        lineNumber: 2,
        commentEs: '# 2. Conjuga "apprendre" en Passé Composé ("me enseñó a")',
        contentFr:
          "De plus, mon serveur Java Minecraft m'{{b2}} à gérer un système en production.",
      },
      {
        lineNumber: 3,
        commentEs: '# 3. Conjuga "résoudre" en Passé Composé ("resolví")',
        contentFr:
          "Quand un problème survenait, j'analysais les logs et {{b3}} les bugs rapidement.",
      },
    ],
    blanks: [
      {
        id: 'b1',
        number: 1,
        instructionEs: '1ª persona de "mettre" en Passé Composé (para "j\'ai ___ en place").',
        acceptedAnswers: ["j'ai mis", 'jai mis'],
        displayAnswer: "j'ai mis",
        chipOptions: ["j'ai mis", "j'ai metté", 'je mets'],
        hintEs: 'Participio pasado de mettre = mis -> "j\'ai mis".',
        errorFeedbackEs: 'El participio pasado de mettre es "mis": "j\'ai mis en place".',
      },
      {
        id: 'b2',
        number: 2,
        instructionEs: 'Completa "m\'___" (del verbo apprendre en Passé Composé = "me enseñó").',
        acceptedAnswers: ['a appris'],
        displayAnswer: 'a appris',
        chipOptions: ['a appris', 'a apprendu', 'est appris'],
        hintEs: 'En francés "apprendre à quelqu\'un" significa enseñar: "m\'a appris à...".',
        errorFeedbackEs: 'El participio de apprendre es "appris" -> "cela m\'a appris à...".',
      },
      {
        id: 'b3',
        number: 3,
        instructionEs: 'Conjuga "résoudre" en 1ª persona del Passé Composé ("yo resolví").',
        acceptedAnswers: ["j'ai résolu", 'jai résolu', "j'ai resolu"],
        displayAnswer: "j'ai résolu",
        chipOptions: ["j'ai résolu", "j'ai résoudré", 'je résous'],
        hintEs: 'Participio pasado de résoudre = résolu.',
        errorFeedbackEs: 'El participio pasado de résoudre es "résolu" -> "j\'ai résolu".',
      },
    ],
    compiledFullAudioFr:
      "En Python, j'ai mis en place une pipeline automatisée utilisant Ollama et la synthèse vocale. De plus, mon serveur Java Minecraft m'a appris à gérer un système en production. Quand un problème survenait, j'analysais les logs et j'ai résolu les bugs rapidement.",
  },
  {
    id: 'dc-4',
    chapterNumber: 4,
    fileName: '04_subjonctif_et_conditionnel_b2.fr',
    titleEs: 'Lab 4: El Combo B2 Definitivo (Subjuntivo + Condicional + Inglés Nativo)',
    xpReward: 65,
    theoryTitleEs: 'Cómo demostrar nivel B2 en 20 segundos: "Bien que + Subjonctif" y "Conditionnel"',
    theorySummaryEs:
      'Los evaluadores de francés de Capgemini tienen en su rúbrica de nivel B2 comprobar si el candidato es capaz de usar al menos un Subjuntivo ("Bien que mon français soit...") y un Condicional ("Je serais ravi de... / Pourriez-vous...").',
    theoryFormulaFr:
      'Bien que + [Subjonctif: soit / fasse / puisse] ... + Je serais ravi de + [Infinitif]',
    codeCommentHeader: '# MARQUEURS GRAMMATICAUX B2 — SUBJONCTIF & CONDITIONNEL',
    scriptLines: [
      {
        lineNumber: 1,
        commentEs: '# 1. "¡Ojo! Bien que exige SUBJUNTIVO del verbo être"',
        contentFr:
          "Bien que le français ne {{b1}} pas ma langue maternelle, je m'entraîne chaque jour.",
      },
      {
        lineNumber: 2,
        commentEs: '# 2. Participio presente B2 ("Siendo bilingüe en inglés...")',
        contentFr:
          "{{b2}} bilingue en anglais et espagnol, je m'adapte très vite aux équipes internationales.",
      },
      {
        lineNumber: 3,
        commentEs: '# 3. Condicional de cortesía ("Yo estaría encantado de...")',
        contentFr:
          "Par conséquent, {{b3}} ravi de rejoindre votre équipe Agile à Valence.",
      },
    ],
    blanks: [
      {
        id: 'b1',
        number: 1,
        instructionEs: 'Conjuga "être" en 3ª persona singular del Subjonctif Présent tras "Bien que".',
        acceptedAnswers: ['soit'],
        displayAnswer: 'soit',
        chipOptions: ['soit', 'est', 'sera'],
        hintEs: 'Que je sois, que tu sois, qu\'il/elle/ce SOIT.',
        errorFeedbackEs: 'Tras "Bien que" es obligatorio el subjuntivo: "ne soit pas".',
      },
      {
        id: 'b2',
        number: 2,
        instructionEs: 'Participio presente del verbo être para decir "Siendo bilingüe...".',
        acceptedAnswers: ['étant', 'etant'],
        displayAnswer: 'Étant',
        chipOptions: ['Étant', 'Ayant', 'Soyant'],
        hintEs: 'Del verbo être -> Étant bilingue...',
        errorFeedbackEs: 'El participio presente de être es "Étant" (Siendo).',
      },
      {
        id: 'b3',
        number: 3,
        instructionEs: '1ª persona del Conditionnel Présent de être ("yo estaría").',
        acceptedAnswers: ['je serais'],
        displayAnswer: 'je serais',
        chipOptions: ['je serais', 'je serai', 'je suis'],
        hintEs: 'Termina en -ais (condicional): je serais.',
        errorFeedbackEs: 'Con -ai ("je serai") es futuro; con -ais ("je serais") es condicional ("yo estaría").',
      },
    ],
    compiledFullAudioFr:
      "Bien que le français ne soit pas ma langue maternelle, je m'entraîne chaque jour. Étant bilingue en anglais et espagnol, je m'adapte très vite aux équipes internationales. Par conséquent, je serais ravi de rejoindre votre équipe Agile à Valence.",
  },
  {
    id: 'dc-5',
    chapterNumber: 5,
    fileName: '05_epreuve_ecrite_email_agile.fr',
    titleEs: 'Lab 5 (Prueba Escrita): Compila un E-mail Profesional de Proyecto sin Faltas',
    xpReward: 70,
    theoryTitleEs: 'Fórmulas Fijas de la Prueba Escrita Corporativa en Capgemini',
    theorySummaryEs:
      'En la prueba escrita de correo electrónico, el 80% de la nota depende de usar las 4 fórmulas corporativas francesas exactas: 1) "Suite à..." (En relación con/Tras...), 2) "Cependant," (Sin embargo), 3) "Veuillez trouver ci-joint..." (Adjunto encontrará...) y 4) "Je reste à votre entière disposition."',
    theoryFormulaFr:
      'Suite à notre réunion... + Cependant, je rencontre un blocage... + Veuillez trouver ci-joint... + Je reste à votre entière disposition.',
    codeCommentHeader: '# ÉPREUVE ÉCRITE CAPGEMINI — E-MAIL AU CHEF DE PROJET',
    scriptLines: [
      {
        lineNumber: 1,
        commentEs: '# 1. Fórmula de inicio tras la reunión diaria (Daily)',
        contentFr:
          "Bonjour Monsieur Laurent, {{b1}} notre mêlée quotidienne de ce matin, je vous fais un point d'avancement.",
      },
      {
        lineNumber: 2,
        commentEs: '# 2. Conector formal de oposición ("Sin embargo")',
        contentFr:
          "J'ai validé l'interface web ; {{b2}}, je rencontre un léger blocage sur la requête SQL.",
      },
      {
        lineNumber: 3,
        commentEs: '# 3. Fórmula estándar para adjuntar los logs/documentación',
        contentFr:
          "Veuillez trouver {{b3}} le rapport de test. {{b4}}-vous dix minutes cet après-midi pour en discuter ?",
      },
      {
        lineNumber: 4,
        commentEs: '# 4. Cierre formal obligatorio antes de "Bien cordialement"',
        contentFr:
          'Je reste à votre entière {{b5}}. Bien cordialement, Samuel Ramírez.',
      },
    ],
    blanks: [
      {
        id: 'b1',
        number: 1,
        instructionEs: 'Fórmula profesional para empezar un correo: "Tras / En seguimiento a..."',
        acceptedAnswers: ['suite à', 'suite a'],
        displayAnswer: 'Suite à',
        chipOptions: ['Suite à', 'Après de', 'Suivant à'],
        hintEs: 'Dos palabras: Suite à...',
        errorFeedbackEs: 'En correos profesionales franceses se usa siempre "Suite à notre réunion...".',
      },
      {
        id: 'b2',
        number: 2,
        instructionEs: 'Conector B2 formal para decir "sin embargo".',
        acceptedAnswers: ['cependant', 'néanmoins', 'toutefois'],
        displayAnswer: 'cependant',
        chipOptions: ['cependant', 'mais aussi', 'puisque'],
        hintEs: 'Empieza por "cep...".',
        errorFeedbackEs: 'Usa "cependant" (sin embargo) para introducir el bloqueo técnico con elegancia.',
      },
      {
        id: 'b3',
        number: 3,
        instructionEs: 'Expresión fija para decir "adjunto" en "Veuillez trouver ___".',
        acceptedAnswers: ['ci-joint', 'ci joint'],
        displayAnswer: 'ci-joint',
        chipOptions: ['ci-joint', 'ici-attaché', 'jointé'],
        hintEs: 'Con guion: ci-joint.',
        errorFeedbackEs: 'La fórmula francesa invariable es "Veuillez trouver ci-joint...".',
      },
      {
        id: 'b4',
        number: 4,
        instructionEs: 'Condicional de cortesía de "avoir" con inversión ("¿Tendría usted diez minutos...?").',
        acceptedAnswers: ['auriez'],
        displayAnswer: 'Auriez',
        chipOptions: ['Auriez', 'Avez', 'Seriez'],
        hintEs: 'Del verbo avoir en condicional: Auriez-vous dix minutes...?',
        errorFeedbackEs: 'Como sigue "dix minutes" (tener diez minutos), usa el condicional de avoir: "Auriez-vous".',
      },
      {
        id: 'b5',
        number: 5,
        instructionEs: 'Sustantivo final de la fórmula "Je reste à votre entière ___".',
        acceptedAnswers: ['disposition'],
        displayAnswer: 'disposition',
        chipOptions: ['disposition', 'disponibilité', 'service'],
        hintEs: 'Quedo a su entera disposición -> disposition.',
        errorFeedbackEs: 'La frase hecha siempre es "Je reste à votre entière disposition".',
      },
    ],
    compiledFullAudioFr:
      "Bonjour Monsieur Laurent. Suite à notre mêlée quotidienne de ce matin, je vous fais un point d'avancement. J'ai validé l'interface web ; cependant, je rencontre un léger blocage sur la requête SQL. Veuillez trouver ci-joint le rapport de test. Auriez-vous dix minutes cet après-midi pour en discuter ? Je reste à votre entière disposition. Bien cordialement, Samuel Ramírez.",
  },
];

