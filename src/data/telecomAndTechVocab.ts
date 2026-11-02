export interface TechVocabItem {
  id: string;
  category:
    | 'IA, PyTorch & TFG (DRL)'
    | 'Télématique & Architecture'
    | 'Full-Stack, Testing & CI/CD'
    | 'Agile, Scrum & Capgemini ADC';
  termFr: string;
  termEs: string;
  phonetic: string;
  contextFr: string;
  contextEs: string;
}

export const TECH_VOCAB_LIST: TechVocabItem[] = [
  // 1. IA, PyTorch & TFG (DRL)
  {
    id: 'voc-1',
    category: 'IA, PyTorch & TFG (DRL)',
    termFr: "l'apprentissage par renforcement profond (DRL)",
    termEs: 'el aprendizaje por refuerzo profundo (DRL)',
    phonetic: '[la-pran-ti-sazh par ran-for-se-man pro-fon]',
    contextFr: "Mon projet de fin d'études est basé sur l'apprentissage par renforcement profond avec PyTorch.",
    contextEs: 'Mi TFG se basa en el aprendizaje por refuerzo profundo con PyTorch.',
  },
  {
    id: 'voc-2',
    category: 'IA, PyTorch & TFG (DRL)',
    termFr: 'un réseau de neurones',
    termEs: 'una red neuronal',
    phonetic: '[un re-zo de nö-ron]',
    contextFr: "J'entraîne un réseau de neurones depuis zéro (from scratch) pour contrôler le drone.",
    contextEs: 'Entreno una red neuronal desde cero para controlar el dron.',
  },
  {
    id: 'voc-3',
    category: 'IA, PyTorch & TFG (DRL)',
    termFr: "l'atterrissage autonome",
    termEs: 'el aterrizaje autónomo',
    phonetic: '[la-te-ri-sazh o-to-nom]',
    contextFr: "L'agent intelligent doit réaliser l'atterrissage autonome sur une plateforme mobile.",
    contextEs: 'El agente inteligente debe realizar el aterrizaje autónomo sobre una plataforma móvil.',
  },
  {
    id: 'voc-4',
    category: 'IA, PyTorch & TFG (DRL)',
    termFr: 'des conditions météorologiques défavorables',
    termEs: 'condiciones meteorológicas adversas',
    phonetic: '[de kon-di-syon me-te-o-ro-lo-zhik de-fa-vo-rabl]',
    contextFr: 'Le système fonctionne même sous des conditions météorologiques défavorables.',
    contextEs: 'El sistema funciona incluso bajo condiciones meteorológicas adversas.',
  },
  {
    id: 'voc-5',
    category: 'IA, PyTorch & TFG (DRL)',
    termFr: 'la fonction de récompense',
    termEs: 'la función de recompensa (reward function)',
    phonetic: '[la fonk-syon de re-kon-pans]',
    contextFr: "J'ai optimisé la fonction de récompense pour pénaliser les mouvements brusques du drone.",
    contextEs: 'He optimizado la función de recompensa para penalizar los movimientos bruscos del dron.',
  },
  {
    id: 'voc-6',
    category: 'IA, PyTorch & TFG (DRL)',
    termFr: 'la synthèse vocale (TTS) & un modèle de langage',
    termEs: 'la síntesis de voz (TTS) y un modelo de lenguaje',
    phonetic: '[la san-tez vo-kal]',
    contextFr: "J'ai combiné un modèle de langage sur Ollama avec un outil de synthèse vocale pour automatiser des vidéos.",
    contextEs: 'Combiné un modelo de lenguaje en Ollama con una herramienta de síntesis de voz para automatizar vídeos.',
  },

  // 2. Télématique & Architecture
  {
    id: 'voc-7',
    category: 'Télématique & Architecture',
    termFr: "l'Ingénierie Télématique",
    termEs: 'la Ingeniería Telemática',
    phonetic: '[lan-zhe-nye-ri te-le-ma-tik]',
    contextFr: "L'Ingénierie Télématique combine l'informatique, le développement logiciel et les réseaux de télécommunications.",
    contextEs: 'La Ingeniería Telemática combina la informática, el desarrollo de software y las redes de telecomunicaciones.',
  },
  {
    id: 'voc-8',
    category: 'Télématique & Architecture',
    termFr: 'une architecture client-serveur',
    termEs: 'una arquitectura cliente-servidor',
    phonetic: '[ün ar-shi-tek-tür kli-an ser-vör]',
    contextFr: "Dans mon TFG, Gymnasium agit comme client et PyTorch opère comme serveur au sein d'une architecture client-serveur.",
    contextEs: 'En mi TFG, Gymnasium actúa como cliente y PyTorch opera como servidor dentro de una arquitectura cliente-servidor.',
  },
  {
    id: 'voc-9',
    category: 'Télématique & Architecture',
    termFr: 'le temps de latence & la bande passante',
    termEs: 'el tiempo de latencia y el ancho de banda',
    phonetic: '[le tan de la-tans / la band pa-sant]',
    contextFr: "En télématique, il est essentiel de réduire le temps de latence pour garantir une communication en temps réel.",
    contextEs: 'En telemática, es esencial reducir el tiempo de latencia para garantizar una comunicación en tiempo real.',
  },
  {
    id: 'voc-10',
    category: 'Télématique & Architecture',
    termFr: 'les protocoles réseau (TCP/IP, HTTP, DNS)',
    termEs: 'los protocolos de red',
    phonetic: '[le pro-to-kol re-zo]',
    contextFr: "À l'ETSE-UV, j'ai étudié en profondeur les protocoles réseau et la sécurité des systèmes.",
    contextEs: 'En la ETSE-UV he estudiado en profundidad los protocolos de red y la seguridad de sistemas.',
  },
  {
    id: 'voc-11',
    category: 'Télématique & Architecture',
    termFr: 'le Cloud Computing (informatique en nuage)',
    termEs: 'la computación en la nube (Cloud)',
    phonetic: '[le klaud kom-pyu-ting]',
    contextFr: "J'ai obtenu la certification Cloud Computing Fundamentals chez IBM et j'ai des notions de base sur AWS et Azure.",
    contextEs: 'Obtuve la certificación Cloud Computing Fundamentals en IBM y tengo nociones básicas de AWS y Azure.',
  },
  {
    id: 'voc-12',
    category: 'Télématique & Architecture',
    termFr: 'tomber en panne / administrer un serveur',
    termEs: 'caerse (averiarse) / administrar un servidor',
    phonetic: '[ton-be an pan / ad-mi-nis-tre un ser-vör]',
    contextFr: "Quand j'administrais mon serveur Java Minecraft, je devais réagir vite s'il tombait en panne.",
    contextEs: 'Cuando administraba mi servidor Java de Minecraft, tenía que reaccionar rápido si se caía.',
  },

  // 3. Full-Stack, Testing & CI/CD
  {
    id: 'voc-13',
    category: 'Full-Stack, Testing & CI/CD',
    termFr: "l'intégration continue (CI) & les tests automatisés",
    termEs: 'la integración continua y las pruebas automatizadas',
    phonetic: '[lan-te-gra-syon kon-ti-nü / le test o-to-ma-ti-ze]',
    contextFr: "En 2025, j'ai obtenu le certificat de Capgemini portant sur le Testing et l'Intégration Continue.",
    contextEs: 'En 2025 obtuve el certificado de Capgemini sobre Testing e Integración Continua.',
  },
  {
    id: 'voc-14',
    category: 'Full-Stack, Testing & CI/CD',
    termFr: 'une base de données relationnelle (SQL)',
    termEs: 'una base de datos relacional (SQL)',
    phonetic: '[ün baz de do-ne re-la-syo-nel]',
    contextFr: "J'ai conçu une application web sécurisée reliée à une base de données SQL.",
    contextEs: 'Diseñé una aplicación web segura conectada a una base de datos SQL.',
  },
  {
    id: 'voc-15',
    category: 'Full-Stack, Testing & CI/CD',
    termFr: 'la sécurité web & les requêtes SQL',
    termEs: 'la seguridad web y las consultas SQL',
    phonetic: '[la se-kü-ri-te web / le re-ket es-kü-el]',
    contextFr: "J'ai protégé les formulaires et les requêtes SQL pour garantir la sécurité de l'application web.",
    contextEs: 'Protegí los formulaires y las consultas SQL para garantizar la seguridad de la aplicación web.',
  },
  {
    id: 'voc-16',
    category: 'Full-Stack, Testing & CI/CD',
    termFr: 'la pile technologique (la stack technique)',
    termEs: 'el stack tecnológico',
    phonetic: '[la pil tek-no-lo-zhik / la stak tek-nik]',
    contextFr: 'Ma stack technique inclut Python, Java, C++, SQL et JavaScript, et je me forme sur React et Spring Boot.',
    contextEs: 'Mi stack tecnológico incluye Python, Java, C++, SQL y JavaScript, y me estoy formando en React y Spring Boot.',
  },
  {
    id: 'voc-17',
    category: 'Full-Stack, Testing & CI/CD',
    termFr: 'la mise en production / le déploiement',
    termEs: 'la puesta en producción / el despliegue',
    phonetic: '[la miz an pro-dük-syon / le de-plwa-man]',
    contextFr: 'Les tests unitaires permettent de sécuriser chaque déploiement avant la mise en production.',
    contextEs: 'Los tests unitarios permiten asegurar cada despliegue antes de la puesta en producción.',
  },

  // 4. Agile, Scrum & Capgemini ADC
  {
    id: 'voc-18',
    category: 'Agile, Scrum & Capgemini ADC',
    termFr: "un stage de fin d'études (stage conventionné)",
    termEs: 'unas prácticas curriculares de fin de grado',
    phonetic: '[un stazh de fan de-tüd]',
    contextFr: "Je candidate pour réaliser mon stage de fin d'études au sein de l'Agile Delivery Center de Valence.",
    contextEs: 'Postulo para realizar mis prácticas curriculares en el Agile Delivery Center de Valencia.',
  },
  {
    id: 'voc-19',
    category: 'Agile, Scrum & Capgemini ADC',
    termFr: 'la mêlée quotidienne (le Daily Stand-up)',
    termEs: 'la reunión diaria (Daily meeting)',
    phonetic: '[la me-le ko-ti-dyen]',
    contextFr: "En méthode Agile, la mêlée quotidienne permet de partager l'avancement et de signaler rapidement un blocage.",
    contextEs: 'En metodología Agile, la daily permite compartir el avance y señalar rápidamente un bloqueo.',
  },
  {
    id: 'voc-20',
    category: 'Agile, Scrum & Capgemini ADC',
    termFr: 'un sprint & la rétrospective',
    termEs: 'un sprint y la retrospectiva',
    phonetic: '[un sprint / la re-tro-spek-tiv]',
    contextFr: "À la fin de chaque sprint, la rétrospective nous aide à nous améliorer en tant qu'équipe.",
    contextEs: 'Al final de cada sprint, la retrospectiva nos ayuda a mejorar como equipo.',
  },
  {
    id: 'voc-21',
    category: 'Agile, Scrum & Capgemini ADC',
    termFr: "l'esprit d'équipe & la capacité d'adaptation",
    termEs: 'el espíritu de equipo y la capacidad de adaptación',
    phonetic: '[les-pri de-kip / la ka-pa-si-te da-dap-ta-syon]',
    contextFr: "Je me distingue par mon esprit d'équipe, ma proactivité et ma grande capacité d'adaptation.",
    contextEs: 'Destaco por mi espíritu de equipo, mi proactividad y mi gran capacidad de adaptación.',
  },
  {
    id: 'voc-22',
    category: 'Agile, Scrum & Capgemini ADC',
    termFr: "l'apprentissage continu & être orienté résultats",
    termEs: 'el aprendizaje continuo y estar orientado a resultados',
    phonetic: '[la-pran-ti-sazh kon-ti-nü]',
    contextFr: "Comme vous pouvez le voir sur mon CV, je suis très engagé dans l'apprentissage continu.",
    contextEs: 'Como pueden ver en mi CV, estoy muy comprometido con el aprendizaje continuo.',
  },
];

