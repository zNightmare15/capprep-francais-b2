export interface DialogueTurn {
  speakerName: string;
  speakerRole: string;
  messageFr: string;
  messageEs: string;
  options: {
    id: string;
    textFr: string;
    textEs: string;
    isBestB2: boolean;
    feedbackEs: string;
  }[];
}

export interface CasualScenario {
  id: string;
  titleEs: string;
  badge: string;
  descriptionEs: string;
  turns: DialogueTurn[];
}

export interface NaturalExpression {
  id: string;
  category:
    | '1. Dar la razón como un nativo'
    | '2. Muletillas elegantes para ganar fluidez'
    | '3. Expresiones de oficina y café'
    | '4. Gustos, ganas y vida diaria';
  exprFr: string;
  meaningEs: string;
  phonetic: string;
  robotSpanishTrapFr: string;
  naturalFrenchExampleFr: string;
  naturalFrenchExampleEs: string;
}

export interface ImprovTopic {
  id: string;
  titleFr: string;
  titleEs: string;
  promptQuestionFr: string;
  helperExpressions: { fr: string; es: string }[];
  sampleNaturalAnswerFr: string;
  sampleNaturalAnswerEs: string;
}

export const CASUAL_SCENARIOS: CasualScenario[] = [
  {
    id: 'chat-icebreaker',
    titleEs: '1. Los Primeros 90 Segundos: Rompehielos Casual de la Entrevista',
    badge: 'Brise-glace Entretien',
    descriptionEs:
      'Antes de hablar de tu CV, el entrevistador siempre hace 2 o 3 preguntas informales para ver si entiendes el francés espontáneo y si sabes mantener una charla agradable.',
    turns: [
      {
        speakerName: 'Camille (Recruteuse)',
        speakerRole: 'Capgemini Valence',
        messageFr:
          "Bonjour Samuel ! Merci de vous être connecté. Vous m'entendez bien ? Comment allez-vous aujourd'hui ?",
        messageEs:
          '¡Hola Samuel! Gracias por conectarte. ¿Me escuchas bien? ¿Cómo estás hoy?',
        options: [
          {
            id: 'o1',
            textFr:
              "Bonjour Camille ! Oui, je vous entends parfaitement. Je vais très bien, merci, et vous ? J'avais vraiment hâte de passer cet entretien.",
            textEs:
              '¡Hola Camille! Sí, la escucho perfectamente. Estoy muy bien, gracias, ¿y usted? Tenía muchas ganas de hacer esta entrevista.',
            isBestB2: true,
            feedbackEs:
              '¡10/10! "Je vous entends parfaitement" + "J\'avais vraiment hâte de..." (tenía muchas ganas de...) suena súper natural y cercano.',
          },
          {
            id: 'o2',
            textFr:
              'Bonjour. Oui, j’écoute bien. Je suis bien merci.',
            textEs: 'Hola. Sí, escucho bien. Soy bien gracias.',
            isBestB2: false,
            feedbackEs:
              'Cuidado: en francés no se dice "j\'écoute bien" para el audio (se dice "je vous entends bien") ni "je suis bien" (se dice "je vais très bien").',
          },
        ],
      },
      {
        speakerName: 'Camille (Recruteuse)',
        speakerRole: 'Capgemini Valence',
        messageFr:
          "Très bien aussi, merci ! Dites-moi, comment se passe votre semaine à l'université ? Pas trop stressé avec la fin des études et le TFG ?",
        messageEs:
          '¡Muy bien también, gracias! Dígame, ¿cómo va su semana en la universidad? ¿No demasiado estresado con el final de la carrera y el TFG?',
        options: [
          {
            id: 'o1',
            textFr:
              "À vrai dire, c'est une période assez intense avec le projet de fin d'études, mais franchement j'adore ce que je fais, donc ça se passe super bien !",
            textEs:
              'A decir verdad, es una época bastante intensa con el TFG, pero francamente me encanta lo que hago, ¡así que va genial!',
            isBestB2: true,
            feedbackEs:
              '¡Brillante! Usar "À vrai dire" (A decir verdad), "franchement" y "ça se passe super bien" demuestra una fluidez conversacional real.',
          },
          {
            id: 'o2',
            textFr:
              'Oui, je suis beaucoup stressé avec la carrière mais je travaille dur.',
            textEs: 'Sí, estoy mucho estresado con la carrera pero trabajo duro.',
            isBestB2: false,
            feedbackEs:
              'Recuerda: delante de un adjetivo/participio se usa "très stressé" (no "beaucoup stressé"), y la carrera es "les études".',
          },
        ],
      },
      {
        speakerName: 'Camille (Recruteuse)',
        speakerRole: 'Capgemini Valence',
        messageFr:
          "C'est super d'entendre ça ! Et il fait beau à Valence aujourd'hui ? Chez nous à Paris, il pleut toute la semaine...",
        messageEs:
          '¡Qué genial escuchar eso! ¿Y hace buen tiempo en Valencia hoy? Aquí en París llueve toda la semana...',
        options: [
          {
            id: 'o1',
            textFr:
              "Ah, bon courage avec la pluie ! Ici à Valence, on a de la chance : il fait soleil et la température est très agréable. C'est une ville géniale pour vivre et travailler.",
            textEs:
              '¡Ah, ánimo con la lluvia! Aquí en Valencia tenemos suerte: hace sol y la temperatura es muy agradable. Es una ciudad genial para vivir y trabajar.',
            isBestB2: true,
            feedbackEs:
              '¡Respuesta de oro! "Bon courage avec...", "On a de la chance" y "Il fait soleil" crean empatía inmediata con cualquier francés.',
          },
          {
            id: 'o2',
            textFr:
              'Oui, dans Valence il fait un bon temps et beaucoup de soleil.',
            textEs: 'Sí, en Valencia hace un buen tiempo y mucho sol.',
            isBestB2: false,
            feedbackEs:
              'Para ciudades siempre usamos la preposición "À" ("À Valence", nunca "dans Valence"), y para el clima decimos "Il fait beau / Il fait soleil".',
          },
        ],
      },
    ],
  },
  {
    id: 'chat-hobbies-languages',
    titleEs: '2. Charla sobre Aficiones, Videojuegos e Idiomas (Tu lado humano)',
    badge: 'Loisirs & Passions',
    descriptionEs:
      'En tu CV aparece que has creado videojuegos (Galaga, RPG medieval, servidor Minecraft) y que estudias francés y japonés. ¡Es muy probable que te pregunten por tus aficiones!',
    turns: [
      {
        speakerName: 'Thomas (Tech Lead)',
        speakerRole: 'Capgemini ADC',
        messageFr:
          "J'ai vu sur ton CV que tu t'intéresses même au japonais en plus de l'anglais et du français ! Comment t'est venue cette passion pour les langues ?",
        messageEs:
          '¡He visto en tu CV que te interesa incluso el japonés además del inglés y el francés! ¿Cómo te surgió esa pasión por los idiomas?',
        options: [
          {
            id: 'o1',
            textFr:
              "En fait, j'ai toujours été quelqu'un de très curieux. Comme je parle déjà anglais couramment, j'adore découvrir de nouvelles cultures. Et en ce moment, ma priorité absolue, c'est vraiment le français !",
            textEs:
              'De hecho, siempre he sido alguien muy curioso. Como ya hablo inglés con fluidez, me encanta descubrir nuevas culturas. ¡Y en este momento mi prioridad absoluta es el francés!',
            isBestB2: true,
            feedbackEs:
              '¡Jugada maestra! Explicas tu curiosidad con naturalidad ("En fait", "parler couramment") y dejas claro que tu foco #1 ahora es el francés.',
          },
          {
            id: 'o2',
            textFr:
              'J’aime les langues parce que je vois des séries et je veux parler avec tout le monde.',
            textEs: 'Me gustan los idiomas porque veo series y quiero hablar con todo el mundo.',
            isBestB2: false,
            feedbackEs:
              'En francés "ver una serie o película" es "regarder une série" (no "voir"), y la primera opción suena mucho más madura y fluida.',
          },
        ],
      },
      {
        speakerName: 'Thomas (Tech Lead)',
        speakerRole: 'Capgemini ADC',
        messageFr:
          "Et en dehors des cours et de la programmation, qu'est-ce que tu aimes faire pendant ton temps libre le week-end ?",
        messageEs:
          'Y fuera de las clases y de la programación, ¿qué te gusta hacer en tu tiempo libre los fines de semana?',
        options: [
          {
            id: 'o1',
            textFr:
              "Pendant mon temps libre, j'aime bien faire du sport pour déconnecter, passer du temps avec mes amis à Valence, et je suis aussi passionné par les jeux vidéo et les nouvelles technologies.",
            textEs:
              'En mi tiempo libre me gusta hacer deporte para desconectar, pasar tiempo con mis amigos en Valencia, y también me apasionan los videojuegos y las nuevas tecnologías.',
            isBestB2: true,
            feedbackEs:
              '¡Súper natural! "En dehors de" (fuera de), "faire du sport pour déconnecter" y "passer du temps avec mes amis" son expresiones cotidianas perfectas.',
          },
          {
            id: 'o2',
            textFr:
              'Dans mon temps libre je pratique le sport et je joue aux jeux.',
            textEs: 'En mi tiempo libre practico el deporte y juego a los juegos.',
            isBestB2: false,
            feedbackEs:
              'En francés cotidiano se dice "Pendant mon temps libre, je fais du sport et je joue aux jeux vidéo".',
          },
        ],
      },
    ],
  },
  {
    id: 'chat-coffee-office',
    titleEs: '3. En la Máquina de Café en Capgemini (Tu Primer Día con el Equipo)',
    badge: 'Vie au Bureau',
    descriptionEs:
      'Entrena cómo hablar de forma cercana y simpática con tus futuros compañeros franceses en el descanso del café o al terminar una reunión.',
    turns: [
      {
        speakerName: 'Lucas (Développeur Senior)',
        speakerRole: 'Équipe France-Valence',
        messageFr:
          "Salut Samuel ! Bienvenue dans l'équipe. Alors, tes premières impressions ? Tu t'y retrouves avec tous les outils du projet ?",
        messageEs:
          '¡Hola Samuel! Bienvenido al equipo. Bueno, ¿tus primeras impresiones? ¿Te vas ubicando con todas las herramientas del proyecto?',
        options: [
          {
            id: 'o1',
            textFr:
              "Salut Lucas ! Merci beaucoup pour l'accueil. Oui, carrément ! Il y a pas mal de choses à découvrir au début, mais je prends des notes et tout le monde est super sympa.",
            textEs:
              '¡Hola Lucas! Muchas gracias por la bienvenida. ¡Sí, totalmente! Hay bastantes cosas que descubrir al principio, pero voy tomando notas y todo el mundo es súper majo.',
            isBestB2: true,
            feedbackEs:
              '¡Hablas como un nativo! "Carrément !" (¡Totalmente!), "pas mal de choses" (bastantes cosas) y "super sympa" son expresiones 100% reales de oficina en Francia.',
          },
          {
            id: 'o2',
            textFr:
              'Bonjour Lucas. Oui, je comprends les outils lentement.',
            textEs: 'Buenos días Lucas. Sí, comprendo las herramientas lentamente.',
            isBestB2: false,
            feedbackEs:
              'Si un compañero joven te dice "Salut !" y te tutea ("tu"), responder "Salut !" con entusiasmo crea mucha mejor conexión de equipo.',
          },
        ],
      },
      {
        speakerName: 'Lucas (Développeur Senior)',
        speakerRole: 'Équipe France-Valence',
        messageFr:
          "Top ! Si tu as le moindre souci pour installer l'environnement local, n'hésite surtout pas à me faire signe sur Teams. On se prend un café après le Daily ?",
        messageEs:
          '¡Genial! Si tienes el más mínimo problema para instalar el entorno local, no dudes en avisarme por Teams. ¿Nos tomamos un café después de la Daily?',
        options: [
          {
            id: 'o1',
            textFr:
              "Ça marche, avec grand plaisir ! Merci beaucoup Lucas, je te tiens au courant dès que j'ai fini l'installation.",
            textEs:
              '¡Hecho / Vale, con mucho gusto! Muchas gracias Lucas, te mantengo al tanto en cuanto termine la instalación.',
            isBestB2: true,
            feedbackEs:
              '¡Apúntate estas dos joyas para siempre!: "Ça marche !" (¡Vale / Hecho!) y "Je te tiens au courant" (Te mantengo informado).',
          },
          {
            id: 'o2',
            textFr:
              'Oui, c’est bon. Je te dis quand je finis.',
            textEs: 'Sí, está bien. Te digo cuando acabo.',
            isBestB2: false,
            feedbackEs:
              '"Ça marche, avec plaisir !" y "Je te tiens au courant" suenan infinitamente más naturales en francés.',
          },
        ],
      },
    ],
  },
];

