export interface PitchVersion {
  id: string;
  title: string;
  duration: string;
  badge: string;
  paragraphs: {
    label: string;
    fr: string;
    es: string;
    phoneticTips: string;
    keyConnectors: string[];
  }[];
}

export interface CVProjectDefense {
  id: string;
  year: string;
  titleEs: string;
  titleFr: string;
  category: 'TFG & IA' | 'Certificat Capgemini' | 'Automatisation & IA' | 'Full-Stack & Sécurité' | 'Java & Serveurs' | 'Python & Jeux';
  techStack: string[];
  pitchFr: string;
  pitchEs: string;
  followUpQuestionFr: string;
  followUpQuestionEs: string;
  followUpAnswerFr: string;
  followUpAnswerEs: string;
  keyVerbsUsed: string[];
  vocabularyHighlight: { fr: string; es: string }[];
}

export interface RoadmapWeek {
  weekNumber: number;
  title: string;
  subtitle: string;
  focus: string;
  tasks: {
    id: string;
    title: string;
    description: string;
    moduleTarget: 'pitch' | 'grammar' | 'vocab' | 'simulator' | 'survival';
  }[];
}

export const SAMUEL_PROFILE = {
  fullName: 'Samuel Eduardo Ramírez Zambrano',
  university: 'ETSE-UV (Escola Tècnica Superior d’Enginyeria - Universitat de València)',
  degreeFr: 'quatrième et dernière année d’Ingénierie Télématique',
  targetRoleFr: 'stage de fin d’études (prácticas curriculares)',
  targetCompany: 'Capgemini — Agile Delivery Center (ADC) de Valence',
  languages: [
    { lang: 'Espagnol', level: 'Langue maternelle (Natif)' },
    { lang: 'Anglais', level: 'Bilingue / Natif' },
    { lang: 'Français', level: 'Objectif B2 Opérationnel (Entretien)' },
    { lang: 'Japonais', level: 'Notions de base' },
  ],
  goldenHooks: [
    {
      title: 'Certificat Capgemini (2025)',
      fr: 'J’ai déjà obtenu la certification « Testing et Intégration Continue » délivrée par Capgemini en 2025.',
      es: 'Ya obtuve el certificado «Testing + Integración Continua» impartido por Capgemini en 2025 (demuestra interés real y previo en su metodología).',
    },
    {
      title: 'TFG de Pointe (Telemática + IA en PyTorch)',
      fr: 'Mon projet de fin d’études porte sur l’apprentissage par renforcement profond (DRL) avec PyTorch et une architecture client-serveur.',
      es: 'Tu TFG une exactamente la Ingeniería Telemática (arquitectura cliente-servidor Gymnasium ↔ PyTorch) con Inteligencia Artificial avanzada (Deep Q-Network).',
    },
    {
      title: 'Profil Polyvalent & Bilingue Anglais',
      fr: 'Je maîtrise Python, Java, C++, SQL et JavaScript, j’apprends actuellement React, Node.js et Spring Boot, et je suis bilingue en anglais.',
      es: 'El stack Java + Spring Boot + React + Python junto con tu inglés nativo es exactamente lo que más demanda el ADC de Capgemini en Valencia para proyectos internacionales.',
    },
  ],
};

