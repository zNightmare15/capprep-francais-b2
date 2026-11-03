export interface WrittenPromptScenario {
  id: string;
  type: 'E-mail Professionnel Agile' | 'E-mail Incident / Bug' | 'E-mail Livraison & Tests' | 'Essai Court : Projet Technique' | 'Essai Court : Motivation Capgemini';
  titleEs: string;
  scenarioPromptFr: string;
  scenarioPromptEs: string;
  targetWordCount: number;
  timeLimitMinutes: number;
  requiredChecklist: {
    labelEs: string;
    patterns: string[];
  }[];
  quickInsertPhrases: string[];
  modelSubjectFr?: string;
  modelAnswerFr: string;
  modelAnswerEs: string;
  keyTakeawayEs: string;
}

export interface WrittenQcmQuestion {
  id: string;
  topic: string;
  sentenceFr: string;
  translationEs: string;
  options: string[];
  correctAnswer: string;
  explanationEs: string;
}

export const EMAIL_MASTER_TEMPLATE_BLOCKS = [
  {
    step: '1. Objet (Asunto claro y directo)',
    fr: 'Objet : Point d’avancement sur le sprint #4 / Question technique concernant le module API',
    es: 'Asunto: Estado de avance del sprint #4 / Consulta técnica sobre el módulo API',
    tip: 'En francés profesional nunca dejes el asunto vacío; usa "Point d\'avancement sur..." o "Suivi du projet...".',
  },
  {
    step: '2. Formule d’appel (Saludo formal)',
    fr: 'Bonjour Madame Moreau, / Bonjour Monsieur Dupont, / Bonjour à toute l’équipe,',
    es: 'Buenos días Sra. Moreau, / Buenos días Sr. Dupont, / Buenos días a todo el equipo,',
    tip: '¡OJO! En Francia NUNCA se dice "Cher Monsieur" en un correo de trabajo normal; se usa siempre "Bonjour Monsieur," o "Bonjour [Prénom]," si ya hay confianza.',
  },
  {
    step: '3. Contexte / Accroche (Por qué escribes)',
    fr: 'Suite à notre mêlée quotidienne de ce matin, je vous écris afin de faire le point sur l’avancement de ma tâche.',
    es: 'Tras nuestra reunión diaria (daily) de esta mañana, le escribo con el fin de informar sobre el avance de mi tarea.',
    tip: '"Suite à..." (En relación con / Tras...) + "afin de..." (con el fin de) te da nivel B2 en la primera línea.',
  },
  {
    step: '4. Développement : Action + Problème + Solution',
    fr: 'D’une part, j’ai terminé le développement du module et validé les tests unitaires. Cependant, j’ai rencontré un léger blocage lié à la base de données. Par conséquent, pourriez-vous m’accorder dix minutes cet après-midi pour en discuter ?',
    es: 'Por una parte, he terminado el desarrollo del módulo y validado los tests unitarios. Sin embargo, he encontrado un pequeño bloqueo relacionado con la base de datos. Por consiguiente, ¿podría concederme diez minutos esta tarde para comentarlo?',
    tip: 'Combina pasado compuesto (j\'ai terminé), un conector de oposición (Cependant) y una petición educada en condicional (pourriez-vous).',
  },
  {
    step: '5. Formule de congé (Despedida profesional B2)',
    fr: 'Je vous remercie par avance pour votre aide et je reste à votre entière disposition.\n\nBien cordialement,\nSamuel Ramírez',
    es: 'Le agradezco de antemano su ayuda y quedo a su entera disposición.\n\nAtentamente / Un cordial saludo,\nSamuel Ramírez',
    tip: 'Memoriza esta línea final exacta: vale para el 100% de correos que escribirás en tu prueba y en tus prácticas.',
  },
];