export const NATURAL_EXPRESSIONS_B2: NaturalExpression[] = [
  {
    id: 'ne-1',
    category: '1. Dar la razón como un nativo',
    exprFr: 'Tout à fait ! / Exactement !',
    meaningEs: '¡Totalmente de acuerdo! / ¡Exacto!',
    phonetic: '[tu-ta-fe / eg-zak-te-man]',
    robotSpanishTrapFr: '❌ Oui, je suis d’accord avec vous. (Repetirlo siempre suena escolar)',
    naturalFrenchExampleFr:
      '— La communication est essentielle en Agile. — Tout à fait ! C’est la clé pour réussir un sprint.',
    naturalFrenchExampleEs:
      '— La comunicación es esencial en Agile. — ¡Totalmente! Es la clave para tener éxito en un sprint.',
  },
  {
    id: 'ne-2',
    category: '1. Dar la razón como un nativo',
    exprFr: 'Je vois tout à fait ce que vous voulez dire.',
    meaningEs: 'Entiendo perfectamente a qué se refiere / por dónde va.',
    phonetic: '[zhe vwa tu-ta-fe se ke vu vu-le dir]',
    robotSpanishTrapFr: '❌ Oui, j’entends votre idée.',
    naturalFrenchExampleFr:
      'Je vois tout à fait ce que vous voulez dire, et c’est justement pour cela que j’ai choisi cette approche.',
    naturalFrenchExampleEs:
      'Entiendo perfectamente lo que quiere decir, y es justo por eso que elegí este enfoque.',
  },
  {
    id: 'ne-3',
    category: '2. Muletillas elegantes para ganar fluidez',
    exprFr: 'À vrai dire, ... / En fait, ...',
    meaningEs: 'A decir verdad, ... / De hecho, ...',
    phonetic: '[a vre dir / an fet]',
    robotSpanishTrapFr: '❌ La vérité est que... (Calco literal del español "La verdad es que")',
    naturalFrenchExampleFr:
      "À vrai dire, j'ai commencé à programmer en Python par curiosité, et c'est devenu une vraie passion.",
    naturalFrenchExampleEs:
      'A decir verdad, empecé a programar en Python por curiosidad y se convirtió en una verdadera pasión.',
  },
  {
    id: 'ne-4',
    category: '2. Muletillas elegantes para ganar fluidez',
    exprFr: 'Du coup, ... / Bref, ...',
    meaningEs: 'Así que / Por tanto (oral cotidiano)... / En resumen...',
    phonetic: '[dü ku / bref]',
    robotSpanishTrapFr: '❌ Et pour ça... (Calco de "Y por eso...")',
    naturalFrenchExampleFr:
      "J'aimais beaucoup l'IA ; du coup, j'ai décidé de faire mon TFG sur PyTorch.",
    naturalFrenchExampleEs:
      'Me gustaba mucho la IA; así que decidí hacer mi TFG sobre PyTorch.',
  },
  {
    id: 'ne-5',
    category: '3. Expresiones de oficina y café',
    exprFr: 'Ça marche ! / Pas de souci !',
    meaningEs: '¡Vale, perfecto! / ¡Sin problema!',
    phonetic: '[sa marsh / pa de su-si]',
    robotSpanishTrapFr: '❌ Valé / Non problème.',
    naturalFrenchExampleFr:
      '— On fait un point à 15h ? — Ça marche, pas de souci !',
    naturalFrenchExampleEs:
      '— ¿Hacemos una reunión rápida a las 15h? — ¡Hecho, sin problema!',
  },
  {
    id: 'ne-6',
    category: '3. Expresiones de oficina y café',
    exprFr: 'Tenir quelqu’un au courant',
    meaningEs: 'Mantener a alguien al tanto / informado',
    phonetic: '[te-nir o ku-ran]',
    robotSpanishTrapFr: '❌ Je vous maintiens informé.',
    naturalFrenchExampleFr:
      "Dès que j'aurai terminé les tests, je vous tiendrai au courant.",
    naturalFrenchExampleEs:
      'En cuanto haya terminado las pruebas, le mantendré al tanto.',
  },
  {
    id: 'ne-7',
    category: '4. Gustos, ganas y vida diaria',
    exprFr: 'Avoir hâte de (+ infinitif)',
    meaningEs: 'Tener muchas ganas de / Estar deseando hacer algo',
    phonetic: '[a-vwar at de]',
    robotSpanishTrapFr: '❌ J’ai beaucoup d’envie de... (Incorrecto en francés)',
    naturalFrenchExampleFr:
      "J'ai vraiment hâte de commencer mon stage et de travailler avec l'équipe de Valence !",
    naturalFrenchExampleEs:
      '¡Tengo muchísimas ganas de empezar mis prácticas y trabajar con el equipo de Valencia!',
  },
  {
    id: 'ne-8',
    category: '4. Gustos, ganas y vida diaria',
    exprFr: 'Se débrouiller (très bien)',
    meaningEs: 'Apañárselas / Defenderse muy bien (con un idioma o herramienta)',
    phonetic: '[se de-bru-ye]',
    robotSpanishTrapFr: '❌ Je me défends en français.',
    naturalFrenchExampleFr:
      "Même si j'apprends encore, je me débrouille déjà très bien pour communiquer au quotidien.",
    naturalFrenchExampleEs:
      'Aunque sigo aprendiendo, ya me desenvuelvo muy bien para comunicarme en el día a día.',
  },
];

