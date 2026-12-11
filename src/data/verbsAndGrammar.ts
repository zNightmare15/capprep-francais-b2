export interface VerbEntry {
  id: string;
  infinitive: string;
  translationEs: string;
  group: string;
  auxiliary: 'avoir' | 'être';
  pastParticiple: string;
  whyCrucialForInterview: string;
  interviewSentenceFr: string;
  interviewSentenceEs: string;
  tenses: {
    present: { je: string; nous: string; ils: string; phoneticJe: string };
    passeCompose: { je: string; nous: string; ils: string; phoneticJe: string };
    imparfait: { je: string; nous: string; ils: string };
    futurSimple: { je: string; nous: string; ils: string };
    conditionnel: { je: string; nous: string; phoneticJe: string };
    subjonctif: { queJe: string; queNous: string; quIl: string };
  };
}

export interface GrammarDrillQuestion {
  id: string;
  type: 'conjugation' | 'connector' | 'faux-ami';
  tenseOrTopic: string;
  promptFr: string;
  translationEs: string;
  options: string[];
  correctAnswer: string;
  explanationEs: string;
}

export interface LogicalConnector {
  id: string;
  category: 'Structurer & Introduire' | 'Cause & Justification' | 'But & Objectif' | 'Opposition & Nuance' | 'Ajout & Enrichissement' | 'Conséquence & Conclusion';
  fr: string;
  es: string;
  grammarRule: string;
  samuelExampleFr: string;
  samuelExampleEs: string;
}

export interface FauxAmiTrap {
  id: string;
  wrongWordFr: string;
  whatItActuallyMeansEs: string;
  originOfConfusion: 'Espagnol' | 'Anglais' | 'Les deux';
  correctExpressionFr: string;
  intendedMeaningEs: string;
  badSentenceFr: string;
  goodSentenceFr: string;
}

