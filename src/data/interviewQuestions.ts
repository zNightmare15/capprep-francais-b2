export interface InterviewQuestionItem {
  id: string;
  category:
    | '1. Présentation & Motivation Capgemini Valence'
    | '2. Ton TFG (PyTorch/DRL) & Projets du CV'
    | '3. Compétences, Langues & Apprentissage'
    | '4. Travail en Équipe, Agile & Comportement (STAR)';
  questionFr: string;
  questionEs: string;
  recruiterIntentEs: string;
  modelAnswerFr: string;
  modelAnswerEs: string;
  keyWordsFr: string[];
  b2ConnectorsUsed: string[];
  trapToAvoidEs: string;
}

export const INTERVIEW_QUESTIONS: InterviewQuestionItem[] = [
  {
    id: 'q-1',
    category: '1. Présentation & Motivation Capgemini Valence',
    questionFr: 'Bonjour Samuel. Pour commencer, pourriez-vous vous présenter en quelques minutes ?',
    questionEs: 'Buenos días Samuel. Para empezar, ¿podrías presentarte en unos minutos?',
    recruiterIntentEs: 'Romper el hielo, comprobar que tienes un discurso fluido B2 y ver cómo resumes tus estudios en la ETSE-UV, tu stack, tu TFG y tu motivación por Capgemini.',
    modelAnswerFr:
      "Bonjour ! Je m'appelle Samuel Eduardo Ramírez et je suis actuellement en quatrième et dernière année d'Ingénierie Télématique à l'Université de Valence (ETSE-UV). Je suis passionné par la programmation et l'intelligence artificielle : je maîtrise Python, Java, C++, SQL et JavaScript, et j'apprends en ce moment React, Node.js et Spring Boot. Par ailleurs, je réalise mon projet de fin d'études sur l'apprentissage par renforcement profond avec PyTorch pour le contrôle autonome d'un drone. En 2025, j'ai obtenu la certification « Testing et Intégration Continue » de Capgemini, ce qui m'a donné très envie d'effectuer mon stage de fin d'études au sein de votre Agile Delivery Center à Valence.",
    modelAnswerEs:
      '¡Buenos días! Me llamo Samuel Eduardo Ramírez y actualmente estoy en cuarto y último año de Ingeniería Telemática en la Universitat de València (ETSE-UV). Me apasiona la programación y la IA: domino Python, Java, C++, SQL y JS, y estoy aprendiendo React, Node.js y Spring Boot. Además, realizo mi TFG sobre aprendizaje por refuerzo profundo con PyTorch para el control autónomo de un dron. En 2025 obtuve la certificación «Testing e Integración Continua» de Capgemini, lo que me dio muchas ganas de realizar mis prácticas de fin de grado en vuestro Agile Delivery Center en Valencia.',
    keyWordsFr: ['quatrième année', 'Ingénierie Télématique', 'Python', 'Java', 'PyTorch', 'Testing et Intégration Continue', 'stage', 'Valence'],
    b2ConnectorsUsed: ['Actuellement', 'Par ailleurs', 'ce qui m’a donné envie de', 'au sein de'],
    trapToAvoidEs: 'No digas "quatrième année de ma carrière" (di "de mes études") ni "pratiques" (di "stage de fin d\'études").',
  },
  {
    id: 'q-2',
    category: '1. Présentation & Motivation Capgemini Valence',
    questionFr: "Pourquoi souhaitez-vous réaliser votre stage de fin d'études chez Capgemini, et plus particulièrement à l'Agile Delivery Center de Valence ?",
    questionEs: '¿Por qué deseas realizar tus prácticas de fin de grado en Capgemini, y más concretamente en el Agile Delivery Center de Valencia?',
    recruiterIntentEs: 'Saber si conoces qué es el ADC de Valencia (proyectos tecnológicos internacionales trabajando en metodologías Agile para clientes globales, muchos de ellos francófonos) y ver tu vínculo real con la empresa.',
    modelAnswerFr:
      "Il y a trois raisons principales. Tout d'abord, en 2025, j'ai suivi la formation « Testing et Intégration Continue » dispensée par Capgemini, et j'ai beaucoup apprécié votre approche de la qualité logicielle et du travail collaboratif. Ensuite, l'Agile Delivery Center de Valence offre un environnement international exceptionnel où je pourrai appliquer mes compétences techniques tout en pratiquant le français et l'anglais au quotidien. Enfin, mon objectif n'est pas seulement de faire un stage, mais de m'investir durablement et de grandir professionnellement au sein de Capgemini.",
    modelAnswerEs:
      'Hay tres razones principales. En primer lugar, en 2025 cursé la formación «Testing e Integración Continua» impartida por Capgemini, y me gustó mucho vuestro enfoque de la calidad del software y el trabajo colaborativo. En segundo lugar, el ADC de Valencia ofrece un entorno internacional excepcional donde podré aplicar mis competencias técnicas practicando el francés y el inglés a diario. Por último, mi objetivo no es solo hacer unas prácticas, sino implicarme de forma duradera y crecer profesionalmente dentro de Capgemini.',
    keyWordsFr: ['trois raisons', 'Testing et Intégration Continue', 'qualité logicielle', 'international', 'stage', 'investir'],
    b2ConnectorsUsed: ["Tout d'abord", 'Ensuite', 'tout en pratiquant', 'Enfin'],
    trapToAvoidEs: 'No des una respuesta genérica tipo "porque es una empresa grande". Mencionar tu certificado Capgemini 2025 te diferencia del 99% de candidatos.',
  },
  {
    id: 'q-3',
    category: '1. Présentation & Motivation Capgemini Valence',
    questionFr: "Qu'est-ce que l'Ingénierie Télématique exactement, et comment cette formation vous prépare-t-elle à travailler chez Capgemini ?",
    questionEs: '¿Qué es exactamente la Ingeniería Telemática y cómo te prepara esta carrera para trabajar en Capgemini?',
    recruiterIntentEs: 'Muchos entrevistadores de RRHH o managers franceses conocen "Informatique" o "Télécommunications", pero quieren oír cómo explicas "Télématique" con claridad.',
    modelAnswerFr:
      "L'Ingénierie Télématique est une formation très complète qui unit le développement logiciel et l'architecture des réseaux et des télécommunications. Grâce à ce cursus à l'ETSE-UV, je ne me limite pas seulement à écrire du code : je comprends aussi comment fonctionnent les serveurs, les protocoles réseau, la sécurité, les bases de données et le Cloud. C'est un grand atout chez Capgemini, car cela me permet d'avoir une vision globale des systèmes d'information.",
    modelAnswerEs:
      'La Ingeniería Telemática es una formación muy completa que une el desarrollo de software y la arquitectura de redes y telecomunicaciones. Gracias a esta carrera en la ETSE-UV, no me limito solo a escribir código: también comprendo cómo funcionan los servidores, los protocolos de red, la seguridad, las bases de datos y el Cloud. Es una gran ventaja en Capgemini, porque me permite tener una visión global de los sistemas de información.',
    keyWordsFr: ['développement logiciel', 'réseaux', 'serveurs', 'sécurité', 'vision globale', 'atout'],
    b2ConnectorsUsed: ['Grâce à', 'non seulement ... mais aussi', 'car cela me permet de'],
    trapToAvoidEs: 'Recuerda usar la palabra "un atout" [un a-tu] = una baza / un punto fuerte / una ventaja competitiva.',
  },
  {
    id: 'q-4',
    category: '2. Ton TFG (PyTorch/DRL) & Projets du CV',
    questionFr: "Parlez-moi de votre projet de fin d'études (TFG). En quoi consiste-t-il ?",
    questionEs: 'Háblame de tu Trabajo de Fin de Grado (TFG). ¿En qué consiste?',
    recruiterIntentEs: 'Evaluar tu capacidad de explicar un tema complejo en francés de manera clara, estructurada y entusiasta (sin perderte en tecnicismos incomprensibles).',
    modelAnswerFr:
      "Mon projet de fin d'études porte sur l'intelligence artificielle appliquée aux drones. Plus précisément, je développe un système de contrôle basé sur l'apprentissage par renforcement profond (Deep Q-Network) avec PyTorch. L'objectif est qu'un drone puisse atterrir de manière totalement autonome sur une plateforme mobile, même sous des conditions climatiques difficiles comme le vent. Pour la partie télématique, j'ai conçu une architecture client-serveur où le simulateur Gymnasium agit comme client et le réseau de neurones en PyTorch fonctionne comme serveur.",
    modelAnswerEs:
      'Mi TFG trata sobre la inteligencia artificial aplicada a los drones. Más concretamente, desarrollo un sistema de control basado en aprendizaje por refuerzo profundo (DQN) con PyTorch. El objetivo es que un dron pueda aterrizar de forma totalmente autónoma sobre una plataforma móvil, incluso bajo condiciones climáticas difíciles como el viento. Para la parte telemática, he diseñado una arquitectura cliente-servidor donde el simulador Gymnasium actúa como cliente y la red neuronal en PyTorch funciona como servidor.',
    keyWordsFr: ['intelligence artificielle', 'apprentissage par renforcement', 'PyTorch', 'drone', 'autonome', 'architecture client-serveur'],
    b2ConnectorsUsed: ['porte sur', 'Plus précisément', 'même sous', 'où'],
    trapToAvoidEs: 'Usa la expresión "Mon projet porte sur..." (Mi proyecto trata sobre...). Es 100% francés nativo B2.',
  },
  {
    id: 'q-5',
    category: '2. Ton TFG (PyTorch/DRL) & Projets du CV',
    questionFr: 'Je vois sur votre CV que vous avez créé une pipeline pour automatiser des vidéos avec Ollama et TTS. Pouvez-vous m’expliquer ce projet ?',
    questionEs: 'Veo en tu CV que creaste una pipeline para automatizar vídeos con Ollama y TTS. ¿Puedes explicarme este proyecto?',
    recruiterIntentEs: 'Les llamará muchísimo la atención porque demuestra iniciativa real con IA generativa (algo en lo que Capgemini invierte miles de millones hoy en día).',
    modelAnswerFr:
      "Avec plaisir ! J'ai développé en Python une pipeline entièrement automatisée qui transforme des histoires de Reddit en vidéos courtes pour TikTok et Reels. Pour cela, j'ai utilisé Ollama afin d'exécuter un modèle de langage en local, qui nettoie et adapte le texte, puis un système de synthèse vocale (TTS) qui génère la voix automatiquement. Ce projet m'a permis de combiner l'automatisation en Python et l'intégration concrète de l'intelligence artificielle.",
    modelAnswerEs:
      '¡Con mucho gusto! Desarrollé en Python una pipeline totalmente automatizada que transforma historias de Reddit en vídeos cortos para TikTok y Reels. Para ello, utilicé Ollama con el fin de ejecutar un modelo de lenguaje en local, que limpia y adapta el texto, y luego un sistema TTS que genera la voz automáticamente. Este proyecto me permitió combinar la automatización en Python y la intégración concreta de la IA.',
    keyWordsFr: ['pipeline', 'automatisée', 'Python', 'Ollama', 'modèle de langage', 'synthèse vocale'],
    b2ConnectorsUsed: ['Avec plaisir', 'Pour cela', 'afin de', 'puis', "m'a permis de"],
    trapToAvoidEs: 'Pronuncia "Python" a la francesa [pi-ton] o inglesa, ambas se entienden, pero "une pipeline automatisée" suena impecable.',
  },
  {
    id: 'q-6',
    category: '2. Ton TFG (PyTorch/DRL) & Projets du CV',
    questionFr: 'Vous mentionnez aussi un serveur Minecraft en Java (« DuoLegends ») qui a généré plus de 400 euros. Qu’avez-vous appris de cette expérience ?',
    questionEs: 'También mencionas un servidor de Minecraft en Java («DuoLegends») que generó más de 400 euros. ¿Qué aprendiste de esa experiencia?',
    recruiterIntentEs: 'Ver tu lado emprendedor, tu pasión temprana por programar en Java y cómo gestionaste usuarios reales.',
    modelAnswerFr:
      "C'est un projet que j'ai lancé en Java quand j'étais plus jeune, et qui a très bien fonctionné. Au-delà des 400 euros générés, cette expérience m'a surtout appris à gérer un vrai système en production avec des joueurs connectés simultanément. J'ai dû optimiser les performances en Java, configurer des plugins, résoudre des bugs rapidement et écouter les retours de la communauté. C'était ma première vraie expérience de responsabilité technique.",
    modelAnswerEs:
      'Es un proyecto que lancé en Java cuando era más joven y que funcionó muy bien. Más allá de los 400 euros generados, esta experiencia me enseñó sobre todo a gestionar un sistema real en producción con jugadores conectados simultáneamente. Tuve que optimizar el rendimiento en Java, configurar plugins, resolver bugs rápidamente y escuchar el feedback de la comunidad. Fue mi primera experiencia real de responsabilidad técnica.',
    keyWordsFr: ['Java', 'en production', 'optimiser', 'performances', 'résoudre', 'responsabilité'],
    b2ConnectorsUsed: ['Au-delà de', 'surtout', "J'ai dû", "C'était"],
    trapToAvoidEs: '"J\'ai dû" [zhe dü] = "Tuve que...". Es una estructura corta y potentísima para contar retos del pasado.',
  },
  {
    id: 'q-7',
    category: '3. Compétences, Langues & Apprentissage',
    questionFr: "Comment évaluez-vous votre niveau actuel de français, et comment comptez-vous vous adapter si vous travaillez avec une équipe francophone ?",
    questionEs: '¿Cómo evalúas tu nivel actual de francés y cómo piensas adaptarte si trabajas con un equipo francófono?',
    recruiterIntentEs: 'PREGUNTA CLAVE: En tu CV pone "Francés: Básico / En proceso", pero en la entrevista vas a demostrar un nivel conversacional cercano al B2. Debes explicar que has estado estudiando intensivamente.',
    modelAnswerFr:
      "Sur mon CV, j'avais indiqué un niveau de base par modestie, mais ces derniers mois j'ai travaillé très intensément mon français technique et professionnel pour atteindre un niveau B2 opérationnel. Aujourd'hui, je comprends très bien mes interlocuteurs et je suis capable d'expliquer mes projets et de participer aux réunions. De plus, étant bilingue en anglais et espagnol, j'ai une grande facilité pour les langues et je suis certain qu'en pratiquant tous les jours chez Capgemini, ma progression sera extrêmement rapide.",
    modelAnswerEs:
      'En mi CV había indicado un nivel básico por modestia, pero estos últimos meses he trabajado muy intensamente mi francés técnico y profesional para alcanzar un nivel B2 operativo. Hoy en día comprendo muy bien a mis interlocutores y soy capaz de explicar mis proyectos y participar en las reuniones. Además, siendo bilingüe en inglés y español, tengo gran facilidad para los idiomas y estoy seguro de que practicando todos los días en Capgemini mi progresión será extremadamente rápida.',
    keyWordsFr: ['modestie', 'intensément', 'opérationnel', 'comprends', 'réunions', 'bilingue', 'progression'],
    b2ConnectorsUsed: ['par modestie', "Aujourd'hui", 'De plus', 'étant bilingue'],
    trapToAvoidEs: '¡Mencionar la palabra "modestie" es un guiño brutal porque "La Modestie" es uno de los 7 valores oficiales de Capgemini!',
  },
  {
    id: 'q-8',
    category: '3. Compétences, Langues & Apprentissage',
    questionFr: "Vous apprenez actuellement React, Node.js et Spring Boot. Pourquoi avez-vous choisi ces technologies ?",
    questionEs: 'Actualmente estás aprendiendo React, Node.js y Spring Boot. ¿Por qué has elegido estas tecnologías?',
    recruiterIntentEs: 'En el ADC de Capgemini Valencia, el 80% de los proyectos enterprise usan Java + Spring Boot en el Back-End y React/Angular o Node en el Front-End.',
    modelAnswerFr:
      "Comme j'avais déjà une bonne base en Java, en JavaScript et en SQL grâce à mes études et à mon projet d'application web sécurisée, j'ai voulu passer à l'étape suivante en apprenant les frameworks les plus utilisés en entreprise. Spring Boot pour l'écosystème Java et React avec Node.js pour le développement web moderne sont des standards du marché, notamment chez Capgemini. Cela me permettra d'être utile et productif beaucoup plus rapidement pendant mon stage.",
    modelAnswerEs:
      'Como ya tenía una buena base en Java, JavaScript y SQL gracias a mis estudios y a mi proyecto de aplicación web segura, quise pasar al siguiente nivel aprendiendo los frameworks más utilizados en la empresa. Spring Boot para el ecosistema Java y React con Node.js para el desarrollo web moderno son estándares del mercado, especialmente en Capgemini. Esto me permitirá ser útil y productivo mucho más rápido durante mis prácticas.',
    keyWordsFr: ['Java', 'Spring Boot', 'React', 'Node.js', 'frameworks', 'entreprise', 'productif'],
    b2ConnectorsUsed: ['Comme', 'grâce à', 'passer à l’étape suivante', 'notamment'],
    trapToAvoidEs: 'Pronuncia "Spring Boot" y "React" con naturalidad (tu inglés nativo jugará muy a tu favor aquí).',
  },
  {
    id: 'q-9',
    category: '4. Travail en Équipe, Agile & Comportement (STAR)',
    questionFr: "Que savez-vous de la méthode Agile / Scrum, et comment aimez-vous travailler en équipe ?",
    questionEs: '¿Qué sabes de la metodología Agile / Scrum y cómo te gusta trabajar en equipo?',
    recruiterIntentEs: 'Te entrevistas para el AGILE Delivery Center. Quieren escuchar que conoces qué es un Sprint, una Daily, la comunicación transparente y la entrega continua.',
    modelAnswerFr:
      "Pour moi, la méthode Agile repose sur l'adaptabilité, la transparence et la livraison continue de valeur. J'apprécie particulièrement le travail organisé en sprints courts, avec des mêlées quotidiennes (daily meetings) pour faire le point sur l'avancement et identifier rapidement d'éventuels blocages. En équipe, je suis quelqu'un de communicatif, organisé et toujours prêt à aider mes collègues ou à demander conseil pour faire avancer le projet.",
    modelAnswerEs:
      'Para mí, la metodología Agile se basa en la adaptabilidad, la transparencia y la entrega continua de valor. Valoro especialmente el trabajo organizado en sprints cortos, con reuniones diarias (daily meetings) para revisar el avance e identificar rápidamente posibles bloqueos. En equipo, soy alguien comunicativo, organizado y siempre dispuesto a ayudar a mis compañeros o a pedir consejo para hacer avanzar el proyecto.',
    keyWordsFr: ['adaptabilité', 'transparence', 'sprints', 'mêlées quotidiennes', 'blocages', 'communicatif'],
    b2ConnectorsUsed: ['repose sur', 'particulièrement', 'faire le point sur', 'toujours prêt à'],
    trapToAvoidEs: 'La expresión "faire le point sur..." (hacer balance / revisar el estado de...) suena 100% consultor de Capgemini en Francia.',
  },
  {
    id: 'q-10',
    category: '4. Travail en Équipe, Agile & Comportement (STAR)',
    questionFr: "Que faites-vous si vous êtes bloqué sur une tâche technique pendant votre stage et que vous n'arrivez pas à avancer ?",
    questionEs: '¿Qué haces si te quedas bloqueado en una tarea técnica durante tus prácticas y no consigues avanzar?',
    recruiterIntentEs: 'Pregunta clásica para becarios/juniors: quieren ver que ni te quedas callado 3 días perdiendo el tiempo, ni preguntas cada 2 minutos sin haber buscado antes.',
    modelAnswerFr:
      "Tout d'abord, je cherche par moi-même pendant un temps raisonnable : j'analyse les logs, je lis la documentation officielle et je vérifie mes hypothèses. Cependant, si le blocage persiste, je ne reste pas isolé : je prépare une explication claire du problème et des pistes que j'ai déjà testées, puis j'en parle à mon tuteur ou à l'équipe lors du daily meeting. L'objectif est de ne pas retarder le sprint tout en apprenant de la solution.",
    modelAnswerEs:
      'En primer lugar, busco por mí mismo durante un tiempo razonable: analizo los logs, leo la documentación oficial y verifico mis hipótesis. Sin embargo, si el bloqueo persiste, no me quedo aislado: preparo una explicación clara del problema y de las vías que ya he probado, y luego lo comento con mi tutor o con el equipo en la daily. El objetivo es no retrasar el sprint a la vez que aprendo de la solución.',
    keyWordsFr: ['documentation', 'hypothèses', 'blocage', 'tuteur', 'daily meeting', 'sprint'],
    b2ConnectorsUsed: ["Tout d'abord", 'Cependant', 'puis', 'tout en apprenant'],
    trapToAvoidEs: 'Esta respuesta muestra madurez profesional inmediata (autonomía + comunicación proactiva).',
  },
  {
    id: 'q-11',
    category: '4. Travail en Équipe, Agile & Comportement (STAR)',
    questionFr: "Quelles sont vos trois principales qualités (forces) et quel est votre principal axe d'amélioration (faiblesse) ?",
    questionEs: '¿Cuáles son tus tres principales cualidades (puntos fuertes) y cuál es tu principal área de mejora (debilidad)?',
    recruiterIntentEs: 'Alinear tus cualidades con lo que pusiste en tu CV (responsable, organizado, aprendizaje continuo, adaptación, trabajo en equipo) y responder con inteligencia sobre tu punto de mejora.',
    modelAnswerFr:
      "Mes trois principales forces sont ma capacité d'adaptation, mon engagement dans l'apprentissage continu — comme le montrent mes récentes certifications chez Capgemini, Anthropic et IBM — et mon esprit d'équipe orienté vers les résultats. Concernant mon axe d'amélioration, comme il s'agit de mon premier stage en entreprise, il me manque encore l'expérience des grands projets industriels, et je continue de perfectionner mon français oral. C'est justement pour cela que je suis ultra motivé pour apprendre à vos côtés.",
    modelAnswerEs:
      'Mis tres principales fortalezas son mi capacidad de adaptación, mi compromiso con el aprendizaje continuo —como demuestran mis recientes certificaciones en Capgemini, Anthropic e IBM— y mi espíritu de equipo orientado a resultados. Respecto a mi área de mejora, al tratarse de mis primeras prácticas en empresa, aún me falta la experiencia en grandes proyectos industriales y sigo perfeccionando mi francés oral. Precisamente por eso estoy ultra motivado para aprender a vuestro lado.',
    keyWordsFr: ["capacité d'adaptation", 'apprentissage continu', 'certifications', "esprit d'équipe", 'premier stage', 'perfectionner'],
    b2ConnectorsUsed: ['comme le montrent', 'Concernant', "comme il s'agit de", "C'est justement pour cela que"],
    trapToAvoidEs: 'En francés moderno de RRHH no se dice "mon défaut" (mi defecto), queda mucho más elegante decir "mon axe d\'amélioration" (mi área de mejora).',
  },
  {
    id: 'q-12',
    category: '4. Travail en Équipe, Agile & Comportement (STAR)',
    questionFr: "Où vous voyez-vous après ce stage de fin d'études ? Avez-vous des questions pour nous ?",
    questionEs: '¿Dónde te ves después de estas prácticas de fin de grado? ¿Tienes alguna pregunta para nosotros?',
    recruiterIntentEs: 'Capgemini usa las prácticas curriculares en Valencia como cantera principal de contratación indefinida. Quieren saber si te gustaría quedarte en la empresa al graduarte.',
    modelAnswerFr:
      "Mon objectif principal est de réussir pleinement ce stage, de valider mon diplôme d'Ingénierie Télématique et, si tout se passe bien des deux côtés, de poursuivre ma carrière chez Capgemini à Valence en tant qu'ingénieur junior. Et oui, j'aurais une question pour vous : à quoi ressemble une journée type pour un stagiaire au sein de votre équipe à l'Agile Delivery Center, et quelles sont les technologies les plus utilisées sur vos projets actuels ?",
    modelAnswerEs:
      'Mi objetivo principal es superar con éxito estas prácticas, validar mi título de Ingeniería Telemática y, si todo va bien por ambas partes, continuar mi carrera en Capgemini Valencia como ingeniero junior. Y sí, tendría una pregunta para ustedes: ¿cómo es un día típico para un estudiante en prácticas dentro de vuestro equipo en el ADC y cuáles son las tecnologías más utilizadas en vuestros proyectos actuales?',
    keyWordsFr: ['réussir', 'diplôme', 'poursuivre ma carrière', 'ingénieur junior', 'journée type', 'technologies'],
    b2ConnectorsUsed: ['si tout se passe bien', 'en tant que', "j'aurais une question"],
    trapToAvoidEs: 'Hacer una pregunta al final usando "J\'aurais une question..." (condicional de cortesía) deja un recuerdo sobresaliente al terminar la entrevista.',
  },
];