export const IMPROV_TOPICS: ImprovTopic[] = [
  {
    id: 'imp-1',
    titleFr: 'Pourquoi vivre et étudier à Valence ?',
    titleEs: 'Habla 30s sobre cómo es vivir y estudiar en Valencia',
    promptQuestionFr:
      "Qu'est-ce que vous aimez le plus dans la ville de Valence en Espagne ?",
    helperExpressions: [
      { fr: 'la qualité de vie', es: 'la calidad de vida' },
      { fr: 'il fait beau presque toute l’année', es: 'hace buen tiempo casi todo el año' },
      { fr: 'une ville dynamique et agréable', es: 'una ciudad dinámica y agradable' },
      { fr: 'aller à la plage ou manger une vraie paella', es: 'ir a la playa o comer una auténtica paella' },
    ],
    sampleNaturalAnswerFr:
      "Franchement, j'adore vivre à Valence ! C'est une ville à taille humaine avec une qualité de vie incroyable. Il fait beau presque toute l'année, l'ambiance universitaire à l'ETSE-UV est géniale, et le week-end on peut profiter de la plage ou manger une vraie paella en famille. En plus, Valence attire de grandes entreprises technologiques comme Capgemini !",
    sampleNaturalAnswerEs:
      'Francamente, ¡me encanta vivir en Valencia! Es una ciudad de tamaño ideal con una calidad de vida increíble. Hace buen tiempo casi todo el año, el ambiente universitario en la ETSE-UV es genial y el fin de semana puedes disfrutar de la playa o comer una auténtica paella. ¡Además, Valencia atrae a grandes empresas tecnológicas como Capgemini!',
  },
  {
    id: 'imp-2',
    titleFr: 'Le Télétravail vs Le Travail au Bureau',
    titleEs: 'Da tu opinión sobre el Teletrabajo vs Ir a la Oficina',
    promptQuestionFr:
      'Préférez-vous travailler au bureau avec l’équipe ou en télétravail depuis chez vous ?',
    helperExpressions: [
      { fr: 'un modèle hybride', es: 'un modelo híbrido' },
      { fr: 'pour un stagiaire, aller au bureau est idéal', es: 'para un becario, ir a la oficina es ideal' },
      { fr: 'créer du lien avec les collègues', es: 'crear vínculo con los compañeros' },
      { fr: 'poser des questions directement', es: 'hacer preguntas directamente' },
    ],
    sampleNaturalAnswerFr:
      "À vrai dire, j'aime beaucoup le modèle hybride, mais pour mon stage de fin d'études, je préfère largement aller au bureau à Valence ! Quand on débute, c'est beaucoup plus facile d'apprendre aux côtés des collègues, de poser des questions directement et de partager un café avec l'équipe.",
    sampleNaturalAnswerEs:
      'A decir verdad, me gusta mucho el modelo híbrido, ¡pero para mis prácticas prefiero de lejos ir a la oficina en Valencia! Cuando empiezas, es mucho más fácil aprender al lado de los compañeros, hacer preguntas directamente y compartir un café con el equipo.',
  },
  {
    id: 'imp-3',
    titleFr: 'Ta routine pour apprendre le français',
    titleEs: 'Cuenta cómo estás aprendiendo francés en tu día a día',
    promptQuestionFr:
      'Comment faites-vous au quotidien pour progresser aussi vite en français ?',
    helperExpressions: [
      { fr: 'pratiquer tous les jours à voix haute', es: 'practicar todos los días en voz alta' },
      { fr: 'écouter des podcasts et répéter', es: 'escuchar podcasts y repetir' },
      { fr: "j'ai même créé ma propre application web", es: '¡incluso he creado mi propia app web!' },
      { fr: 'être constant et motivé', es: 'ser constante y estar motivado' },
    ],
    sampleNaturalAnswerFr:
      "En fait, je m'entraîne tous les jours à voix haute ! Comme je suis ingénieur, j'ai même développé une application web interactive pour réviser mes verbes, le vocabulaire technique et simuler des conversations en français. En plus, j'écoute du français tous les jours pour habituer mon oreille.",
    sampleNaturalAnswerEs:
      'De hecho, ¡entreno todos los días en voz alta! Como soy ingeniero, incluso he desarrollado una aplicación web interactiva para repasar mis verbos, el vocabulario técnico y simular conversaciones en francés. Además, escucho francés cada día para acostumbrar el oído.',
  },
];