export const INTERVIEW_VERBS: VerbEntry[] = [
  {
    id: 'v-developper',
    infinitive: 'développer',
    translationEs: 'desarrollar',
    group: '1er groupe (Régulier en -ER)',
    auxiliary: 'avoir',
    pastParticiple: 'développé',
    whyCrucialForInterview: 'El verbo #1 para hablar de tu TFG, tu web segura, tu pipeline con Ollama y tu servidor Java.',
    interviewSentenceFr: "Pour mon TFG, je développe un agent DRL en PyTorch, et l'année dernière j'ai développé une application web sécurisée.",
    interviewSentenceEs: 'Para mi TFG desarrollo un agente DRL en PyTorch, y el año pasado desarrollé una aplicación web segura.',
    tenses: {
      present: { je: 'je développe', nous: 'nous développons', ils: 'ils développent', phoneticJe: '[zhe de-ve-lop] (-e final muda)' },
      passeCompose: { je: "j'ai développé", nous: 'nous avons développé', ils: 'ils ont développé', phoneticJe: '[zhe de-ve-lo-pé] (¡suena la -é final!)' },
      imparfait: { je: 'je développais', nous: 'nous développions', ils: 'ils développaient' },
      futurSimple: { je: 'je développerai', nous: 'nous développerons', ils: 'ils développeront' },
      conditionnel: { je: 'je développerais', nous: 'nous développerions', phoneticJe: '[zhe de-ve-lo-p-re]' },
      subjonctif: { queJe: 'que je développe', queNous: 'que nous développions', quIl: "qu'il développe" },
    },
  },
  {
    id: 'v-concevoir',
    infinitive: 'concevoir',
    translationEs: 'diseñar / concebir (arquitecturas, sistemas, redes)',
    group: '3ème groupe (Irrégulier en -OIR)',
    auxiliary: 'avoir',
    pastParticiple: 'conçu',
    whyCrucialForInterview: 'Verbo de nivel B2/C1 puro. En lugar de decir siempre "faire", decir "j\'ai conçu une architecture client-serveur" impresiona al instante.',
    interviewSentenceFr: "Dans mon projet de fin d'études, j'ai conçu une architecture client-serveur entre Gymnasium et PyTorch.",
    interviewSentenceEs: 'En mi TFG, he diseñado una arquitectura cliente-servidor entre Gymnasium y PyTorch.',
    tenses: {
      present: { je: 'je conçois', nous: 'nous concevons', ils: 'ils conçoivent', phoneticJe: '[zhe kon-swa]' },
      passeCompose: { je: "j'ai conçu", nous: 'nous avons conçu', ils: 'ils ont conçu', phoneticJe: '[zhe kon-sü]' },
      imparfait: { je: 'je concevais', nous: 'nous concevions', ils: 'ils concevaient' },
      futurSimple: { je: 'je concevrai', nous: 'nous concevrons', ils: 'ils concevront' },
      conditionnel: { je: 'je concevrais', nous: 'nous concevrions', phoneticJe: '[zhe kon-se-vre]' },
      subjonctif: { queJe: 'que je conçoive', queNous: 'que nous concevions', quIl: "qu'il conçoive" },
    },
  },
  {
    id: 'v-apprendre',
    infinitive: 'apprendre',
    translationEs: 'aprender (y enseñar: "cela m\'a appris")',
    group: '3ème groupe (comme prendre / comprendre)',
    auxiliary: 'avoir',
    pastParticiple: 'appris',
    whyCrucialForInterview: 'Fundamental para contar que estás aprendiendo React, Node.js, Spring Boot, PyTorch y mejorando tu francés.',
    interviewSentenceFr: "Actuellement, j'apprends React et Spring Boot, et mon projet Java m'a appris à gérer un serveur en production.",
    interviewSentenceEs: 'Actualmente estoy aprendiendo React y Spring Boot, y mi proyecto en Java me enseñó a gestionar un servidor en producción.',
    tenses: {
      present: { je: "j'apprends", nous: 'nous apprenons', ils: 'ils apprennent', phoneticJe: '[zha-pran]' },
      passeCompose: { je: "j'ai appris", nous: 'nous avons appris', ils: 'ils ont appris', phoneticJe: '[zhe a-pri]' },
      imparfait: { je: "j'apprenais", nous: 'nous apprenions', ils: 'ils apprenaient' },
      futurSimple: { je: "j'apprendrai", nous: 'nous apprendrons', ils: 'ils apprendront' },
      conditionnel: { je: "j'apprendrais", nous: 'nous apprendrions', phoneticJe: '[zha-pran-dre]' },
      subjonctif: { queJe: "que j'apprenne", queNous: 'que nous apprenions', quIl: "qu'il apprenne" },
    },
  },
  {
    id: 'v-suivre',
    infinitive: 'suivre',
    translationEs: 'seguir / cursar (una formación, estudios, metodología)',
    group: '3ème groupe (Attention: "je suis" = yo sigo / yo soy)',
    auxiliary: 'avoir',
    pastParticiple: 'suivi',
    whyCrucialForInterview: 'En francés NO se dice "j\'ai fait un cours", se dice "j\'ai suivi une formation" (tu certificado de Capgemini 2025).',
    interviewSentenceFr: "En 2025, j'ai suivi la formation « Testing et Intégration Continue » dispensée par Capgemini.",
    interviewSentenceEs: 'En 2025 cursé la formación «Testing e Integración Continua» impartida por Capgemini.',
    tenses: {
      present: { je: 'je suis', nous: 'nous suivons', ils: 'ils suivent', phoneticJe: '[zhe swi]' },
      passeCompose: { je: "j'ai suivi", nous: 'nous avons suivi', ils: 'ils ont suivi', phoneticJe: '[zhe swi-vi]' },
      imparfait: { je: 'je suivais', nous: 'nous suivions', ils: 'ils suivaient' },
      futurSimple: { je: 'je suivrai', nous: 'nous suivrons', ils: 'ils suivront' },
      conditionnel: { je: 'je suivrais', nous: 'nous suivrions', phoneticJe: '[zhe swi-vre]' },
      subjonctif: { queJe: 'que je suive', queNous: 'que nous suivions', quIl: "qu'il suive" },
    },
  },
  {
    id: 'v-resoudre',
    infinitive: 'résoudre',
    translationEs: 'resolver (problemas técnicos, bugs, incidencias)',
    group: '3ème groupe (Irrégulier en -OUDRE)',
    auxiliary: 'avoir',
    pastParticiple: 'résolu',
    whyCrucialForInterview: 'Imprescindible para preguntas situacionales (STAR) sobre resolución de problemas en equipo o bugs de código.',
    interviewSentenceFr: "Lorsque j'ai rencontré un problème de latence, j'ai résolu le blocage en optimisant la communication client-serveur.",
    interviewSentenceEs: 'Cuando encontré un problema de latencia, resolví el bloqueo optimizando la comunicación cliente-servidor.',
    tenses: {
      present: { je: 'je résous', nous: 'nous résolvons', ils: 'ils résolvent', phoneticJe: '[zhe re-zu]' },
      passeCompose: { je: "j'ai résolu", nous: 'nous avons résolu', ils: 'ils ont résolu', phoneticJe: '[zhe re-zo-lü]' },
      imparfait: { je: 'je résolvais', nous: 'nous résolvions', ils: 'ils résolvaient' },
      futurSimple: { je: 'je résoudrai', nous: 'nous résoudrons', ils: 'ils résoudront' },
      conditionnel: { je: 'je résoudrais', nous: 'nous résoudrions', phoneticJe: '[zhe re-zu-dre]' },
      subjonctif: { queJe: 'que je résolve', queNous: 'que nous résolvions', quIl: "qu'il résolve" },
    },
  },
  {
    id: 'v-mettre',
    infinitive: 'mettre (et mettre en place / mettre en œuvre)',
    translationEs: 'poner / implementar ("mettre en place")',
    group: '3ème groupe (comme permettre, transmettre, promettre)',
    auxiliary: 'avoir',
    pastParticiple: 'mis',
    whyCrucialForInterview: '"J\'ai mis en place une pipeline" o "Cela m\'a permis de..." son dos de las estructuras más usadas por ingenieros franceses.',
    interviewSentenceFr: "J'ai mis en place une pipeline automatisée avec Ollama, ce qui m'a permis d'automatiser la génération de vidéos.",
    interviewSentenceEs: 'Implementé una pipeline automatizada con Ollama, lo cual me permitió automatizar la generación de vídeos.',
    tenses: {
      present: { je: 'je mets', nous: 'nous mettons', ils: 'ils mettent', phoneticJe: '[zhe me]' },
      passeCompose: { je: "j'ai mis", nous: 'nous avons mis', ils: 'ils ont mis', phoneticJe: '[zhe mi]' },
      imparfait: { je: 'je mettais', nous: 'nous mettions', ils: 'ils mettaient' },
      futurSimple: { je: 'je mettrai', nous: 'nous mettrons', ils: 'ils mettront' },
      conditionnel: { je: 'je mettrais', nous: 'nous mettrions', phoneticJe: '[zhe me-tre]' },
      subjonctif: { queJe: 'que je mette', queNous: 'que nous mettions', quIl: "qu'il mette" },
    },
  },
  {
    id: 'v-pouvoir',
    infinitive: 'pouvoir',
    translationEs: 'poder',
    group: '3ème groupe (Modal irrégulier)',
    auxiliary: 'avoir',
    pastParticiple: 'pu',
    whyCrucialForInterview: 'Vital para hablar de lo que puedes aportar al equipo y para pedir educadamente que repitan ("Pourriez-vous...").',
    interviewSentenceFr: "Grâce à mon anglais bilingue et à ma formation en télématique, je peux m'adapter très vite à vos projets internationaux.",
    interviewSentenceEs: 'Gracias a mi inglés bilingüe y a mi formación en telemática, puedo adaptarme muy rápido a vuestros proyectos internacionales.',
    tenses: {
      present: { je: 'je peux', nous: 'nous pouvons', ils: 'ils peuvent', phoneticJe: '[zhe pö]' },
      passeCompose: { je: "j'ai pu", nous: 'nous avons pu', ils: 'ils ont pu', phoneticJe: '[zhe pü]' },
      imparfait: { je: 'je pouvais', nous: 'nous pouvions', ils: 'ils pouvaient' },
      futurSimple: { je: 'je pourrai', nous: 'nous pourrons', ils: 'ils pourront' },
      conditionnel: { je: 'je pourrais', nous: 'nous pourrions', phoneticJe: '[zhe pu-re]' },
      subjonctif: { queJe: 'que je puisse', queNous: 'que nous puissions', quIl: "qu'il puisse" },
    },
  },
  {
    id: 'v-acquerir',
    infinitive: 'acquérir',
    translationEs: 'adquirir (experiencia, competencias, conocimientos)',
    group: '3ème groupe (Irrégulier en -ÉRIR)',
    auxiliary: 'avoir',
    pastParticiple: 'acquis',
    whyCrucialForInterview: '"J\'ai acquis des compétences solides" suena muchísimo más B2 que "j\'ai eu de l\'expérience".',
    interviewSentenceFr: "À l'ETSE-UV, j'ai acquis une base solide en réseaux, en programmation orientée objet et en bases de données.",
    interviewSentenceEs: 'En la ETSE-UV he adquirido una base sólida en redes, programación orientada a objetos y bases de datos.',
    tenses: {
      present: { je: "j'acquiers", nous: 'nous acquérons', ils: 'ils acquièrent', phoneticJe: '[zha-kyer]' },
      passeCompose: { je: "j'ai acquis", nous: 'nous avons acquis', ils: 'ils ont acquis', phoneticJe: '[zhe a-ki] (-s muda)' },
      imparfait: { je: "j'acquérais", nous: 'nous acquérions', ils: 'ils acquéraient' },
      futurSimple: { je: "j'acquerrai", nous: 'nous acquerrons', ils: 'ils acquerront' },
      conditionnel: { je: "j'acquerrais", nous: 'nous acquerrions', phoneticJe: '[zha-ker-re]' },
      subjonctif: { queJe: "que j'acquière", queNous: 'que nous acquérions', quIl: "qu'il acquière" },
    },
  },
  {
    id: 'v-choisir',
    infinitive: 'choisir (et élargir / approfondir)',
    translationEs: 'elegir / escoger (modelo 2º grupo: igual que élargir = ampliar, approfondir = profundizar)',
    group: '2ème groupe (Régulier en -IR -> -issons)',
    auxiliary: 'avoir',
    pastParticiple: 'choisi',
    whyCrucialForInterview: 'Te sirve como molde para TODOS los verbos técnicos del 2º grupo: choisir (elegir), approfondir (profundizar), élargir (ampliar), garantir (garantizar), investir (invertir).',
    interviewSentenceFr: "J'ai choisi PyTorch pour mon TFG, et je souhaite approfondir mes compétences au sein de Capgemini.",
    interviewSentenceEs: 'Elegí PyTorch para mi TFG y deseo profundizar mis competencias dentro de Capgemini.',
    tenses: {
      present: { je: 'je choisis', nous: 'nous choisissons', ils: 'ils choisissent', phoneticJe: '[zhe shwa-zi]' },
      passeCompose: { je: "j'ai choisi", nous: 'nous avons choisi', ils: 'ils ont choisi', phoneticJe: '[zhe shwa-zi]' },
      imparfait: { je: 'je choisissais', nous: 'nous choisissions', ils: 'ils choisissaient' },
      futurSimple: { je: 'je choisirai', nous: 'nous choisirons', ils: 'ils choisiront' },
      conditionnel: { je: 'je choisirais', nous: 'nous choisirions', phoneticJe: '[zhe shwa-zi-re]' },
      subjonctif: { queJe: 'que je choisisse', queNous: 'que nous choisissions', quIl: "qu'il choisisse" },
    },
  },
  {
    id: 'v-etre',
    infinitive: 'être',
    translationEs: 'ser / estar (y auxiliar de verbos de movimiento/pronominales)',
    group: 'Auxiliaire irrégulier fondamental',
    auxiliary: 'avoir',
    pastParticiple: 'été',
    whyCrucialForInterview: 'El subjuntivo de être ("bien que ce soit", "il faut que je sois") es el atajo más rápido para demostrar nivel B2.',
    interviewSentenceFr: "Bien que le français ne soit pas ma langue maternelle, je suis extrêmement motivé et je progresse chaque jour.",
    interviewSentenceEs: 'Aunque el francés no sea mi lengua materna, estoy extremadamente motivado y progreso cada día.',
    tenses: {
      present: { je: 'je suis', nous: 'nous sommes', ils: 'ils sont', phoneticJe: '[zhe swi]' },
      passeCompose: { je: "j'ai été", nous: 'nous avons été', ils: 'ils ont été', phoneticJe: '[zhe e-te]' },
      imparfait: { je: "j'étais", nous: 'nous étions', ils: 'ils étaient' },
      futurSimple: { je: 'je serai', nous: 'nous serons', ils: 'ils seront' },
      conditionnel: { je: 'je serais', nous: 'nous serions', phoneticJe: '[zhe se-re]' },
      subjonctif: { queJe: 'que je sois', queNous: 'que nous soyons', quIl: "qu'il soit / que ce soit" },
    },
  },
  {
    id: 'v-avoir',
    infinitive: 'avoir',
    translationEs: 'tener / haber (auxiliar del 90% de verbos en Passé Composé)',
    group: 'Auxiliaire irrégulier fondamental',
    auxiliary: 'avoir',
    pastParticiple: 'eu',
    whyCrucialForInterview: 'Además de ser el auxiliar de todos tus verbos técnicos ("j\'ai programmé, j\'ai développé"), se usa en "j\'ai eu l\'occasion de..." (tuve la oportunidad de...).',
    interviewSentenceFr: "En 2025, j'ai eu l'occasion d'obtenir le certificat de Capgemini en Testing et Intégration Continue.",
    interviewSentenceEs: 'En 2025 tuve la oportunidad de obtener el certificado de Capgemini en Testing e Integración Continua.',
    tenses: {
      present: { je: "j'ai", nous: 'nous avons', ils: 'ils ont', phoneticJe: '[zhe]' },
      passeCompose: { je: "j'ai eu", nous: 'nous avons eu', ils: 'ils ont eu', phoneticJe: '[zhe ü] (¡"eu" se pronuncia [ü]!)' },
      imparfait: { je: "j'avais", nous: 'nous avions', ils: 'ils avaient' },
      futurSimple: { je: "j'aurai", nous: 'nous aurons', ils: 'ils auront' },
      conditionnel: { je: "j'aurais", nous: 'nous aurions', phoneticJe: '[zho-re]' },
      subjonctif: { queJe: "que j'aie", queNous: 'que nous ayons', quIl: "qu'il ait" },
    },
  },
  {
    id: 'v-faire',
    infinitive: 'faire',
    translationEs: 'hacer / realizar',
    group: '3ème groupe (Très irrégulier)',
    auxiliary: 'avoir',
    pastParticiple: 'fait',
    whyCrucialForInterview: 'Su subjuntivo ("que je fasse", "qu\'il fasse") sale constantemente con "Il faut que..." y "Pour que...".',
    interviewSentenceFr: "Dans mon TFG, il faut que l'agent fasse atterrir le drone avec précision sur la plateforme mobile.",
    interviewSentenceEs: 'En mi TFG, hace falta que el agente haga aterrizar el dron con precisión sobre la plataforma móvil.',
    tenses: {
      present: { je: 'je fais', nous: 'nous faisons', ils: 'ils font', phoneticJe: '[zhe fe]' },
      passeCompose: { je: "j'ai fait", nous: 'nous avons fait', ils: 'ils ont fait', phoneticJe: '[zhe fe]' },
      imparfait: { je: 'je faisais', nous: 'nous faisions', ils: 'ils faisaient' },
      futurSimple: { je: 'je ferai', nous: 'nous ferons', ils: 'ils feront' },
      conditionnel: { je: 'je ferais', nous: 'nous ferions', phoneticJe: '[zhe fe-re]' },
      subjonctif: { queJe: 'que je fasse', queNous: 'que nous fassions', quIl: "qu'il fasse" },
    },
  },
];