export const SURVIVAL_PHRASES = [
  {
    situationEs: 'Si el entrevistador habla muy rápido o no has entendido una palabra clave',
    phraseFr: "Excusez-moi, pourriez-vous répéter ou reformuler la question un peu plus lentement, s'il vous plaît ?",
    phraseEs: 'Disculpe, ¿podría repetir o reformular la pregunta un poco más despacio, por favor?',
    phonetic: '[eks-kü-ze mwa, pu-rye vu re-pe-te u re-for-mü-le la kes-tyon un pö plü lan-te-man sil vu ple]',
  },
  {
    situationEs: 'Para confirmar que has entendido bien antes de lanzarte a responder',
    phraseFr: 'Si je comprends bien votre question, vous souhaitez savoir comment je...',
    phraseEs: 'Si entiendo bien su pregunta, usted desea saber cómo yo...',
    phonetic: '[si zhe kon-pran byan votr kes-tyon, vu su-e-te sa-vwar ko-man zhe...]',
  },
  {
    situationEs: 'Para ganar 4 segundos de oro mientras ordenas tus ideas en francés (sin quedarte en silencio)',
    phraseFr: "C'est une excellente question. Laissez-moi un instant pour structurer ma réponse...",
    phraseEs: 'Es una excelente pregunta. Permítame un instante para estructurar mi respuesta...',
    phonetic: '[se tün ek-se-lant kes-tyon. le-se mwa un nan-stan pur strük-tü-re ma re-pons]',
  },
  {
    situationEs: 'Si no te sale una palabra exacta en francés y quieres usar el término en inglés o explicarlo con naturalidad',
    phraseFr: "Comment dire... le terme exact m'échappe en français, en anglais on parle de « ... », c'est-à-dire...",
    phraseEs: 'Cómo decirlo... el término exacto se me escapa en francés, en inglés se habla de «...», es decir...',
    phonetic: '[ko-man dir... le term eg-zakt me-shap an fran-se, an an-gle on parl de..., se-ta-dir...]',
  },
  {
    situationEs: 'Para despedirte al final de la entrevista dejando una huella impecable',
    phraseFr: "Je vous remercie sincèrement pour votre temps et pour cet échange très agréable. Je reste à votre entière disposition.",
    phraseEs: 'Les agradezco sinceramente su tiempo y este intercambio tan agradable. Quedo a su entera disposición.',
    phonetic: '[zhe vu re-mer-si san-ser-man pur votr tan e pur se te-shanzh tre a-gre-abl]',
  },
];