export const PITCH_VERSIONS: PitchVersion[] = [
  {
    id: 'pitch-complete-2min',
    title: 'Le Pitch Royal (2 minutes) — Spécial Capgemini Valence',
    duration: '1 min 45 s - 2 min',
    badge: 'Recommandé pour « Parlez-moi de vous »',
    paragraphs: [
      {
        label: '1. Accroche & Formation (ETSE-UV)',
        fr: "Bonjour, je m'appelle Samuel Eduardo Ramírez. Actuellement, je suis étudiant en quatrième et dernière année d'Ingénierie Télématique à l'Université de Valence, à l'ETSE-UV. Je vous remercie tout d'abord pour l'occasion de passer cet entretien aujourd'hui.",
        es: 'Buenos días, me llamo Samuel Eduardo Ramírez. Actualmente soy estudiante de cuarto y último año de Ingeniería Telemática en la Universitat de València (ETSE-UV). En primer lugar, les agradezco la oportunidad de realizar esta entrevista hoy.',
        phoneticTips: 'Pronuncia "Actuellement" (actualmente), "Ingénierie Télématique" [an-zhe-nie-ri te-le-ma-tik], y recuerda que la -t final de "étudiant" es muda.',
        keyConnectors: ['Actuellement', "Tout d'abord", "l'occasion de"],
      },
      {
        label: '2. Profil Technique & Stack (Python, Java, Web, Spring Boot, React)',
        fr: "Au cours de mes études et à travers mes projets personnels, j'ai développé une solide base en programmation, notamment en Python, Java, C++, SQL et JavaScript. De plus, comme je suis quelqu'un de très curieux et proactif, je me forme en ce moment sur React, Node.js et Spring Boot afin de maîtriser le développement Full-Stack moderne.",
        es: 'A lo largo de mis estudios y a través de mis proyectos personales, he desarrollado una base sólida en programación, especialmente en Python, Java, C++, SQL y JavaScript. Además, como soy alguien muy curioso y proactivo, me estoy formando ahora mismo en React, Node.js y Spring Boot con el fin de dominar el desarrollo Full-Stack moderno.',
        phoneticTips: 'En "j\'ai développé" [zhe de-ve-lo-pe] marca bien el acento final para diferenciar pasado de presente. "Afin de" = con el fin de (conector B2).',
        keyConnectors: ['Au cours de', 'notamment', 'De plus', 'en ce moment', 'afin de'],
      },
      {
        label: '3. Ton Projet de Fin d’Études (TFG : DRL + PyTorch + Client-Serveur)',
        fr: "En parallèle, je travaille actuellement sur mon projet de fin d'études, qui combine la télématique et l'intelligence artificielle. Plus précisément, je développe avec PyTorch un agent d'apprentissage par renforcement profond (Deep Q-Network) capable de faire atterrir un drone de manière autonome sur une plateforme mobile, même sous des conditions météorologiques défavorables, en utilisant une architecture client-serveur avec Gymnasium.",
        es: 'En paralelo, trabajo actualmente en mi TFG, que combina la telemática y la inteligencia artificial. Más concretamente, estoy desarrollando con PyTorch un agente de aprendizaje por refuerzo profundo (DQN) capaz de hacer aterrizar un dron de forma autónoma sobre una plataforma móvil, incluso bajo condiciones meteorológicas adversas, utilizando una arquitectura cliente-servidor con Gymnasium.',
        phoneticTips: '"Apprentissage par renforcement profond" [a-pran-ti-sazh par ran-for-se-man pro-fon]. Si te cuesta "météorologiques", puedes decir "sous des conditions climatiques difficiles".',
        keyConnectors: ['En parallèle', 'Plus précisément', 'de manière autonome', 'même sous'],
      },
      {
        label: '4. Le Coup de Maître : Ton Certificat Capgemini 2025 & Motivation ADC',
        fr: "Pourquoi l'Agile Delivery Center de Capgemini à Valence ? En fait, en 2025, j'ai eu la chance de suivre et d'obtenir la certification « Testing et Intégration Continue » dispensée par Capgemini. Cette expérience m'a énormément plu et m'a donné envie d'intégrer vos équipes pour mon stage de fin d'études. Étant bilingue en anglais et espagnol, et très motivé pour perfectionner mon français au quotidien, je suis prêt à m'investir pleinement dans vos projets internationaux.",
        es: '¿Por qué el Agile Delivery Center de Capgemini en Valencia? De hecho, en 2025 tuve la suerte de cursar y obtener la certificación «Testing e Integración Continua» impartida por Capgemini. Esa experiencia me gustó muchísimo y me dio ganas de unirme a vuestros equipos para mis prácticas curriculares. Siendo bilingüe en inglés y español, y muy motivado por perfeccionar mi francés día a día, estoy listo para implicarme al máximo en vuestros proyectos internacionales.',
        phoneticTips: '"Stage de fin d\'études" = prácticas curriculares de fin de grado. "Étant bilingue" (participio presente, estructura muy valorada en nivel B2).',
        keyConnectors: ['En fait', "j'ai eu la chance de", 'Étant donné / Étant', 'au quotidien'],
      },
    ],
  },
  {
    id: 'pitch-express-60s',
    title: 'Le Pitch Express (60 secondes) — Direct & Percutant',
    duration: '60 secondes',
    badge: 'Idéal si le recruteur demande une présentation courte',
    paragraphs: [
      {
        label: '1. Identité & Études',
        fr: "Bonjour, je suis Samuel Ramírez, étudiant en dernière année d'Ingénierie Télématique à l'Université de Valence (ETSE-UV).",
        es: 'Hola, soy Samuel Ramírez, estudiante de último año de Ingeniería Telemática en la Universitat de València (ETSE-UV).',
        phoneticTips: 'Frase corta, segura y con sonrisa en la voz.',
        keyConnectors: ['en dernière année de'],
      },
      {
        label: '2. Compétences & TFG',
        fr: "Je suis passionné par le développement logiciel et l'intelligence artificielle. Je programme principalement en Python, Java, C++ et JavaScript, et j'apprends actuellement React et Spring Boot. Pour mon projet de fin d'études, je conçois un réseau de neurones en PyTorch pour l'atterrissage autonome de drones via une architecture client-serveur.",
        es: 'Me apasiona el desarrollo de software y la IA. Programo principalmente en Python, Java, C++ y JS, y actualmente aprendo React y Spring Boot. Para mi TFG, diseño una red neuronal en PyTorch para el aterrizaje autónomo de drones mediante una arquitectura cliente-servidor.',
        phoneticTips: '"Je conçois" [zhe kon-swa] (del verbo concevoir = diseñar/concebir, verbo estrella B2).',
        keyConnectors: ['principalement', 'actuellement', 'via'],
      },
      {
        label: '3. Pourquoi Capgemini Valence',
        fr: "Après avoir obtenu en 2025 le certificat de Capgemini en Testing et Intégration Continue, mon objectif est de réaliser mon stage de fin d'études au sein de l'Agile Delivery Center de Valence pour apporter ma capacité d'adaptation, mon anglais bilingue et mon esprit d'équipe.",
        es: 'Tras haber obtenido en 2025 el certificado de Capgemini en Testing e Integración Continua, mi objetivo es realizar mis prácticas de fin de grado en el ADC de Valencia para aportar mi capacidad de adaptación, mi inglés bilingüe y mi espíritu de equipo.',
        phoneticTips: '"Au sein de" [o san de] = en el seno de / dentro de (expresión muy elegante para entrevistas).',
        keyConnectors: ['Après avoir obtenu', 'au sein de', 'afin de / pour'],
      },
    ],
  },
];