export const LOGICAL_CONNECTORS_B2: LogicalConnector[] = [
  {
    id: 'conn-1',
    category: 'Structurer & Introduire',
    fr: "Tout d'abord ... Ensuite ... Enfin ...",
    es: 'En primer lugar ... A continuación ... Por último ...',
    grammarRule: 'Se colocan al inicio de cada frase para estructurar una respuesta en 3 partes claras.',
    samuelExampleFr: "Tout d'abord, j'ai défini l'architecture client-serveur ; ensuite, j'ai codé le réseau en PyTorch ; enfin, j'ai entraîné l'agent sur Gymnasium.",
    samuelExampleEs: 'En primer lugar, definí la arquitectura cliente-servidor; a continuación, programé la red en PyTorch; por último, entrené al agente en Gymnasium.',
  },
  {
    id: 'conn-2',
    category: 'But & Objectif',
    fr: 'Afin de / Dans le but de (+ infinitif)',
    es: 'Con el fin de / Con el objetivo de (+ infinitivo)',
    grammarRule: 'Sustituye al básico "pour" y eleva automáticamente tu frase a nivel B2. Va seguido siempre de verbo en infinitivo.',
    samuelExampleFr: "Je me forme actuellement sur React et Spring Boot afin d'être opérationnel dès le début de mon stage chez Capgemini.",
    samuelExampleEs: 'Me estoy formando actualmente en React y Spring Boot con el fin de estar operativo desde el inicio de mis prácticas en Capgemini.',
  },
  {
    id: 'conn-3',
    category: 'Cause & Justification',
    fr: 'Étant donné que (+ indicatif) / Grâce à (+ nom)',
    es: 'Dado que / Puesto que (+ indicativo) / Gracias a (+ sustantivo)',
    grammarRule: '"Étant donné que" introduce un hecho objetivo e indiscutible. "Grâce à" introduce una causa positiva.',
    samuelExampleFr: "Étant donné que je maîtrise déjà Java et Python, j'ai pu comprendre très rapidement le fonctionnement de Spring Boot et de PyTorch.",
    samuelExampleEs: 'Dado que ya domino Java y Python, he podido comprender muy rápidamente el funcionamiento de Spring Boot y PyTorch.',
  },
  {
    id: 'conn-4',
    category: 'Opposition & Nuance',
    fr: 'Bien que (+ subjonctif) / Cependant / Tandis que',
    es: 'Aunque (+ subjuntivo) / Sin embargo / Mientras que',
    grammarRule: '¡OJO! "Bien que" exige SUBJUNTIVO ("Bien que ce soit..."). Si no quieres usar subjuntivo, usa "Même si" (+ indicativo: "Même si c\'est...").',
    samuelExampleFr: "Bien que mon français soit encore en perfectionnement, je suis bilingue en anglais et j'apprends très vite.",
    samuelExampleEs: 'Aunque mi francés esté aún en perfeccionamiento, soy bilingüe en inglés y aprendo muy rápido.',
  },
  {
    id: 'conn-5',
    category: 'Ajout & Enrichissement',
    fr: 'De plus / En outre / Par ailleurs / Notamment',
    es: 'Además / Asimismo / Por otra parte / Especialmente (en particular)',
    grammarRule: '"Notamment" es perfecto para dar un ejemplo concreto de tu CV tras una afirmación general.',
    samuelExampleFr: "J'ai obtenu plusieurs certifications récemment, notamment « Testing et Intégration Continue » chez Capgemini et « Claude Code » chez Anthropic.",
    samuelExampleEs: 'He obtenido varias certificaciones recientemente, en particular «Testing e Integración Continua» en Capgemini y «Claude Code» en Anthropic.',
  },
  {
    id: 'conn-6',
    category: 'Conséquence & Conclusion',
    fr: "Par conséquent / C'est la raison pour laquelle / En somme",
    es: 'Por consiguiente / Es la razón por la cual / En resumen',
    grammarRule: 'Ideal para cerrar tu respuesta conectándola con el puesto de prácticas en el ADC de Valencia.',
    samuelExampleFr: "J'adore travailler en équipe sur des projets internationaux ; c'est la raison pour laquelle je souhaite rejoindre l'Agile Delivery Center de Valence.",
    samuelExampleEs: 'Me encanta trabajar en equipo en proyectos internacionales; esa es la razón por la cual deseo unirme al Agile Delivery Center de Valencia.',
  },
];