export interface PhoneScreeningStep {
  stepNumber: number;
  timeWindow: string;
  stageTitleEs: string;
  callerPromptFr: string;
  callerPromptEs: string;
  targetSeconds: number;
  checklistEs: string[];
  samuelScriptFr: string;
  samuelScriptEs: string;
  emergencyLineFr: string;
  emergencyLineEs: string;
}

export const PHONE_SCREENING_STEPS: PhoneScreeningStep[] = [
  {
    stepNumber: 1,
    timeWindow: 'Minuto 0:00 – 1:00',
    stageTitleEs: '1. Descuelgue Telefónico & Rompehielos',
    callerPromptFr:
      "Bonjour Samuel ! C'est Camille de Capgemini à Valence. Vous m'entendez bien ? Comment allez-vous aujourd'hui ?",
    callerPromptEs:
      '¡Hola Samuel! Soy Camille de Capgemini Valencia. ¿Me escuchas bien? ¿Cómo estás hoy?',
    targetSeconds: 20,
    checklistEs: [
      'Confirmar audio con "Je vous entends parfaitement" (nunca "j’écoute bien").',
      'Responder con energía ("Je vais très bien, merci, et vous ?").',
      'Mostrar entusiasmo ("J’avais vraiment hâte d’échanger avec vous").',
    ],
    samuelScriptFr:
      "Bonjour Camille ! Oui, je vous entends parfaitement. Je vais très bien, merci beaucoup, et vous ? J'avais vraiment hâte d'échanger avec vous aujourd'hui.",
    samuelScriptEs:
      '¡Hola Camille! Sí, la escucho perfectamente. Estoy muy bien, muchas gracias, ¿y usted? Tenía muchas ganas de hablar con usted hoy.',
    emergencyLineFr:
      "Excusez-moi, la ligne coupe un tout petit peu, pourriez-vous répéter s'il vous plaît ?",
    emergencyLineEs:
      'Disculpe, la línea se corta un poquito, ¿podría repetir por favor?',
  },
  {
    stepNumber: 2,
    timeWindow: 'Minuto 1:00 – 3:30',
    stageTitleEs: '2. Pitch Express (60-90 seg) + Tu Certificado Capgemini 2025',
    callerPromptFr:
      "Parfait ! Comme cet appel dure environ cinq à dix minutes pour évaluer votre niveau de français, pourriez-vous vous présenter brièvement et me parler de votre parcours ?",
    callerPromptEs:
      '¡Perfecto! Como esta llamada dura entre 5 y 10 minutos para evaluar tu nivel de francés, ¿podrías presentarte brevemente y hablarme de tu trayectoria?',
    targetSeconds: 75,
    checklistEs: [
      '4º año de Ingeniería Telemática en la ETSE-UV.',
      'Tu stack: Python, Java, C++, SQL, JS + aprendiendo React, Node.js y Spring Boot.',
      'Mencionar el certificado «Testing et Intégration Continue» de Capgemini (2025).',
    ],
    samuelScriptFr:
      "Bien sûr ! Je m'appelle Samuel Ramírez et je suis actuellement en quatrième et dernière année d'Ingénierie Télématique à l'ETSE-UV, à Valence. Je programme principalement en Python, Java, C++, SQL et JavaScript, et je me forme en ce moment sur React, Node.js et Spring Boot. Par ailleurs, en 2025, j'ai suivi la certification « Testing et Intégration Continue » dispensée par Capgemini, ce qui m'a donné très envie de réaliser mon stage de fin d'études avec vous.",
    samuelScriptEs:
      '¡Por supuesto! Me llamo Samuel Ramírez y actualmente estoy en cuarto y último año de Ingeniería Telemática en la ETSE-UV, en Valencia. Programo principalmente en Python, Java, C++, SQL y JS, y me estoy formando en React, Node.js y Spring Boot. Además, en 2025 cursé la certificación «Testing e Integración Continua» de Capgemini, lo que me dio muchas ganas de hacer mis prácticas con ustedes.',
    emergencyLineFr:
      "Si je comprends bien, vous voulez que je me présente rapidement. Alors, tout d'abord...",
    emergencyLineEs:
      'Si entiendo bien, quiere que me presente rápidamente. Bueno, en primer lugar...',
  },
  {
    stepNumber: 3,
    timeWindow: 'Minuto 3:30 – 6:00',
    stageTitleEs: '3. Explicar tu TFG (PyTorch + Drones) por Teléfono (Sin Pantalla)',
    callerPromptFr:
      "Très bien ! Et parlez-moi un peu de votre projet de fin d'études ou d'un projet technique dont vous êtes fier.",
    callerPromptEs:
      '¡Muy bien! Y háblame un poco de tu Trabajo de Fin de Grado o de un proyecto técnico del que estés orgulloso.',
    targetSeconds: 60,
    checklistEs: [
      'Usar "Mon projet de fin d’études porte sur..." (trata sobre...).',
      'Explicar claro sin ver pantalla: agente DRL en PyTorch + dron autónomo.',
      'Mencionar arquitectura cliente-servidor (Gymnasium ↔ PyTorch) con "tandis que".',
    ],
    samuelScriptFr:
      "Avec plaisir ! Mon projet de fin d'études porte sur l'intelligence artificielle appliquée aux drones. Plus précisément, je développe avec PyTorch un agent d'apprentissage par renforcement profond pour faire atterrir un drone de manière autonome sur une plateforme mobile, même avec du vent. Sur le plan télématique, j'ai conçu une architecture client-serveur : le simulateur Gymnasium agit comme client, tandis que le réseau de neurones fonctionne comme serveur.",
    samuelScriptEs:
      '¡Con mucho gusto! Mi TFG trata sobre la IA aplicada a los drones. Más concretamente, desarrollo con PyTorch un agente de aprendizaje por refuerzo profundo para hacer aterrizar un dron de forma autónoma sobre una plataforma móvil, incluso con viento. En el plano telemático, diseñé una arquitectura cliente-servidor: el simulador Gymnasium actúa como cliente, mientras que la red neuronal funciona como servidor.',
    emergencyLineFr:
      "Pour expliquer simplement sans schéma : d'un côté j'ai le simulateur, et de l'autre côté j'ai mon serveur en PyTorch.",
    emergencyLineEs:
      'Para explicarlo sencillo sin diagrama: por un lado tengo el simulador, y por otro tengo mi servidor en PyTorch.',
  },
  {
    stepNumber: 4,
    timeWindow: 'Minuto 6:00 – 8:30',
    stageTitleEs: '4. Motivación Capgemini Valencia, Idiomas & Disponibilidad',
    callerPromptFr:
      "C'est très clair. Pourquoi l'Agile Delivery Center de Valence, comment évaluez-vous votre français au quotidien, et quelles sont vos disponibilités pour commencer le stage ?",
    callerPromptEs:
      'Está muy claro. ¿Por qué el Agile Delivery Center de Valencia, cómo evalúas tu francés en el día a día, y cuál es tu disponibilidad para empezar las prácticas?',
    targetSeconds: 50,
    checklistEs: [
      'Usar el marcador B2: "Bien que mon français soit encore en perfectionnement...".',
      'Destacar inglés bilingue + aprendizaje rápido diario.',
      'Dejar clara tu disponibilidad para prácticas curriculares ("stage conventionné").',
    ],
    samuelScriptFr:
      "Je veux rejoindre l'ADC de Valence pour son environnement international et sa culture Agile. Bien que mon français soit encore en perfectionnement, je m'entraîne tous les jours à l'oral et, étant bilingue en anglais et espagnol, je communique très facilement en équipe. Concernant mes disponibilités, je suis prêt à commencer mon stage conventionné dès que possible selon le calendrier de mon université.",
    samuelScriptEs:
      'Quiero unirme al ADC de Valencia por su entorno internacional y su cultura Agile. Aunque mi francés sigue en perfeccionamiento, practico cada día a nivel oral y, siendo bilingüe en inglés y español, me comunico muy fácilmente en equipo. En cuanto a mi disponibilidad, estoy listo para empezar mis prácticas curriculares lo antes posible según el calendario de mi universidad.',
    emergencyLineFr:
      "Excusez-moi, pourriez-vous répéter la dernière partie sur les dates, s'il vous plaît ?",
    emergencyLineEs:
      'Disculpe, ¿podría repetir la última parte sobre las fechas, por favor?',
  },
  {
    stepNumber: 5,
    timeWindow: 'Minuto 8:30 – 10:00',
    stageTitleEs: '5. Cierre Brillante + Tu Pregunta Final al Reclutador',
    callerPromptFr:
      "Très bien Samuel, votre niveau de français est très compréhensible ! Avez-vous une question rapide avant que nous terminions cet appel ?",
    callerPromptEs:
      '¡Muy bien Samuel, tu nivel de francés es muy comprensible! ¿Tienes alguna pregunta rápida antes de terminar esta llamada?',
    targetSeconds: 30,
    checklistEs: [
      'NUNCA digas "Non, rien" -> haz siempre 1 pregunta corta usando "J’aurais une petite question".',
      'Preguntar por los próximos pasos o por las tecnologías del equipo en Valencia.',
      'Despedirte con "Merci beaucoup pour votre temps, excellente journée !".',
    ],
    samuelScriptFr:
      "Oui, j'aurais une petite question : quelles sont les prochaines étapes du processus et quelles technologies utilisez-vous le plus sur vos projets francophones à Valence ? ... Merci beaucoup pour votre temps Camille, je vous souhaite une excellente journée !",
    samuelScriptEs:
      'Sí, tendría una pequeña pregunta: ¿cuáles son los próximos pasos del proceso y qué tecnologías utilizan más en vuestros proyectos francófonos en Valencia? ... ¡Muchas gracias por su tiempo Camille, le deseo un excelente día!',
    emergencyLineFr:
      "Je vous remercie sincèrement pour cet appel et je reste à votre entière disposition. Bonne journée !",
    emergencyLineEs:
      'Le agradezco sinceramente esta llamada y quedo a su entera disposición. ¡Buen día!',
  },
];