export const CV_PROJECTS_DEFENSE: CVProjectDefense[] = [
  {
    id: 'proj-tfg-drl',
    year: '2026 (En cours)',
    titleEs: 'TFG: Agente DRL en PyTorch para Navegación y Aterrizaje Autónomo de UAV (Dron)',
    titleFr: 'PFE (TFG) : Agent DRL en PyTorch pour la Navigation et l’Atterrissage Autonome de Drones',
    category: 'TFG & IA',
    techStack: ['Python', 'PyTorch', 'Deep Q-Network (DQN)', 'Gymnasium', 'Architecture Client-Serveur'],
    pitchFr:
      "Dans le cadre de mon projet de fin d'études à l'ETSE-UV, je développe un système de contrôle intelligent basé sur l'apprentissage par renforcement profond (Deep Reinforcement Learning). L'objectif est de permettre à un drone (UAV) d'atterrir de façon autonome sur une plateforme mobile malgré des conditions climatiques difficiles, comme le vent ou la turbulence. Sur le plan télématique, j'ai mis en place une architecture client-serveur : l'environnement de simulation Gymnasium agit comme client, tandis que le réseau de neurones sous PyTorch fonctionne comme serveur pour prendre les décisions en temps réel.",
    pitchEs:
      'En el marco de mi TFG en la ETSE-UV, desarrollo un sistema de control inteligente basado en aprendizaje por refuerzo profundo (DRL). El objetivo es permitir que un dron (UAV) aterrice de forma autónoma sobre una plataforma móvil a pesar de condiciones climáticas difíciles, como viento o turbulencias. En el plano telemático, implementé una arquitectura cliente-servidor: el entorno de simulación Gymnasium actúa como cliente, mientras que la red neuronal en PyTorch funciona como servidor para tomar decisiones en tiempo real.',
    followUpQuestionFr: "Quelle a été la principale difficulté technique dans ce projet de fin d'études ?",
    followUpQuestionEs: '¿Cuál ha sido la principal dificultad técnica en este TFG?',
    followUpAnswerFr:
      "Le principal défi a été de concevoir la fonction de récompense (reward function) et de réduire la latence de communication entre le client Gymnasium et le serveur PyTorch, afin que l'agent puisse ajuster sa trajectoire rapidement face aux perturbations du vent.",
    followUpAnswerEs:
      'El principal reto ha sido diseñar la función de recompensa y reducir la latencia de comunicación entre el cliente Gymnasium y el servidor PyTorch, para que el agente pueda ajustar su trayectoria rápidamente frente a las perturbaciones del viento.',
    keyVerbsUsed: ['développer (présent)', 'permettre de (infinitif)', 'mettre en place (passé composé)', 'concevoir (infinitif)'],
    vocabularyHighlight: [
      { fr: "le projet de fin d'études (PFE)", es: 'el Trabajo de Fin de Grado (TFG)' },
      { fr: "l'apprentissage par renforcement profond", es: 'el aprendizaje por refuerzo profundo' },
      { fr: 'un réseau de neurones', es: 'una red neuronal' },
      { fr: 'atterrir sur une plateforme mobile', es: 'aterrizar sobre una plataforma móvil' },
      { fr: 'tandis que', es: 'mientras que (conector B2)' },
    ],
  },
  {
    id: 'proj-capgemini-cert',
    year: '2025',
    titleEs: 'Certificado Capgemini: Testing + Integración Continua (2025)',
    titleFr: 'Certification Capgemini : Testing et Intégration Continue (CI)',
    category: 'Certificat Capgemini',
    techStack: ['Testing Automatisé', 'Intégration Continue (CI)', 'Qualité Logicielle', 'DevOps / Agile'],
    pitchFr:
      "En 2025, j'ai suivi la formation « Testing et Intégration Continue » organisée par Capgemini. Grâce à cette certification, j'ai compris l'importance d'automatiser les tests dès le début du développement pour garantir la qualité du code et éviter les régressions lors de la mise en production. C'est d'ailleurs cette formation qui m'a convaincu de postuler au sein de l'Agile Delivery Center de Valence.",
    pitchEs:
      'En 2025 realicé la formación «Testing e Integración Continua» organizada por Capgemini. Gracias a esta certificación, comprendí la importancia de automatizar las pruebas desde el inicio del desarrollo para garantizar la calidad del código y evitar regresiones al pasar a producción. De hecho, fue esta formación la que me convenció de postular al Agile Delivery Center de Valencia.',
    followUpQuestionFr: "Qu'avez-vous retenu de plus important sur l'intégration continue ?",
    followUpQuestionEs: '¿Qué fue lo más importante que aprendiste sobre la integración continua?',
    followUpAnswerFr:
      "J'ai appris que l'intégration continue permet de détecter les erreurs très tôt en intégrant régulièrement le travail de chaque développeur. Cela facilite la collaboration en équipe Agile et assure une livraison fiable pour le client.",
    followUpAnswerEs:
      'Aprendí que la integración continua permite detectar errores muy pronto integrando regularmente el trabajo de cada desarrollador. Esto facilita la colaboración en equipo Agile y asegura una entrega fiable para el cliente.',
    keyVerbsUsed: ['suivre (passé composé: j’ai suivi)', 'comprendre (j’ai compris)', 'convaincre (m’a convaincu)'],
    vocabularyHighlight: [
      { fr: "l'intégration continue", es: 'la integración continua' },
      { fr: 'éviter les régressions', es: 'evitar regresiones / fallos nuevos' },
      { fr: 'la mise en production', es: 'el paso a producción' },
      { fr: "c'est d'ailleurs", es: 'de hecho / es precisamente por eso que' },
    ],
  },
  {
    id: 'proj-ollama-pipeline',
    year: '2026',
    titleEs: 'Pipeline de Automatización con IA (Ollama + TTS para TikTok/Reels)',
    titleFr: 'Pipeline d’Automatisation Vidéo avec IA Locale (Ollama & Synthèse Vocale TTS)',
    category: 'Automatisation & IA',
    techStack: ['Python', 'Ollama (LLM Local)', 'TTS (Text-to-Speech)', 'Automatisation de Pipeline', 'Certifications Claude & IBM AI'],
    pitchFr:
      "Récemment, j'ai créé une pipeline automatisée en Python qui génère des vidéos courtes à partir d'histoires publiées sur Reddit. J'ai intégré Ollama pour exécuter un modèle de langage localement afin de traiter et adapter le texte, puis un système de synthèse vocale (TTS) pour générer la narration audio automatiquement. De plus, j'ai complété mes connaissances avec les certifications d'Anthropic (Claude 101 et Claude Code in Action) ainsi que celles d'IBM sur l'IA et le Cloud.",
    pitchEs:
      'Recientemente creé una pipeline automatizada en Python que genera vídeos cortos a partir de historias publicadas en Reddit. Integré Ollama para ejecutar un modelo de lenguaje localmente con el fin de procesar y adaptar el texto, y luego un sistema TTS para generar la narración de audio automáticamente. Además, completé mis conocimientos con las certificaciones de Anthropic (Claude 101 y Claude Code in Action) y de IBM sobre IA y Cloud.',
    followUpQuestionFr: 'Pourquoi avez-vous choisi Ollama en local plutôt qu’une API payante ?',
    followUpQuestionEs: '¿Por qué elegiste Ollama en local en lugar de una API de pago?',
    followUpAnswerFr:
      "J'ai choisi Ollama parce que cela permet d'exécuter le modèle directement sur ma machine sans coûts d'API, tout en gardant le contrôle total sur les données et sur les performances du pipeline.",
    followUpAnswerEs:
      'Elegí Ollama porque permite ejecutar el modelo directamente en mi máquina sin costes de API, manteniendo el control total sobre los datos y el rendimiento de la pipeline.',
    keyVerbsUsed: ['créer (j’ai créé)', 'intégrer (j’ai intégré)', 'traiter (infinitif)', 'choisir (j’ai choisi)'],
    vocabularyHighlight: [
      { fr: 'une pipeline automatisée', es: 'una pipeline automatizada' },
      { fr: 'la synthèse vocale', es: 'la síntesis de voz (TTS)' },
      { fr: 'tout en gardant', es: 'manteniendo al mismo tiempo (gerundio B2)' },
    ],
  },
  {
    id: 'proj-web-secure',
    year: '2026',
    titleEs: 'Desarrollo de Página Web Funcional y Segura (HTML, CSS, JS, PHP, SQL)',
    titleFr: 'Développement d’une Application Web Fonctionnelle et Sécurisée',
    category: 'Full-Stack & Sécurité',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'SQL', 'React & Spring Boot (en apprentissage)'],
    pitchFr:
      "En 2026, j'ai développé une application web complète et sécurisée en utilisant HTML, CSS, JavaScript pour le front-end, ainsi que PHP et une base de données SQL pour le back-end. J'ai accordé une attention particulière à la sécurité, notamment à la validation des entrées utilisateur et à la protection contre les injections SQL. Aujourd'hui, j'élargis ces compétences en apprenant React, Node.js et Spring Boot.",
    pitchEs:
      'En 2026 desarrollé una aplicación web completa y segura utilizando HTML, CSS y JavaScript para el front-end, así como PHP y una base de datos SQL para el back-end. Presté especial atención a la seguridad, en concreto a la validación de entradas del usuario y a la protección contra inyecciones SQL. Hoy en día amplío estas competencias aprendiendo React, Node.js y Spring Boot.',
    followUpQuestionFr: 'Préférez-vous travailler sur le Front-End ou sur le Back-End ?',
    followUpQuestionEs: '¿Prefieres trabajar en Front-End o en Back-End?',
    followUpAnswerFr:
      "J'apprécie particulièrement le Back-End et la logique serveur avec Python ou Java/Spring Boot, mais j'aime avoir une vision Full-Stack avec React pour comprendre l'ensemble de l'architecture d'un projet.",
    followUpAnswerEs:
      'Disfruto especialmente del Back-End y la lógica de servidor con Python o Java/Spring Boot, pero me gusta tener una visión Full-Stack con React para comprender toda la arquitectura de un proyecto.',
    keyVerbsUsed: ['accorder une attention (passé composé)', 'élargir (présent: j’élargis)', 'apprécier (présent)'],
    vocabularyHighlight: [
      { fr: 'accorder une attention particulière à', es: 'prestar especial atención a' },
      { fr: 'les entrées utilisateur', es: 'los inputs / entradas del usuario' },
      { fr: "l'ensemble de l'architecture", es: 'el conjunto de la arquitectura' },
    ],
  },
  {
    id: 'proj-minecraft-java',
    year: '2019 - 2022',
    titleEs: 'Servidor Java "DuoLegends" (+400€ ingresos) & Asistente de Voz / Juegos Python',
    titleFr: 'Serveur Java « DuoLegends » & Projets Python (Assistant Vocal et Jeux 2D)',
    category: 'Java & Serveurs',
    techStack: ['Java', 'Administration Serveur', 'Python', 'Pygame', 'Gestion de Communauté'],
    pitchFr:
      "J'ai commencé à programmer très jeune par passion. Par exemple, j'ai développé et administré un serveur Minecraft en Java appelé « DuoLegends », qui a généré plus de 400 euros de revenus. Cette expérience m'a appris à gérer un serveur en production, à optimiser les performances en Java et à écouter les besoins des utilisateurs. Par la suite, j'ai aussi programmé un assistant vocal en Python pour automatiser des tâches sur mon ordinateur ainsi que plusieurs jeux en 2D.",
    pitchEs:
      'Empecé a programar muy joven por pasión. Por ejemplo, desarrollé y administré un servidor de Minecraft en Java llamado «DuoLegends», que generó más de 400 euros de ingresos. Esta experiencia me enseñó a gestionar un servidor en producción, optimizar el rendimiento en Java y escuchar las necesidades de los usuarios. Posteriormente, también programé un asistente de voz en Python para automatizar tareas en mi ordenador y varios juegos 2D.',
    followUpQuestionFr: "Qu'est-ce que cette première expérience avec le serveur Java vous a apporté ?",
    followUpQuestionEs: '¿Qué te aportó esa primera experiencia con el servidor en Java?',
    followUpAnswerFr:
      "Même si c'était un projet de jeunesse, cela m'a appris la responsabilité : quand un serveur tombe en panne et qu'il y a de vrais utilisateurs connectés, il faut analyser les logs et résoudre les problèmes rapidement.",
    followUpAnswerEs:
      'Aunque fue un proyecto de juventud, me enseñó responsabilidad: cuando un servidor se cae y hay usuarios reales conectados, hay que analizar los logs y resolver los problemas rápidamente.',
    keyVerbsUsed: ['administrer', 'générer', 'apprendre à', 'tomber en panne (averiarse/caerse)'],
    vocabularyHighlight: [
      { fr: 'générer des revenus', es: 'generar ingresos' },
      { fr: 'les besoins des utilisateurs', es: 'las necesidades de los usuarios' },
      { fr: 'tomber en panne', es: 'caerse el servidor / averiarse' },
    ],
  },
];