export const FAUX_AMIS_TRAPS: FauxAmiTrap[] = [
  {
    id: 'fa-1',
    wrongWordFr: 'Actuellement (pensando en "Actually")',
    whatItActuallyMeansEs: 'Significa "Actualmente / Hoy en día" (at the moment / currently), ¡NUNCA significa "en realidad"!',
    originOfConfusion: 'Anglais',
    correctExpressionFr: 'En fait / En réalité (para "Actually") | Actuellement (para "Actualmente")',
    intendedMeaningEs: 'Para decir "Actualmente estoy en 4º año" SÍ usas "Actuellement". Para decir "De hecho / En realidad" usas "En fait".',
    badSentenceFr: '❌ Actuellement, je préfère le Back-End. (Si querías decir "Actually, I prefer Back-End")',
    goodSentenceFr: '✅ En fait, je préfère le Back-End. / Actuellement, je suis en quatrième année à l’ETSE-UV.',
  },
  {
    id: 'fa-2',
    wrongWordFr: 'Assister (sin preposición)',
    whatItActuallyMeansEs: '"Assister à" = asistir / estar presente en una reunión o clase. Para decir "ayudar/dar soporte" es "Aider" o "Accompagner".',
    originOfConfusion: 'Les deux',
    correctExpressionFr: 'Assister à une réunion (asistir) / Aider l’équipe (ayudar al equipo)',
    intendedMeaningEs: 'Asistir a las reuniones Agile vs Ayudar a mis compañeros.',
    badSentenceFr: '❌ Je veux assister mes collègues dans le projet.',
    goodSentenceFr: '✅ Je veux aider mes collègues et assister aux mêlées quotidiennes (daily meetings).',
  },
  {
    id: 'fa-3',
    wrongWordFr: 'Je suis (para decir "Estoy de acuerdo" -> "Je suis d’accord" vs "J’ai raison")',
    whatItActuallyMeansEs: 'Cuidado con la edad y estados: en francés tienes años ("J\'ai 21 ans", NO "Je suis") y tienes éxito ("J\'ai réussi", NO "J\'ai eu succès").',
    originOfConfusion: 'Anglais',
    correctExpressionFr: "J'ai 22 ans / J'ai réussi à entraîner le modèle",
    intendedMeaningEs: 'Tener éxito / Lograr hacer algo.',
    badSentenceFr: '❌ J’ai été réussi dans mon projet.',
    goodSentenceFr: '✅ J’ai réussi à développer mon projet avec succès.',
  },
  {
    id: 'fa-4',
    wrongWordFr: 'Stage vs Pratique',
    whatItActuallyMeansEs: 'En España decimos "hacer las prácticas". En francés, "prácticas de empresa/universitarias" SIEMPRE se dice "un stage" (y el becario/estudiante en prácticas es "un stagiaire").',
    originOfConfusion: 'Espagnol',
    correctExpressionFr: "Un stage de fin d'études / Un stage conventionné",
    intendedMeaningEs: 'Prácticas curriculares de fin de grado.',
    badSentenceFr: '❌ Je cherche à faire mes pratiques curriculaires chez Capgemini.',
    goodSentenceFr: "✅ Je souhaite réaliser mon stage de fin d'études au sein de Capgemini.",
  },
  {
    id: 'fa-5',
    wrongWordFr: 'Carrière (para hablar de la carrera universitaria)',
    whatItActuallyMeansEs: 'En francés "la carrière" es la carrera profesional laboral (a lo largo de tu vida). La carrera universitaria se dice "mes études" o "mon cursus universitaire".',
    originOfConfusion: 'Espagnol',
    correctExpressionFr: "Ma dernière année d'études / Mon cursus d'Ingénierie Télématique",
    intendedMeaningEs: 'Estoy en el 4º y último año de la carrera.',
    badSentenceFr: '❌ Je suis dans la quatrième année de ma carrière.',
    goodSentenceFr: "✅ Je suis en quatrième et dernière année d'études d'Ingénierie Télématique.",
  },
  {
    id: 'fa-6',
    wrongWordFr: 'Travailler EN un projet / EN Python',
    whatItActuallyMeansEs: 'En francés se trabaja SOBRE un proyecto ("travailler SUR un projet"), se programa EN un lenguaje ("programmer EN Python") y se entra EN una empresa ("travailler CHEZ Capgemini" o "AU SEIN DE Capgemini").',
    originOfConfusion: 'Espagnol',
    correctExpressionFr: 'Travailler sur mon TFG / Travailler chez Capgemini',
    intendedMeaningEs: 'Preposiciones exactas que delatan el nivel B2.',
    badSentenceFr: '❌ Je travaille en mon TFG et je veux travailler en Capgemini.',
    goodSentenceFr: '✅ Je travaille sur mon projet de fin d’études et je souhaite travailler chez Capgemini.',
  },
];