export interface CheckA2Block {
  id: string;
  badgeEs: string;
  questionFr: string;
  questionEs: string;
  answerFr: string;
  phoneticSpanish: string;
  answerEs: string;
  strategyTipEs: string;
}

export const MORNING_CHECK_A2_BLOCKS: CheckA2Block[] = [
  {
    id: 'a2-pitch',
    badgeEs: '1. Tu Pitch Corto de 45–60s (Con tus datos reales)',
    questionFr: 'Bonjour Samuel ! Pouvez-vous vous présenter brièvement ?',
    questionEs: '¡Hola Samuel! ¿Puedes presentarte brevemente?',
    answerFr:
      "Bonjour, merci beaucoup pour cette opportunité. Je m'appelle Samuel Ramírez, j'habite à Valence et je suis en dernière année d'Ingénierie Télématique à l'ETSE-UV. J'ai une bonne base technique en Python, Java, C++, SQL et JavaScript, et j'apprends actuellement React, Spring Boot et PyTorch pour mon projet de fin d'études. De plus, en 2025 j'ai suivi le certificat Testing et Intégration Continue de Capgemini. Je suis très motivé pour faire mon stage ici, à l'ADCenter de Valence.",
    phoneticSpanish:
      'Bon-yúr, mer-sí bo-kú pur set o-por-tu-ni-té. Ye ma-pel Samuel Ramírez, ya-bít a Va-láns e ye suí an der-niér a-né dan-ye-nie-rí te-le-ma-tík a l’ETSE-UV. Ye un bon bas tec-ník an Python, Java, SQL e JavaScript, e ya-prán ak-tuel-mán React, Spring Boot e PyTorch pur mon pro-yé de fan de-túd. De plús, an 2025 ye suí-ví le ser-ti-fi-ká Testing e an-te-gra-syón kon-ti-nú de Capgemini. Ye suí tre mo-ti-vé pur fer mon estash i-sí, a l’ADCenter de Va-láns.',
    answerEs:
      'Hola, muchas gracias por esta oportunidad. Me llamo Samuel Ramírez, vivo en Valencia y estoy en último año de Ingeniería Telemática en la ETSE-UV. Tengo buena base técnica en Python, Java, C++, SQL y JS, y estoy aprendiendo React, Spring Boot y PyTorch para mi TFG. Además, en 2025 cursé el certificado de Testing e Integración Continua de Capgemini. Estoy muy motivado por hacer mis prácticas aquí, en el ADCenter de Valencia.',
    strategyTipEs:
      'Habla despacio y vocaliza claro. No corras: decir esto en 50 segundos con calma suena diez veces mejor que correr.',
  },
  {
    id: 'a2-level',
    badgeEs: '2. Cómo explicar tu nivel de francés con honestidad y actitud',
    questionFr: 'Comment évaluez-vous votre niveau de français ?',
    questionEs: '¿Cómo evalúas tu nivel de francés?',
    answerFr:
      "Pour être honnête, mon niveau actuel est plutôt A2 ou début B1. Je comprends bien les idées générales et la documentation technique, mais j'ai besoin de pratiquer davantage à l'oral. Cependant, je suis très motivé pour l'améliorer rapidement et je n'ai pas peur d'apprendre.",
    phoneticSpanish:
      'Pur etr o-nét, mon ni-vó ak-tuél e plu-tó A2 u de-bú B1. Ye kon-prán bián le-zi-dé ye-ne-rál e la do-ku-man-ta-syón tec-ník, me ye be-zúan de pra-ti-ké da-van-tásh a lo-rál. Se-pan-dán, ye suí tre mo-ti-vé pur la-me-lio-ré ra-pid-mán e ye ne pa per da-prándr.',
    answerEs:
      'Para ser honesto, mi nivel actual es más bien A2 o inicio de B1. Entiendo bien las ideas generales y la documentación técnica, pero necesito practicar más a nivel oral. Sin embargo, estoy muy motivado para mejorarlo rápido y no tengo miedo de aprender.',
    strategyTipEs:
      'No finjas un B2 perfecto si te bloqueas: la honestidad + "je n\'ai pas peur d\'apprendre" genera muchísima confianza en RRHH.',
  },
  {
    id: 'a2-why-cap',
    badgeEs: '3. ¿Por qué Capgemini ADCenter Valencia?',
    questionFr: 'Pourquoi voulez-vous faire votre stage chez Capgemini ?',
    questionEs: '¿Por qué quieres hacer tus prácticas en Capgemini?',
    answerFr:
      "Parce que Capgemini est une entreprise leader dans le secteur technologique. J'ai déjà suivi votre formation en Testing et Intégration Continue en 2025 et j'aimerais travailler dans un environnement professionnel, apprendre des bonnes pratiques et contribuer aux projets de l'équipe.",
    phoneticSpanish:
      'Pars-ke Capgemini et ün an-tre-prís li-dér dan le sek-tér tek-no-lo-yík. Ye de-yá suí-ví votr for-ma-syón an Testing an 2025 e yem-ré tra-va-yé dan-zun an-vi-ron-mán pro-fe-sio-nél, a-prándr de bon pra-tík e kon-tri-bu-é o pro-yé de le-kíp.',
    answerEs:
      'Porque Capgemini es una empresa líder en el sector tecnológico. Ya cursé vuestra formación de Testing e Integración Continua en 2025 y me gustaría trabajar en un entorno profesional, aprender buenas prácticas y contribuir a los proyectos del equipo.',
    strategyTipEs:
      'Frase corta, directa y con tu carta ganadora: el certificado de Capgemini de 2025.',
  },
  {
    id: 'a2-strengths',
    badgeEs: '4. Puntos fuertes + Idiomas (Tu inglés nativo)',
    questionFr:
      'Quels sont vos points forts et comment voyez-vous le travail dans un environnement international ?',
    questionEs:
      '¿Cuáles son tus puntos fuertes y cómo ves trabajar en un entorno internacional?',
    answerFr:
      "Je suis une personne responsable, curieuse et j'apprends vite. J'aime beaucoup travailler en équipe et résoudre des problèmes techniques. De plus, je suis bilingue en anglais et en espagnol, donc je suis totalement habitué à travailler dans un environnement international.",
    phoneticSpanish:
      'Ye suí ün per-són res-pon-sábl, ku-riés e ya-prán vit. Yem bo-kú tra-va-yé an e-kíp e re-zúdr de pro-blém tec-ník. De plús, ye suí bi-láng an an-glé e an es-pa-ñól, donk ye suí to-tal-mán a-bi-tu-é a tra-va-yé dan-zun an-vi-ron-mán an-ter-na-sio-nál.',
    answerEs:
      'Soy una persona responsable, curiosa y aprendo rápido. Me gusta mucho trabajar en equipo y resolver problemas técnicos. Además, soy bilingüe en inglés y español, así que estoy totalmente acostumbrado a trabajar en un entorno internacional.',
    strategyTipEs:
      'Recuerda mencionar tu inglés bilingüe: en el ADCenter Valencia eso multiplica tu valor aunque el francés esté en A2/B1.',
  },
  {
    id: 'a2-reassignment',
    badgeEs: '5. EL CIERRE DE ORO (Si piden B2 y quieres reasignación)',
    questionFr:
      "Merci Samuel. Pour ce projet précis, le client demande un niveau B2 dès le premier jour...",
    questionEs:
      'Gracias Samuel. Para este proyecto concreto, el cliente pide un nivel B2 desde el primer día...',
    answerFr:
      "Je comprends tout à fait. Si ce projet demande un niveau B2 dès le premier jour, je reste totalement disponible pour d'autres projets en espagnol ou en anglais au sein de l'ADCenter de Valence. Mon objectif est d'intégrer Capgemini et d'apporter ma motivation et mes compétences techniques.",
    phoneticSpanish:
      'Ye kon-prán tu-ta-fé. Si se pro-yé de-mánd un ni-vó B2 de le pre-mié yur, ye rest to-tal-mán dis-po-níbl pur dotr pro-yé an es-pa-ñól u an an-glé o san de l’ADCenter de Va-láns. Mon ob-yek-tíf e dan-te-gré Capgemini e da-por-té ma mo-ti-va-syón e me kon-pe-táns tec-ník.',
    answerEs:
      'Lo entiendo perfectamente. Si este proyecto exige un nivel B2 desde el primer día, quedo totalmente disponible para otros proyectos en español o en inglés dentro del ADCenter de Valencia. Mi objetivo es entrar en Capgemini y aportar mi motivación y mis competencias técnicas.',
    strategyTipEs:
      '¡Memoriza esta frase al 100%! Si te dicen que el francés no llega para ESE cliente, esta respuesta abre la puerta a que te pasen a otro equipo de Valencia.',
  },
  {
    id: 'a2-improve-question',
    badgeEs: '6. TU PREGUNTA FINAL: ¿Cómo puedo mejorar para adaptarme al puesto?',
    questionFr: 'Avez-vous une question avant de terminer cet appel ?',
    questionEs: '¿Tienes alguna pregunta antes de terminar esta llamada?',
    answerFr:
      "Oui, j'ai une petite question : qu'est-ce que je peux améliorer avant de commencer pour mieux m'adapter au poste et à l'équipe ?",
    phoneticSpanish:
      'Uí, ye ün pe-tít kes-tyón: kes-ke ye pö a-me-lio-ré a-ván de ko-man-sé pur miö ma-dap-té o post e a le-kíp?',
    answerEs:
      'Sí, tengo una pequeña pregunta: ¿qué puedo mejorar antes de empezar para adaptarme mejor al puesto y al equipo?',
    strategyTipEs:
      'Versión corta si tienes prisa: « Que me conseillez-vous d\'améliorer pour bien m\'adapter à l\'équipe ? » (Ke me kon-se-yé vu da-me-lio-ré pur bián ma-dap-té a le-kíp?).',
  },
];

export const A2_WILDCARDS_PHONETIC = [
  {
    titleEs: '1. Si no has entendido la pregunta',
    fr: "Pardon, pouvez-vous répéter plus lentement, s'il vous plaît ?",
    phonetic: 'Par-dón, pu-vé vu re-pe-té plú lan-te-mán, sil vu ple?',
    es: 'Perdón, ¿puede repetir más despacio, por favor?',
  },
  {
    titleEs: '2. Para confirmar si entendiste bien',
    fr: 'Si je comprends bien, vous me demandez...',
    phonetic: 'Si ye kon-prán bián, vu me de-man-dé...',
    es: 'Si entiendo bien, me pregunta...',
  },
  {
    titleEs: '3. Si te falta una palabra en francés',
    fr: 'Comment dit-on « ... » en français ?',
    phonetic: 'Ko-mán di-tón "..." an fran-sé?',
    es: '¿Cómo se dice «...» en francés?',
  },
  {
    titleEs: '4. Para ganar 3 segundos mientras piensas',
    fr: "C'est une bonne question... Alors, je pense que...",
    phonetic: 'Se tün bon kes-tyón... A-lór, ye pans ke...',
    es: 'Es una buena pregunta... Pues, pienso que...',
  },
];