export const WRITTEN_TEST_SCENARIOS: WrittenPromptScenario[] = [
  {
    id: 'ws-1',
    type: 'E-mail Professionnel Agile',
    titleEs: 'Caso 1 (El más frecuente): Informar de tu avance y pedir ayuda por un bloqueo técnico',
    scenarioPromptFr:
      "Vous êtes stagiaire chez Capgemini. Vous écrivez un e-mail (80-120 mots) à votre chef de projet (M. Laurent) pour l'informer que vous avez terminé la première partie de votre tâche (l'interface web), mais que vous rencontrez un blocage technique avec la connexion à la base de données SQL. Vous lui proposez un court point (réunion) cet après-midi.",
    scenarioPromptEs:
      'Estás de prácticas en Capgemini. Escribe un correo (80-120 palabras) a tu jefe de proyecto (M. Laurent) para informarle de que has terminado la primera parte de tu tarea (la interfaz web), pero que tienes un bloqueo técnico con la conexión a la base de datos SQL. Proponle una breve reunión esta tarde.',
    targetWordCount: 95,
    timeLimitMinutes: 12,
    requiredChecklist: [
      {
        labelEs: 'Saludo formal (Bonjour Monsieur...)',
        patterns: ['bonjour'],
      },
      {
        labelEs: 'Expresión de propósito/contexto (Suite à / afin de / au sujet de)',
        patterns: ['suite à', 'afin de', 'au sujet de', 'concernant', 'faire le point'],
      },
      {
        labelEs: 'Conector de oposición B2 (Cependant / Néanmoins / Toutefois)',
        patterns: ['cependant', 'néanmoins', 'toutefois', 'mais'],
      },
      {
        labelEs: 'Petición en condicional (Pourriez-vous / Serait-il possible)',
        patterns: ['pourriez-vous', 'serait-il', 'auriez-vous', 'possible'],
      },
      {
        labelEs: 'Cierre formal (disposition / cordialement)',
        patterns: ['cordialement', 'disposition', 'remercie'],
      },
    ],
    quickInsertPhrases: [
      'Bonjour Monsieur Laurent,',
      'Je vous écris afin de faire le point sur l’avancement de ma tâche.',
      'Tout d’abord, je tiens à vous informer que j’ai terminé',
      'Cependant, je rencontre actuellement un blocage technique concernant',
      'Par conséquent, seriez-vous disponible cet après-midi pour un court point ?',
      'Je reste à votre entière disposition.',
      'Bien cordialement, Samuel Ramírez',
    ],
    modelSubjectFr: 'Objet : Point d’avancement et blocage technique – Connexion Base de Données SQL',
    modelAnswerFr: `Bonjour Monsieur Laurent,

Suite à notre réunion de début de semaine, je vous écris afin de faire le point sur l'avancement de mes tâches dans le sprint actuel.

Tout d'abord, je tiens à vous informer que j'ai terminé le développement de l'interface web et que les premiers tests sont concluants. Cependant, je rencontre actuellement un blocage technique concernant la connexion avec la base de données SQL, malgré plusieurs vérifications dans les logs.

Par conséquent, seriez-vous disponible une dizaine de minutes cet après-midi afin que nous puissions regarder ce point ensemble ?

Je vous remercie par avance pour votre aide et je reste à votre entière disposition.

Bien cordialement,
Samuel Ramírez`,
    modelAnswerEs: `Buenos días Sr. Laurent,
Tras nuestra reunión de principio de semana, le escribo con el fin de hacer balance sobre el avance de mis tareas en el sprint actual.
En primer lugar, quiero informarle de que he terminado el desarrollo de la interfaz web y que las primeras pruebas son satisfactorias. Sin embargo, actualmente encuentro un bloqueo técnico respecto a la conexión con la base de datos SQL, a pesar de varias comprobaciones en los logs.
Por consiguiente, ¿estaría disponible unos diez minutos esta tarde para que podamos revisar este punto juntos?
Le agradezco de antemano su ayuda y quedo a su entera disposición.
Atentamente, Samuel Ramírez`,
    keyTakeawayEs:
      'Fíjate en la estructura perfecta: 1) Saludo, 2) Motivo ("afin de faire le point"), 3) Lo que YA has logrado ("Tout d\'abord, j\'ai terminé..."), 4) El problema ("Cependant, je rencontre..."), 5) La solución proactiva ("Par conséquent, seriez-vous disponible..."), 6) Cierre formal.',
  },
  {
    id: 'ws-2',
    type: 'E-mail Livraison & Tests',
    titleEs: 'Caso 2: Confirmar que has completado una entrega con pruebas de integración',
    scenarioPromptFr:
      "Vous envoyez un e-mail à la Product Owner (Mme Moreau) pour confirmer que la nouvelle fonctionnalité a été développée, que les tests automatisés et l'intégration continue ont été validés avec succès, et que la documentation est en pièce jointe.",
    scenarioPromptEs:
      'Envías un correo a la Product Owner (Mme Moreau) para confirmar que la nueva funcionalidad ha sido desarrollada, que los tests automatizados y la integración continua se han validado con éxito, y que adjuntas la documentación.',
    targetWordCount: 90,
    timeLimitMinutes: 10,
    requiredChecklist: [
      {
        labelEs: 'Saludo formal (Bonjour Madame...)',
        patterns: ['bonjour'],
      },
      {
        labelEs: 'Mención de entrega y pruebas (fonctionnalité / tests / validé)',
        patterns: ['fonctionnalité', 'tests', 'validé', 'intégration'],
      },
      {
        labelEs: 'Fórmula de archivo adjunto (Veuillez trouver ci-joint / en pièce jointe)',
        patterns: ['ci-joint', 'pièce jointe'],
      },
      {
        labelEs: 'Cierre formal (disposition / cordialement)',
        patterns: ['cordialement', 'disposition'],
      },
    ],
    quickInsertPhrases: [
      'Bonjour Madame Moreau,',
      'J’ai le plaisir de vous confirmer que le développement est terminé.',
      'De plus, l’ensemble des tests unitaires et d’intégration continue a été validé avec succès.',
      'Veuillez trouver ci-joint la documentation technique correspondante.',
      'N’hésitez pas à revenir vers moi si vous avez la moindre question.',
      'Bien cordialement, Samuel Ramírez',
    ],
    modelSubjectFr: 'Objet : Livraison de la nouvelle fonctionnalité et validation des tests CI',
    modelAnswerFr: `Bonjour Madame Moreau,

J'ai le plaisir de vous informer que le développement de la nouvelle fonctionnalité prévue pour ce sprint est désormais terminé.

Conformément à nos standards de qualité, j'ai exécuté l'ensemble des tests unitaires et vérifié la pipeline d'intégration continue : tous les tests ont été validés avec succès sans aucune régression.

Veuillez trouver ci-joint la documentation technique détaillant les modifications apportées. N'hésitez pas à revenir vers moi si vous souhaitez effectuer une démonstration.

Je reste à votre entière disposition.

Bien cordialement,
Samuel Ramírez`,
    modelAnswerEs: `Buenos días Sra. Moreau,
Tengo el placer de informarle de que el desarrollo de la nueva funcionalidad prevista para este sprint ya está terminado.
Conforme a nuestros estándares de calidad, he ejecutado todos los tests unitarios y verificado la pipeline de integración continua: todas las pruebas han sido validadas con éxito sin ninguna regresión.
Adjunto encontrará la documentación técnica detallando las modificaciones realizadas. No dude en contactarme si desea realizar una demostración.
Quedo a su entera disposición.
Un cordial saludo, Samuel Ramírez`,
    keyTakeawayEs:
      '"Veuillez trouver ci-joint..." (Adjunto encontrará...) y "N\'hésitez pas à revenir vers moi" (No dude en volver a contactarme) son las dos frases más utilizadas en las oficinas de Capgemini Francia.',
  },
  {
    id: 'ws-3',
    type: 'Essai Court : Projet Technique',
    titleEs: 'Caso 3 (Pregunta Abierta Escrita): Describe un proyecto técnico y cómo superaste una dificultad',
    scenarioPromptFr:
      "Question ouverte (100-130 mots) : Décrivez un projet informatique ou télématique que vous avez réalisé pendant vos études. Expliquez l'objectif du projet, les technologies utilisées et comment vous avez résolu une difficulté technique.",
    scenarioPromptEs:
      'Pregunta abierta (100-130 palabras): Describe un proyecto informático o telemático que hayas realizado durante tus estudios. Explica el objetivo, las tecnologías utilizadas y cómo resolviste una dificultad técnica.',
    targetWordCount: 110,
    timeLimitMinutes: 15,
    requiredChecklist: [
      {
        labelEs: 'Introducción del proyecto (projet de fin d’études / TFG / objectif)',
        patterns: ['projet', 'objectif', 'développe', 'conçu'],
      },
      {
        labelEs: 'Tecnologías mencionadas (Python / PyTorch / architecture client-serveur)',
        patterns: ['python', 'pytorch', 'client-serveur', 'java', 'sql'],
      },
      {
        labelEs: 'Explicación del reto y solución (difficulté / défi / résolu / afin de)',
        patterns: ['défi', 'difficulté', 'problème', 'résolu', 'afin de', 'optimisé'],
      },
      {
        labelEs: 'Conclusión de aprendizaje (appris / permis de)',
        patterns: ['appris', 'permis', 'compétences', 'conclusion'],
      },
    ],
    quickInsertPhrases: [
      'Dans le cadre de ma quatrième année d’Ingénierie Télématique à l’ETSE-UV,',
      'je réalise actuellement mon projet de fin d’études portant sur',
      'Pour cela, j’ai conçu une architecture client-serveur en utilisant Python et PyTorch.',
      'La principale difficulté technique a été de réduire le temps de latence',
      'Afin de résoudre ce problème, j’ai optimisé la communication et la fonction de récompense.',
      'En conclusion, ce projet m’a permis de renforcer ma capacité d’analyse.',
    ],
    modelAnswerFr: `Dans le cadre de ma quatrième année d'Ingénierie Télématique à l'Université de Valence (ETSE-UV), je développe actuellement mon projet de fin d'études portant sur l'atterrissage autonome d'un drone sous des conditions météorologiques défavorables.

Sur le plan technique, j'ai conçu une architecture client-serveur en Python : le simulateur Gymnasium agit comme client, tandis qu'un réseau de neurones profond (Deep Q-Network) codé avec PyTorch fonctionne comme serveur pour prendre les décisions en temps réel.

La principale difficulté a été de stabiliser l'apprentissage du modèle et de réduire la latence entre le client et le serveur. Afin de résoudre ce problème, j'ai optimisé l'échange de données et ajusté la fonction de récompense.

En somme, ce projet m'a permis d'unir la télématique et l'intelligence artificielle tout en développant ma rigueur technique.`,
    modelAnswerEs: `En el marco de mi cuarto año de Ingeniería Telemática en la Universitat de València (ETSE-UV), desarrollo actualmente mi TFG sobre el aterrizaje autónomo de un dron bajo condiciones meteorológicas adversas.
En el plano técnico, he diseñado una arquitectura cliente-servidor en Python: el simulador Gymnasium actúa como cliente, mientras que una red neuronal profunda (DQN) programada con PyTorch funciona como servidor para tomar decisiones en tiempo real.
La principal dificultad ha sido estabilizar el aprendizaje del modelo y reducir la latencia entre cliente y servidor. Con el fin de resolver este problema, optimicé el intercambio de datos y ajusté la función de recompensa.
En resumen, este proyecto me ha permitido unir la telemática y la IA desarrollando mi rigor técnico.`,
    keyTakeawayEs:
      'Si en la prueba escrita te sale "Cuenta un proyecto o reto", este texto de 4 párrafos sobre tu TFG te sirve palabra por palabra.',
  },
  {
    id: 'ws-4',
    type: 'Essai Court : Motivation Capgemini',
    titleEs: 'Caso 4 (Pregunta Abierta Escrita): ¿Por qué quieres hacer tus prácticas en Capgemini Valencia?',
    scenarioPromptFr:
      "Question ouverte (90-120 mots) : Pourquoi souhaitez-vous réaliser votre stage de fin d'études au sein de l'Agile Delivery Center de Capgemini à Valence, et quels sont vos principaux atouts pour réussir ?",
    scenarioPromptEs:
      'Pregunta abierta (90-120 palabras): ¿Por qué deseas realizar tus prácticas de fin de grado en el Agile Delivery Center de Capgemini en Valencia y cuáles son tus principales puntos fuertes para tener éxito?',
    targetWordCount: 100,
    timeLimitMinutes: 12,
    requiredChecklist: [
      {
        labelEs: 'Mención del certificado Capgemini 2025 o interés en el ADC',
        patterns: ['2025', 'testing', 'intégration continue', 'agile', 'valence'],
      },
      {
        labelEs: 'Conectores de orden (Tout d’abord / De plus / Enfin)',
        patterns: ["tout d'abord", 'de plus', 'en outre', 'enfin', 'par ailleurs'],
      },
      {
        labelEs: 'Puntos fuertes técnicos e idiomas (Python / Java / anglais bilingue)',
        patterns: ['python', 'java', 'anglais', 'bilingue', 'adaptation', 'équipe'],
      },
    ],
    quickInsertPhrases: [
      'Je souhaite intégrer l’Agile Delivery Center de Capgemini à Valence pour plusieurs raisons.',
      'Tout d’abord, en 2025, j’ai obtenu la certification « Testing et Intégration Continue » dispensée par Capgemini,',
      'De plus, ma formation en Ingénierie Télématique m’a apporté une base solide en Python, Java, SQL et réseaux.',
      'Par ailleurs, étant bilingue en anglais et espagnol, je m’adapte très rapidement aux environnements internationaux.',
      'Enfin, je suis motivé pour m’investir durablement au sein de vos équipes.',
    ],
    modelAnswerFr: `Je souhaite réaliser mon stage de fin d'études au sein de l'Agile Delivery Center de Capgemini à Valence pour trois raisons principales.

Tout d'abord, en 2025, j'ai eu l'occasion d'obtenir la certification « Testing et Intégration Continue » dispensée par Capgemini. Cette formation m'a fait découvrir votre exigence de qualité logicielle et votre culture du travail collaboratif.

De plus, mon cursus en Ingénierie Télématique à l'ETSE-UV ainsi que mes projets personnels m'ont permis d'acquérir une base solide en Python, Java, C++, SQL et JavaScript, que je complète actuellement avec React, Spring Boot et PyTorch.

Enfin, étant bilingue en anglais et espagnol, proactif et doté d'un fort esprit d'équipe, je suis prêt à m'investir pleinement dans vos projets internationaux.`,
    modelAnswerEs: `Deseo realizar mis prácticas de fin de grado en el Agile Delivery Center de Capgemini en Valencia por tres razones principales.
En primer lugar, en 2025 tuve la oportunidad de obtener la certificación «Testing e Integración Continua» impartida por Capgemini. Esta formación me hizo descubrir vuestra exigencia de calidad de software y vuestra cultura de trabajo colaborativo.
Además, mi carrera en Ingeniería Telemática en la ETSE-UV y mis proyectos personales me han permitido adquirir una base sólida en Python, Java, C++, SQL y JS, que completo actualmente con React, Spring Boot y PyTorch.
Por último, siendo bilingüe en inglés y español, proactivo y con un fuerte espíritu de equipo, estoy listo para implicarme al máximo en vuestros proyectos internacionales.`,
    keyTakeawayEs:
      'Estructura clásica francesa en 3 argumentos ("Tout d\'abord... De plus... Enfin...") que garantiza puntuación B2 alta en coherencia y cohesión escrita.',
  },
];