export const GRAMMAR_DRILLS: GrammarDrillQuestion[] = [
  {
    id: 'gd-1',
    type: 'conjugation',
    tenseOrTopic: 'Passé Composé (Projet / Formation)',
    promptFr: 'En 2025, j’______ la formation « Testing et Intégration Continue » dispensée par Capgemini.',
    translationEs: 'En 2025, cursé/seguí la formación «Testing e Integración Continua» impartida por Capgemini.',
    options: ['ai suivi', 'suis suivi', 'ai suivre', 'suivais'],
    correctAnswer: 'ai suivi',
    explanationEs: 'Acción puntual completada en 2025 → Passé Composé con auxiliar avoir: "j\'ai suivi" (del verbo suivre).',
  },
  {
    id: 'gd-2',
    type: 'conjugation',
    tenseOrTopic: 'Passé Composé (Architecture TFG)',
    promptFr: 'Pour mon projet de fin d’études, j’______ une architecture client-serveur entre Gymnasium et PyTorch.',
    translationEs: 'Para mi TFG, he diseñado/concebido una arquitectura cliente-servidor entre Gymnasium y PyTorch.',
    options: ['ai conçu', 'ai concevoir', 'suis conçu', 'concevrai'],
    correctAnswer: 'ai conçu',
    explanationEs: 'Participio pasado de "concevoir" es "conçu" → "j\'ai conçu" [zhe kon-sü]. ¡Verbo estrella B2!',
  },
  {
    id: 'gd-3',
    type: 'conjugation',
    tenseOrTopic: 'Subjonctif B2 (Concession avec "Bien que")',
    promptFr: 'Bien que le français ne ______ pas ma langue maternelle, je m’entraîne chaque jour pour atteindre le niveau B2.',
    translationEs: 'Aunque el francés no sea mi lengua materna, entreno cada día para alcanzar el nivel B2.',
    options: ['soit', 'est', 'serait', 'sera'],
    correctAnswer: 'soit',
    explanationEs: '"Bien que" (aunque) SIEMPRE va seguido de Subjonctif. El subjuntivo de être (3ª persona) es "soit".',
  },
  {
    id: 'gd-4',
    type: 'faux-ami',
    tenseOrTopic: 'Vocabulaire Universitaire (Espagnol vs Français)',
    promptFr: 'Je suis actuellement en quatrième année et je cherche à faire mon ______ chez Capgemini Valence.',
    translationEs: 'Estoy actualmente en cuarto año y busco hacer mis prácticas curriculares en Capgemini Valencia.',
    options: ['stage de fin d’études', 'pratique curriculaire', 'carrière finale', 'travail pratique'],
    correctAnswer: 'stage de fin d’études',
    explanationEs: 'En francés, las prácticas de empresa/universitarias se llaman "un stage" (stage de fin d\'études), nunca "pratiques".',
  },
  {
    id: 'gd-5',
    type: 'connector',
    tenseOrTopic: 'Connecteur de But B2 (+ Infinitif)',
    promptFr: 'J’apprends actuellement React, Node.js et Spring Boot ______ élargir mes compétences Full-Stack.',
    translationEs: 'Actualmente aprendo React, Node.js y Spring Boot con el fin de ampliar mis competencias Full-Stack.',
    options: ['afin d’', 'parce qu’', 'cependant', 'bien qu’'],
    correctAnswer: 'afin d’',
    explanationEs: '"Afin de / afin d\'" (+ infinitivo) significa "con el fin de" y es el conector de propósito más elegante en nivel B2.',
  },
  {
    id: 'gd-6',
    type: 'conjugation',
    tenseOrTopic: 'Passé Composé (Verbe Mettre en place)',
    promptFr: 'Récemment, j’______ en place une pipeline automatisée avec Ollama et un système TTS.',
    translationEs: 'Recientemente, he implementado una pipeline automatizada con Ollama y un sistema TTS.',
    options: ['ai mis', 'ai metté', 'suis mis', 'mettais'],
    correctAnswer: 'ai mis',
    explanationEs: 'El participio pasado de "mettre" es "mis" → "j\'ai mis en place" (implementé / puse en marcha).',
  },
  {
    id: 'gd-7',
    type: 'conjugation',
    tenseOrTopic: 'Subjonctif B2 (Nécessité avec "Il faut que")',
    promptFr: 'Dans mon projet avec PyTorch, il faut que le réseau de neurones ______ des décisions en temps réel.',
    translationEs: 'En mi proyecto con PyTorch, es necesario que la red neuronal tome decisiones en tiempo real.',
    options: ['prenne', 'prend', 'prendra', 'a pris'],
    correctAnswer: 'prenne',
    explanationEs: '"Il faut que" exige Subjonctif. Del verbo "prendre", el subjuntivo es "qu\'il prenne" (igual para apprendre → qu\'il apprenne, comprendre → qu\'il comprenne).',
  },
  {
    id: 'gd-8',
    type: 'faux-ami',
    tenseOrTopic: 'Prépositions Clés (Sur / Chez / En)',
    promptFr: 'En ce moment, je travaille ______ mon projet de fin d’études et je souhaite faire mon stage ______ Capgemini.',
    translationEs: 'En este momento trabajo en mi TFG y deseo hacer mis prácticas en Capgemini.',
    options: ['sur ... chez', 'en ... en', 'dans ... sur', 'avec ... à'],
    correctAnswer: 'sur ... chez',
    explanationEs: 'Se trabaja SOBRE un proyecto ("travailler sur un projet") y EN una empresa ("travailler chez Capgemini" o "au sein de Capgemini").',
  },
  {
    id: 'gd-9',
    type: 'conjugation',
    tenseOrTopic: 'Conditionnel Présent (Motivation & Projection)',
    promptFr: 'Je ______ ravi de rejoindre l’Agile Delivery Center de Valence pour contribuer à vos projets.',
    translationEs: 'Estaría encantado de unirme al Agile Delivery Center de Valencia para contribuir a vuestros proyectos.',
    options: ['serais', 'serai', 'suis été', 'sois'],
    correctAnswer: 'serais',
    explanationEs: '"Je serais ravi de..." (Estaría encantado de...) usa el Conditionnel Présent para expresar cortesía y entusiasmo profesional.',
  },
  {
    id: 'gd-10',
    type: 'connector',
    tenseOrTopic: 'Connecteur d’Opposition / Parallèle B2',
    promptFr: 'Dans mon architecture, Gymnasium fonctionne comme client, ______ le modèle PyTorch agit comme serveur.',
    translationEs: 'En mi arquitectura, Gymnasium funciona como cliente, mientras que el modelo PyTorch actúa como servidor.',
    options: ['tandis que', 'grâce à', 'afin de', 'par conséquent'],
    correctAnswer: 'tandis que',
    explanationEs: '"Tandis que" (mientras que) es ideal para comparar dos componentes técnicos de una arquitectura.',
  },
  {
    id: 'gd-11',
    type: 'conjugation',
    tenseOrTopic: 'Passé Composé (Résoudre un problème)',
    promptFr: 'Quand le serveur Java est tombé en panne, j’ai analysé les logs et j’______ le problème rapidement.',
    translationEs: 'Cuando el servidor Java se cayó, analicé los logs y resolví el problema rápidamente.',
    options: ['ai résolu', 'ai résoudré', 'ai résous', 'résolvais'],
    correctAnswer: 'ai résolu',
    explanationEs: 'El participio pasado de "résoudre" es "résolu" → "j\'ai résolu".',
  },
  {
    id: 'gd-12',
    type: 'conjugation',
    tenseOrTopic: 'Passé Composé (Acquérir des compétences)',
    promptFr: 'Au cours de mes quatre années à l’ETSE-UV, j’______ des bases solides en réseaux et en programmation.',
    translationEs: 'A lo largo de mis cuatro años en la ETSE-UV, he adquirido bases sólidas en redes y programación.',
    options: ['ai acquis', 'ai acquéri', 'suis acquis', 'acquérais'],
    correctAnswer: 'ai acquis',
    explanationEs: 'El participio pasado de "acquérir" es "acquis" → "j\'ai acquis" [zhe a-ki].',
  },
  {
    id: 'gd-13',
    type: 'connector',
    tenseOrTopic: 'Question de Clôture (S’adapter au poste)',
    promptFr: 'J’ai une petite question : qu’est-ce que je peux améliorer avant de commencer pour mieux ______ au poste ?',
    translationEs: 'Tengo una pequeña pregunta: ¿qué puedo mejorar antes de empezar para adaptarme mejor al puesto?',
    options: ['m’adapter', 'me adapter', 'adapter moi', 'être adapté'],
    correctAnswer: 'm’adapter',
    explanationEs: 'El verbo pronominal "s\'adapter à" en infinitivo con "je" lleva el pronombre "me" apostrofado ante vocal: "pour mieux m\'adapter au poste".',
  },
];