export const FOUR_WEEK_ROADMAP: RoadmapWeek[] = [
  {
    weekNumber: 1,
    title: 'Semaine 1 : Fondations B2, Pitch Personnel & Verbes Clés',
    subtitle: 'Sécuriser les 3 premières minutes de l’entretien et les temps de base',
    focus: 'Fluidez en tu presentación, por qué Capgemini Valencia (tu certificado 2025) y dominio de Présent / Passé Composé.',
    tasks: [
      {
        id: 'w1-t1',
        title: 'Maîtriser le Pitch de 2 minutes (« Parlez-moi de vous »)',
        description: 'Escuchar el audio del Pitch Royal 5 veces y grabarte con el micrófono hasta decirlo sin leer.',
        moduleTarget: 'pitch',
      },
      {
        id: 'w1-t2',
        title: 'Passé Composé vs Présent : Les 12 verbes d’ingénieur',
        description: 'Dominar j’ai développé, j’ai conçu, j’ai suivi, j’ai appris, je travaille, j’apprends en el módulo Híbrido.',
        moduleTarget: 'grammar',
      },
      {
        id: 'w1-t3',
        title: 'Expliquer ton Certificat Capgemini 2025 (Testing + CI)',
        description: 'Aprender tu gancho estrella: cómo conectar tu formación previa en Capgemini con las prácticas en el ADC de Valencia.',
        moduleTarget: 'pitch',
      },
      {
        id: 'w1-t4',
        title: 'Éliminer les 10 Faux-Amis critiques Espagnol/Anglais → Français',
        description: 'Dominar Actuellement, Assister, Réaliser, Opportunité/Occasion, Supporter.',
        moduleTarget: 'grammar',
      },
    ],
  },
  {
    weekNumber: 2,
    title: 'Semaine 2 : Défense du TFG (PyTorch/DRL) & Projets du CV',
    subtitle: 'Savoir parler de tes projets techniques avec naturel et structure B2',
    focus: 'Explicar de forma sencilla y brillante tu TFG de drones + IA y tus proyectos en Python, Java y Web.',
    tasks: [
      {
        id: 'w2-t1',
        title: 'Défendre ton TFG (Agent DRL en PyTorch & Architecture Client-Serveur)',
        description: 'Practicar la explicación de tu TFG en la ETSE-UV usando conectores como "Plus précisément" y "Tandis que".',
        moduleTarget: 'pitch',
      },
      {
        id: 'w2-t2',
        title: 'Vocabulaire Télématique, IA & Développement Full-Stack',
        description: 'Aprender los 35 términos clave de tu stack (réseau de neurones, latence, base de données, sécurité, API, CI/CD).',
        moduleTarget: 'vocab',
      },
      {
        id: 'w2-t3',
        title: 'Raconter tes projets : Pipeline Ollama/TTS, Web Sécurisée & Serveur Java',
        description: 'Usar el pasado (Passé Composé + Imparfait) para contar qué hiciste y qué aprendiste en cada proyecto.',
        moduleTarget: 'pitch',
      },
      {
        id: 'w2-t4',
        title: 'Maîtriser les Connecteurs Logiques B2 (Cause, But, Opposition)',
        description: 'Integrar "Afin de", "Étant donné que", "Cependant", "De plus" y "Grâce à" en tus respuestas.',
        moduleTarget: 'grammar',
      },
    ],
  },
  {
    weekNumber: 3,
    title: 'Semaine 3 : Méthode Agile, Questions RH (STAR) & Subjonctif/Conditionnel',
    subtitle: 'Montrer ton esprit d’équipe et ta maturité professionnelle pour l’ADC',
    focus: 'Como no habrá prueba técnica pura, aquí es donde ganas la plaza: actitud Agile, trabajo en equipo, adaptación y nivel B2.',
    tasks: [
      {
        id: 'w3-t1',
        title: 'Vocabulaire Agile / Scrum & Valeurs de Capgemini',
        description: 'Dominar mêlée quotidienne (daily), sprint, rétrospective, esprit d’équipe, audace, confiance.',
        moduleTarget: 'vocab',
      },
      {
        id: 'w3-t2',
        title: 'Le Conditionnel & Le Subjonctif (Les marqueurs du niveau B2)',
        description: 'Aprender 6 estructuras fijas en subjuntivo y condicional ("J’aimerais apporter...", "Il faut que nous soyons...", "Bien que ce soit...").',
        moduleTarget: 'grammar',
      },
      {
        id: 'w3-t3',
        title: 'Répondre aux questions sur tes Forces, Faiblesses & Travail en équipe',
        description: 'Practicar cómo transformar tu nivel de francés en aprendizaje en una ventaja junto con tu inglés nativo.',
        moduleTarget: 'simulator',
      },
      {
        id: 'w3-t4',
        title: 'Méthode STAR : Résolution d’un problème ou blocage dans un projet',
        description: 'Preparar una anécdota real (de la universidad o del TFG) usando Situation, Tâche, Action, Résultat.',
        moduleTarget: 'simulator',
      },
    ],
  },
  {
    weekNumber: 4,
    title: 'Semaine 4 : Simulations Intensives à Voix Haute & Gestion des Imprévus',
    subtitle: 'Automatiser les réflexes oraux et arriver à l’entretien à 100% de confiance',
    focus: 'Simulacros con micrófono, velocidad de habla natural, pronunciación y frases salvavidas por si no entiendes algo.',
    tasks: [
      {
        id: 'w4-t1',
        title: 'Simuler l’entretien complet à voix haute (Mode Chronométré)',
        description: 'Completar al menos 3 rondas completas en el Simulador de Entrevista logrando >80% de palabras clave.',
        moduleTarget: 'simulator',
      },
      {
        id: 'w4-t2',
        title: 'Mémoriser la Fiche de Survie (Phrases Joker B2)',
        description: 'Saber pedir que repitan una pregunta con elegancia ("Pourriez-vous reformuler votre question, s’il vous plaît ?").',
        moduleTarget: 'survival',
      },
      {
        id: 'w4-t3',
        title: 'Préparer tes 3 questions finales à poser au recruteur de Capgemini',
        description: 'Tener listas tus preguntas en francés para el cierre de la entrevista (causa una impresión brutal).',
        moduleTarget: 'survival',
      },
      {
        id: 'w4-t4',
        title: 'Répétition Générale J-1 : Pitch + TFG + Motivation sans notes',
        description: 'Repaso final de confianza con velocidad de audio a 1.0x.',
        moduleTarget: 'simulator',
      },
    ],
  },
];