export const WRITTEN_QCM_QUESTIONS: WrittenQcmQuestion[] = [
  {
    id: 'wq-1',
    topic: 'Formule d’e-mail professionnel',
    sentenceFr: '______ notre réunion de ce matin, je vous envoie le compte-rendu d’avancement.',
    translationEs: 'En relación con / Tras nuestra reunión de esta mañana, le envío el informe de avance.',
    options: ['Suite à', 'Grâce de', 'Depuis que', 'En suivant'],
    correctAnswer: 'Suite à',
    explanationEs: '"Suite à + sustantivo" es la fórmula estándar de inicio de correo profesional en Francia ("Tras / En respuesta a...").',
  },
  {
    id: 'wq-2',
    topic: 'Pièce jointe (Archivos adjuntos)',
    sentenceFr: 'Veuillez trouver ______ la documentation technique du projet.',
    translationEs: 'Adjunto encontrará la documentación técnica del proyecto.',
    options: ['ci-joint', 'ici-attaché', 'avec ce mail', 'en ajoutant'],
    correctAnswer: 'ci-joint',
    explanationEs: '"Veuillez trouver ci-joint..." es la expresión fija imprescindible en cualquier prueba escrita de negocios/IT.',
  },
  {
    id: 'wq-3',
    topic: 'Pronom Relatif B2 (DONT vs QUE)',
    sentenceFr: 'C’est un projet universitaire ______ je suis particulièrement fier.',
    translationEs: 'Es un proyecto universitario del cual estoy especialmente orgulloso.',
    options: ['dont', 'que', 'où', 'lequel'],
    correctAnswer: 'dont',
    explanationEs: 'Como en francés se dice "être fier DE quelque chose" (con la preposición DE), el pronombre relativo obligatorio es "DONT" (del cual). ¡Pregunta fija en tests B2!',
  },
  {
    id: 'wq-4',
    topic: 'Subjonctif après "Pour que / Afin que"',
    sentenceFr: 'J’ai documenté le code afin que toute l’équipe ______ le comprendre facilement.',
    translationEs: 'He documentado el código para que todo el equipo pueda comprenderlo fácilmente.',
    options: ['puisse', 'peut', 'pourra', 'pourrait'],
    correctAnswer: 'puisse',
    explanationEs: '"Afin que / Pour que" (cuando cambia el sujeto) exige Subjonctif. El subjuntivo de pouvoir es "puisse".',
  },
  {
    id: 'wq-5',
    topic: 'Accord du Participe Passé (Test écrit classique)',
    sentenceFr: 'Voici les fonctionnalités que j’ai ______ pendant ce sprint.',
    translationEs: 'Aquí están las funcionalidades que he desarrollado durante este sprint.',
    options: ['développées', 'développé', 'développés', 'développer'],
    correctAnswer: 'développées',
    explanationEs: '¡Trampa clásica de examen escrito! Aunque el auxiliar sea "avoir", cuando el objeto directo ("les fonctionnalités", femenino plural) va ANTES del verbo con "que", el participio concuerda en femenino plural: "développées".',
  },
  {
    id: 'wq-6',
    topic: 'Formule de politesse finale',
    sentenceFr: 'Je reste à votre entière ______ pour tout complément d’information.',
    translationEs: 'Quedo a su entera disposición para cualquier información adicional.',
    options: ['disposition', 'disponibilité', 'service', 'attention'],
    correctAnswer: 'disposition',
    explanationEs: 'La expresión fija es "Je reste à votre entière disposition".',
  },
  {
    id: 'wq-7',
    topic: 'Conditionnel de politesse à l’écrit',
    sentenceFr: '______-vous m’indiquer si l’environnement de test est disponible ?',
    translationEs: '¿Podría indicarme si el entorno de pruebas está disponible?',
    options: ['Pourriez', 'Pouvez', 'Puissiez', 'Pourrez'],
    correctAnswer: 'Pourriez',
    explanationEs: '"Pourriez-vous + infinitivo" (condicional) es la forma educada estándar para pedir algo por correo.',
  },
  {
    id: 'wq-8',
    topic: 'Connecteur de concession B2 ("Malgré")',
    sentenceFr: 'Le drone atterrit avec précision ______ des conditions météorologiques difficiles.',
    translationEs: 'El dron aterriza con precisión a pesar de condiciones meteorológicas difíciles.',
    options: ['malgré', 'bien que', 'cependant', 'même que'],
    correctAnswer: 'malgré',
    explanationEs: '"Malgré" (a pesar de) va seguido directamente de un sustantivo ("malgré des conditions..."), nunca de "de" ("malgré de" es incorrecto).',
  },
];

