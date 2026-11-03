import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Link2,
  Sparkles,
  RotateCcw,
  Check,
  Keyboard,
  Puzzle,
  Flame,
  HelpCircle,
} from 'lucide-react';
import {
  INTERVIEW_VERBS,
  LOGICAL_CONNECTORS_B2,
  FAUX_AMIS_TRAPS,
  GRAMMAR_DRILLS,
} from '../data/verbsAndGrammar';
import { speechService } from '../utils/speech';

interface GrammarHybridModuleProps {
  masteredVerbs: string[];
  onToggleMasteredVerb: (verbId: string) => void;
  onRecordDrillResult: (isCorrect: boolean) => void;
  onAddXp: (amount: number, label: string) => void;
}

const TYPING_CHALLENGES = [
  {
    verb: 'suivre (seguir/cursar)',
    tense: 'Passé Composé (2025)',
    contextEs: 'En 2025, yo cursé la formación de Capgemini:',
    prefixFr: 'En 2025, ',
    suffixFr: ' la formation de Capgemini.',
    acceptedAnswers: ["j'ai suivi", 'jai suivi'],
    displayAnswer: "j'ai suivi",
    hint: "Auxiliar avoir (j'ai) + participio pasado de suivre (suivi)",
  },
  {
    verb: 'concevoir (diseñar)',
    tense: 'Passé Composé (TFG)',
    contextEs: 'He diseñado una arquitectura cliente-servidor:',
    prefixFr: 'Pour mon TFG, ',
    suffixFr: ' une architecture client-serveur.',
    acceptedAnswers: ["j'ai conçu", 'jai conçu', "j'ai concu"],
    displayAnswer: "j'ai conçu",
    hint: "Usa la ç francesa: j'ai conçu",
  },
  {
    verb: 'être (ser/estar)',
    tense: 'Subjonctif Présent (Nivel B2)',
    contextEs: 'Aunque mi francés no sea perfecto:',
    prefixFr: 'Bien que mon français ne ',
    suffixFr: ' pas encore parfait, je progresse vite.',
    acceptedAnswers: ['soit'],
    displayAnswer: 'soit',
    hint: '3ª persona singular del subjuntivo de être (s-o-i-t)',
  },
  {
    verb: 'développer (desarrollar)',
    tense: 'Présent (Actualidad)',
    contextEs: 'Actualmente desarrollo un agente DRL en PyTorch:',
    prefixFr: 'Actuellement, ',
    suffixFr: ' un agent DRL en PyTorch.',
    acceptedAnswers: ['je développe', 'je developpe'],
    displayAnswer: 'je développe',
    hint: '1ª persona presente: je développe',
  },
  {
    verb: 'mettre (implementar)',
    tense: 'Passé Composé (Pipeline Ollama)',
    contextEs: 'He implementado (puesto en marcha) una pipeline automatizada:',
    prefixFr: 'Récemment, ',
    suffixFr: ' en place une pipeline avec Ollama.',
    acceptedAnswers: ["j'ai mis", 'jai mis'],
    displayAnswer: "j'ai mis",
    hint: "Participio pasado de mettre es 'mis' -> j'ai mis",
  },
  {
    verb: 'résoudre (resolver)',
    tense: 'Passé Composé (Servidor Java)',
    contextEs: 'Yo resolví el problema de latencia:',
    prefixFr: 'Quand le serveur est tombé en panne, ',
    suffixFr: ' le problème rapidement.',
    acceptedAnswers: ["j'ai résolu", 'jai résolu', "j'ai resolu"],
    displayAnswer: "j'ai résolu",
    hint: "Participio pasado de résoudre es 'résolu' -> j'ai résolu",
  },
  {
    verb: 'acquérir (adquirir)',
    tense: 'Passé Composé (ETSE-UV)',
    contextEs: 'He adquirido una base sólida en telemática:',
    prefixFr: "À l'ETSE-UV, ",
    suffixFr: ' une base solide en télématique.',
    acceptedAnswers: ["j'ai acquis", 'jai acquis'],
    displayAnswer: "j'ai acquis",
    hint: "Participio pasado de acquérir es 'acquis' -> j'ai acquis",
  },
  {
    verb: 'être (ser/estar)',
    tense: 'Conditionnel Présent (Cortesía B2)',
    contextEs: 'Yo estaría encantado de unirme a vuestro equipo:',
    prefixFr: '',
    suffixFr: " ravi de rejoindre l'Agile Delivery Center de Valence.",
    acceptedAnswers: ['je serais'],
    displayAnswer: 'je serais',
    hint: 'Condicional de être: je serais (terminado en -ais)',
  },
];

const SENTENCE_BUILDER_CHALLENGES = [
  {
    es: 'Aunque mi francés esté en perfeccionamiento, soy bilingüe en inglés y aprendo muy rápido.',
    targetWords: [
      'Bien que',
      'mon français',
      'soit',
      'en perfectionnement,',
      'je suis bilingue',
      'en anglais',
      "et j'apprends",
      'très vite.',
    ],
  },
  {
    es: 'En 2025, cursé la formación de Testing e Integración Continua impartida por Capgemini.',
    targetWords: [
      'En 2025,',
      "j'ai suivi",
      'la formation',
      'Testing et Intégration Continue',
      'dispensée par',
      'Capgemini.',
    ],
  },
  {
    es: 'En mi TFG, Gymnasium actúa como cliente mientras que PyTorch funciona como servidor.',
    targetWords: [
      'Dans mon TFG,',
      'Gymnasium agit',
      'comme client',
      'tandis que',
      'PyTorch fonctionne',
      'comme serveur.',
    ],
  },
  {
    es: 'Me estoy formando en React y Spring Boot con el fin de ampliar mis competencias Full-Stack.',
    targetWords: [
      'Je me forme',
      'sur React et Spring Boot',
      "afin d'élargir",
      'mes compétences',
      'Full-Stack.',
    ],
  },
];

export const GrammarHybridModule: React.FC<GrammarHybridModuleProps> = ({
  masteredVerbs,
  onToggleMasteredVerb,
  onRecordDrillResult,
  onAddXp,
}) => {
  const [subTab, setSubTab] = useState<
    'verbs' | 'typing' | 'builder' | 'quiz' | 'connectors'
  >('verbs');
  const [selectedVerbId, setSelectedVerbId] = useState<string>(
    INTERVIEW_VERBS[0].id
  );

  // Typing Arena State
  const [typingIdx, setTypingIdx] = useState(0);
  const [typedInput, setTypedInput] = useState('');
  const [typingStatus, setTypingStatus] = useState<'idle' | 'correct' | 'wrong'>(
    'idle'
  );
  const [comboStreak, setComboStreak] = useState(0);
  const [showTypingHint, setShowTypingHint] = useState(false);

  // Sentence Builder State
  const [builderIdx, setBuilderIdx] = useState(0);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [builderStatus, setBuilderStatus] = useState<
    'idle' | 'correct' | 'wrong'
  >('idle');

  // Multiple Choice Quiz State
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState<number>(0);
  const [sessionTotal, setSessionTotal] = useState<number>(0);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);

  const activeVerb =
    INTERVIEW_VERBS.find((v) => v.id === selectedVerbId) || INTERVIEW_VERBS[0];
  const currentDrill = GRAMMAR_DRILLS[currentQuestionIdx];
  const currentTyping = TYPING_CHALLENGES[typingIdx];
  const currentBuilder = SENTENCE_BUILDER_CHALLENGES[builderIdx];

  // Deterministically shuffle word chips based on builderIdx
  const availableChips = React.useMemo(() => {
    const copy = [...currentBuilder.targetWords];
    return copy.sort((a, b) => a.localeCompare(b));
  }, [currentBuilder]);

  const handleCheckTyping = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = typedInput.trim().toLowerCase().replace(/’/g, "'");
    if (!cleaned) return;

    const isMatch = currentTyping.acceptedAnswers.includes(cleaned);
    if (isMatch) {
      setTypingStatus('correct');
      setComboStreak((s) => s + 1);
      onAddXp(20, `Conjugación escrita: ${currentTyping.displayAnswer}`);
      const fullSentence = `${currentTyping.prefixFr}${currentTyping.displayAnswer}${currentTyping.suffixFr}`;
      speechService.speak(fullSentence);
      try {
        confetti({ particleCount: 45, spread: 55, origin: { y: 0.7 } });
      } catch {
        // ignore
      }
    } else {
      setTypingStatus('wrong');
      setComboStreak(0);
    }
  };

  const handleNextTyping = () => {
    setTypedInput('');
    setTypingStatus('idle');
    setShowTypingHint(false);
    setTypingIdx((i) => (i + 1) % TYPING_CHALLENGES.length);
  };

  const insertAccent = (char: string) => {
    setTypedInput((prev) => prev + char);
  };

  const handleChipClick = (word: string) => {
    if (builderStatus === 'correct') return;
    speechService.speak(word);
    if (selectedChips.includes(word)) {
      setSelectedChips(selectedChips.filter((w) => w !== word));
      setBuilderStatus('idle');
    } else {
      const next = [...selectedChips, word];
      setSelectedChips(next);
      if (next.length === currentBuilder.targetWords.length) {
        const built = next.join(' ');
        const target = currentBuilder.targetWords.join(' ');
        if (built === target) {
          setBuilderStatus('correct');
          onAddXp(30, 'Frase B2 construida');
          speechService.speak(target);
          try {
            confetti({ particleCount: 60, spread: 65, origin: { y: 0.65 } });
          } catch {
            // ignore
          }
        } else {
          setBuilderStatus('wrong');
        }
      }
    }
  };

  const handleNextBuilder = () => {
    setSelectedChips([]);
    setBuilderStatus('idle');
    setBuilderIdx((i) => (i + 1) % SENTENCE_BUILDER_CHALLENGES.length);
  };

  const handleOptionSelect = (option: string) => {
    if (selectedOption !== null) return;
    setSelectedOption(option);
    const isCorrect = option === currentDrill.correctAnswer;
    setSessionTotal((t) => t + 1);
    if (isCorrect) {
      setSessionCorrect((c) => c + 1);
      onAddXp(15, 'Acierto en Quiz Gramatical');
    }
    onRecordDrillResult(isCorrect);

    const completedSentence = currentDrill.promptFr.replace(
      '______',
      currentDrill.correctAnswer
    );
    speechService.speak(completedSentence);
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    if (currentQuestionIdx + 1 < GRAMMAR_DRILLS.length) {
      setCurrentQuestionIdx((i) => i + 1);
    } else {
      setQuizCompleted(true);
      onAddXp(50, 'Ronda completa de Gramática finalizada');
      try {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      } catch {
        // Ignore
      }
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setSessionCorrect(0);
    setSessionTotal(0);
    setQuizCompleted(false);
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 glass-card p-4 rounded-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSubTab('verbs')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              subTab === 'verbs'
                ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            📚 1. Los 12 Verbos Clave ({masteredVerbs.length}/{INTERVIEW_VERBS.length})
          </button>
          <button
            onClick={() => setSubTab('typing')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              subTab === 'typing'
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Keyboard className="w-4 h-4" />
            2. Arena Escribir Conjugaciones
          </button>
          <button
            onClick={() => setSubTab('builder')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              subTab === 'builder'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Puzzle className="w-4 h-4" />
            3. Constructor de Frases B2
          </button>
          <button
            onClick={() => setSubTab('quiz')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              subTab === 'quiz'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            ⚡ 4. Test Rápido (12 Preguntas)
          </button>
          <button
            onClick={() => setSubTab('connectors')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              subTab === 'connectors'
                ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🔗 5. Conectores & Faux-Amis
          </button>
        </div>
      </div>

      {/* TAB 1: VERB CONJUGATION LAB */}
      {subTab === 'verbs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 glass-card rounded-3xl p-4 space-y-2 h-fit">
            <div className="text-xs font-extrabold uppercase tracking-wider text-sky-400 px-2 pb-1">
              Tus 12 Verbos de Ingeniero B2:
            </div>
            <div className="space-y-1.5 max-h-[560px] overflow-y-auto pr-1">
              {INTERVIEW_VERBS.map((verb) => {
                const isSelected = verb.id === selectedVerbId;
                const isMastered = masteredVerbs.includes(verb.id);
                return (
                  <button
                    key={verb.id}
                    onClick={() => setSelectedVerbId(verb.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg'
                        : 'bg-slate-950/60 hover:bg-slate-800/80 text-slate-200 border border-white/10'
                    }`}
                  >
                    <div>
                      <div className="font-extrabold text-sm">
                        {verb.infinitive}
                      </div>
                      <div
                        className={`text-xs ${
                          isSelected ? 'text-sky-100' : 'text-slate-400'
                        }`}
                      >
                        {verb.translationEs}
                      </div>
                    </div>
                    {isMastered && (
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? 'text-white' : 'text-emerald-400'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8 glass-card rounded-3xl p-5 sm:p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                    {activeVerb.group}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                    Auxiliar: {activeVerb.auxiliary} • Participio:{' '}
                    {activeVerb.pastParticiple}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-white mt-2 flex items-center gap-3">
                  {activeVerb.infinitive}
                  <button
                    onClick={() => speechService.speak(activeVerb.infinitive)}
                    className="p-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300"
                    title="Escuchar verbo"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </h3>
                <p className="text-sm text-slate-300 mt-0.5">
                  🇪🇸 <strong>Significado:</strong> {activeVerb.translationEs}
                </p>
              </div>

              <button
                onClick={() => {
                  if (!masteredVerbs.includes(activeVerb.id)) {
                    onAddXp(20, `Verbo ${activeVerb.infinitive} dominado`);
                  }
                  onToggleMasteredVerb(activeVerb.id);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                  masteredVerbs.includes(activeVerb.id)
                    ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-600/20'
                    : 'bg-slate-800 border-white/15 text-slate-200 hover:border-emerald-500/50'
                }`}
              >
                <Check className="w-4 h-4" />
                {masteredVerbs.includes(activeVerb.id)
                  ? 'Verbo Dominado (+20 XP)'
                  : 'Marcar como Dominado'}
              </button>
            </div>

            <div className="bg-slate-950/85 border border-sky-500/30 rounded-2xl p-4 space-y-2.5">
              <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Por qué te asegura la plaza: {activeVerb.whyCrucialForInterview}
              </div>
              <div className="flex items-start justify-between gap-3 pt-1">
                <div>
                  <p className="text-sm sm:text-base font-bold text-white">
                    « {activeVerb.interviewSentenceFr} »
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    🇪🇸 {activeVerb.interviewSentenceEs}
                  </p>
                </div>
                <button
                  onClick={() =>
                    speechService.speak(activeVerb.interviewSentenceFr)
                  }
                  className="p-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white shrink-0 shadow"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
                Haz clic en cualquier tarjeta para oír su pronunciación exacta:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div
                  onClick={() =>
                    speechService.speak(
                      `${activeVerb.tenses.present.je}, ${activeVerb.tenses.present.nous}, ${activeVerb.tenses.present.ils}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/75 hover:bg-slate-900 border border-white/10 hover:border-sky-400/50 rounded-2xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-sky-400">
                      1. PRÉSENT (Tu 4º año y tu TFG actual)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-sky-400" />
                  </div>
                  <div className="text-sm font-bold text-white">
                    • {activeVerb.tenses.present.je}{' '}
                    <span className="text-xs font-normal text-amber-300">
                      {activeVerb.tenses.present.phoneticJe}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300">
                    • {activeVerb.tenses.present.nous} | •{' '}
                    {activeVerb.tenses.present.ils}
                  </div>
                </div>

                <div
                  onClick={() =>
                    speechService.speak(
                      `${activeVerb.tenses.passeCompose.je}, ${activeVerb.tenses.passeCompose.nous}, ${activeVerb.tenses.passeCompose.ils}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/75 hover:bg-slate-900 border border-white/10 hover:border-emerald-400/50 rounded-2xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-emerald-400">
                      2. PASSÉ COMPOSÉ (Proyectos y Certificados)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-sm font-bold text-white">
                    • {activeVerb.tenses.passeCompose.je}{' '}
                    <span className="text-xs font-normal text-amber-300">
                      {activeVerb.tenses.passeCompose.phoneticJe}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300">
                    • {activeVerb.tenses.passeCompose.nous} | •{' '}
                    {activeVerb.tenses.passeCompose.ils}
                  </div>
                </div>

                <div
                  onClick={() =>
                    speechService.speak(
                      `${activeVerb.tenses.imparfait.je}, ${activeVerb.tenses.imparfait.nous}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/75 hover:bg-slate-900 border border-white/10 hover:border-indigo-400/50 rounded-2xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-indigo-400">
                      3. IMPARFAIT (Contexto pasado)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-indigo-400" />
                  </div>
                  <div className="text-sm font-bold text-white">
                    • {activeVerb.tenses.imparfait.je}
                  </div>
                  <div className="text-xs text-slate-300">
                    • {activeVerb.tenses.imparfait.nous} | •{' '}
                    {activeVerb.tenses.imparfait.ils}
                  </div>
                </div>

                <div
                  onClick={() =>
                    speechService.speak(
                      `${activeVerb.tenses.futurSimple.je}, ${activeVerb.tenses.futurSimple.nous}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/75 hover:bg-slate-900 border border-white/10 hover:border-cyan-400/50 rounded-2xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-cyan-400">
                      4. FUTUR SIMPLE (Lo que aportarás en Capgemini)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                  <div className="text-sm font-bold text-white">
                    • {activeVerb.tenses.futurSimple.je}
                  </div>
                  <div className="text-xs text-slate-300">
                    • {activeVerb.tenses.futurSimple.nous} | •{' '}
                    {activeVerb.tenses.futurSimple.ils}
                  </div>
                </div>

                <div
                  onClick={() =>
                    speechService.speak(
                      `${activeVerb.tenses.conditionnel.je}, ${activeVerb.tenses.conditionnel.nous}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/75 hover:bg-slate-900 border border-white/10 hover:border-amber-400/50 rounded-2xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-amber-400">
                      5. CONDITIONNEL B2 (Cortesía y deseos)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <div className="text-sm font-bold text-white">
                    • {activeVerb.tenses.conditionnel.je}{' '}
                    <span className="text-xs font-normal text-amber-300">
                      {activeVerb.tenses.conditionnel.phoneticJe}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300">
                    • {activeVerb.tenses.conditionnel.nous}
                  </div>
                </div>

                <div
                  onClick={() =>
                    speechService.speak(
                      `Il faut ${activeVerb.tenses.subjonctif.queJe}, bien ${activeVerb.tenses.subjonctif.quIl}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/75 hover:bg-slate-900 border border-white/10 hover:border-purple-400/50 rounded-2xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-purple-400">
                      6. SUBJONCTIF B2 (Il faut que / Bien que)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-purple-400" />
                  </div>
                  <div className="text-sm font-bold text-white">
                    • {activeVerb.tenses.subjonctif.queJe}
                  </div>
                  <div className="text-xs text-slate-300">
                    • {activeVerb.tenses.subjonctif.queNous} | •{' '}
                    {activeVerb.tenses.subjonctif.quIl}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SPEED-TYPING CONJUGATION ARENA */}
      {subTab === 'typing' && (
        <div className="max-w-3xl mx-auto glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                Desafío {typingIdx + 1} de {TYPING_CHALLENGES.length} •{' '}
                {currentTyping.tense}
              </span>
              <h3 className="text-xl font-black text-white mt-0.5">
                Escribe la Conjugación Exacta: {currentTyping.verb}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              {comboStreak > 0 && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black animate-bounce">
                  <Flame className="w-3.5 h-3.5 fill-amber-400" />
                  Racha x{comboStreak}
                </span>
              )}
            </div>
          </div>

          <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-5 space-y-3">
            <p className="text-xs sm:text-sm text-slate-400">
              🇪🇸 {currentTyping.contextEs}
            </p>
            <div className="text-base sm:text-xl font-bold text-white leading-relaxed">
              {currentTyping.prefixFr}
              <span className="px-3 py-1 mx-1 rounded-lg bg-sky-500/20 border border-sky-400 text-sky-300 font-mono">
                {typedInput || '______'}
              </span>
              {currentTyping.suffixFr}
            </div>
          </div>

          {/* French Accent Virtual Keyboard Helper */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-400 mr-1">
              Caracteres franceses rápidos:
            </span>
            {["'", 'é', 'è', 'ê', 'ç', 'à', 'ù', 'œ'].map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => insertAccent(ch)}
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-sky-600 text-white font-bold text-sm border border-white/10 transition-colors"
              >
                {ch}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowTypingHint(!showTypingHint)}
              className="ml-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Ver Pista
            </button>
          </div>

          {showTypingHint && (
            <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200">
              💡 <strong>Pista:</strong> {currentTyping.hint}
            </div>
          )}

          <form onSubmit={handleCheckTyping} className="flex gap-3">
            <input
              type="text"
              value={typedInput}
              onChange={(e) => {
                setTypedInput(e.target.value);
                if (typingStatus !== 'idle') setTypingStatus('idle');
              }}
              placeholder="Escribe aquí (ej: j'ai suivi, soit, j'ai conçu)..."
              className="flex-1 rounded-2xl bg-slate-950 border border-white/15 focus:border-sky-400 focus:outline-none px-4 py-3 text-base text-white font-semibold"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-extrabold text-sm shadow-lg"
            >
              Comprobar
            </button>
          </form>

          {typingStatus === 'correct' && (
            <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-400/40 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                ¡Exacto! « {currentTyping.prefixFr}
                <strong className="underline">{currentTyping.displayAnswer}</strong>
                {currentTyping.suffixFr} » (+20 XP)
              </div>
              <button
                onClick={handleNextTyping}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs"
              >
                Siguiente Verbo →
              </button>
            </div>
          )}

          {typingStatus === 'wrong' && (
            <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-400/40 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-rose-200">
                ❌ Casi. La forma exacta es:{' '}
                <strong className="text-white font-mono">
                  {currentTyping.displayAnswer}
                </strong>{' '}
                ({currentTyping.hint})
              </div>
              <button
                onClick={() => {
                  setTypedInput(currentTyping.displayAnswer);
                  setTypingStatus('idle');
                }}
                className="px-3 py-1.5 rounded-xl bg-rose-500/20 text-rose-200 text-xs font-bold"
              >
                Rellenar y Probar
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: DUOLINGO-STYLE B2 SENTENCE BUILDER */}
      {subTab === 'builder' && (
        <div className="max-w-3xl mx-auto glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                Constructor de Frases B2 ({builderIdx + 1} /{' '}
                {SENTENCE_BUILDER_CHALLENGES.length})
              </span>
              <h3 className="text-xl font-black text-white mt-0.5">
                Haz clic en los bloques en francés para traducir tu frase de entrevista
              </h3>
            </div>
            <button
              onClick={() => {
                setSelectedChips([]);
                setBuilderStatus('idle');
              }}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              title="Reiniciar frase"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10">
            <span className="text-xs font-bold text-sky-400 uppercase block mb-1">
              Frase a construir en Francés B2:
            </span>
            <p className="text-base sm:text-lg font-bold text-white">
              🇪🇸 « {currentBuilder.es} »
            </p>
          </div>

          {/* Assembled Sentence Dropzone */}
          <div className="min-h-[84px] p-4 rounded-2xl bg-slate-950 border-2 border-dashed border-sky-500/40 flex flex-wrap items-center gap-2">
            {selectedChips.length === 0 ? (
              <span className="text-xs sm:text-sm text-slate-500">
                Haz clic en las piezas de abajo para ir formando la frase en francés...
              </span>
            ) : (
              selectedChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleChipClick(chip)}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-sm font-bold shadow-md hover:scale-95 transition-transform"
                >
                  {chip}
                </button>
              ))
            )}
          </div>

          {/* Available Word Chips */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {availableChips.map((chip, idx) => {
              const isUsed = selectedChips.includes(chip);
              return (
                <button
                  key={idx}
                  disabled={isUsed}
                  onClick={() => handleChipClick(chip)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold border transition-all ${
                    isUsed
                      ? 'bg-slate-900/30 border-white/5 text-slate-600 cursor-not-allowed'
                      : 'bg-slate-900 hover:bg-slate-800 border-white/15 text-slate-100 hover:border-sky-400 hover:-translate-y-0.5 shadow'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>

          {builderStatus === 'correct' && (
            <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-400/40 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                ¡Frase B2 perfecta! (+30 XP)
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    speechService.speak(currentBuilder.targetWords.join(' '))
                  }
                  className="px-3 py-2 rounded-xl bg-sky-500/20 text-sky-200 text-xs font-bold flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Escuchar
                </button>
                <button
                  onClick={handleNextBuilder}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs"
                >
                  Siguiente Frase →
                </button>
              </div>
            </div>
          )}

          {builderStatus === 'wrong' && (
            <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-400/40 flex items-center justify-between gap-3 text-xs sm:text-sm text-rose-200">
              <span>
                El orden de algún bloque no coincide. Haz clic sobre un bloque azul arriba para quitarlo y reordenar.
              </span>
              <button
                onClick={() => {
                  setSelectedChips(currentBuilder.targetWords);
                  setBuilderStatus('correct');
                  speechService.speak(currentBuilder.targetWords.join(' '));
                }}
                className="px-3 py-1.5 rounded-xl bg-rose-500/20 text-rose-200 font-bold shrink-0"
              >
                Ver Solución
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: MULTIPLE CHOICE QUIZ */}
      {subTab === 'quiz' && (
        <div className="max-w-3xl mx-auto glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          {!quizCompleted ? (
            <>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
                    Pregunta {currentQuestionIdx + 1} de {GRAMMAR_DRILLS.length} •{' '}
                    {currentDrill.tenseOrTopic}
                  </span>
                  <h3 className="text-lg font-extrabold text-white mt-0.5">
                    Selecciona la forma B2 exacta
                  </h3>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs font-bold text-emerald-400">
                  Aciertos: {sessionCorrect} / {sessionTotal}
                </div>
              </div>

              <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-5 space-y-3">
                <p className="text-lg sm:text-xl font-bold text-white leading-relaxed">
                  {currentDrill.promptFr}
                </p>
                <p className="text-xs sm:text-sm text-slate-400">
                  🇪🇸 {currentDrill.translationEs}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentDrill.options.map((opt) => {
                  const isChosen = selectedOption === opt;
                  const isCorrect = opt === currentDrill.correctAnswer;

                  let btnClass =
                    'bg-slate-950/80 hover:bg-slate-800 border-white/10 text-slate-100';
                  if (selectedOption !== null) {
                    if (isCorrect) {
                      btnClass =
                        'bg-emerald-950/70 border-emerald-400 text-emerald-200 font-bold';
                    } else if (isChosen) {
                      btnClass = 'bg-rose-950/70 border-rose-400 text-rose-200';
                    } else {
                      btnClass =
                        'bg-slate-950/30 border-white/5 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      onClick={() => handleOptionSelect(opt)}
                      disabled={selectedOption !== null}
                      className={`p-4 rounded-xl border text-left text-base font-medium transition-all flex items-center justify-between ${btnClass}`}
                    >
                      <span>{opt}</span>
                      {selectedOption !== null && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      )}
                      {selectedOption !== null && isChosen && !isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="bg-sky-950/30 border border-sky-500/30 rounded-2xl p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
                      💡 <strong>Explicación B2:</strong>{' '}
                      {currentDrill.explanationEs}
                    </p>
                    <button
                      onClick={() =>
                        speechService.speak(
                          currentDrill.promptFr.replace(
                            '______',
                            currentDrill.correctAnswer
                          )
                        )
                      }
                      className="p-2 rounded-lg bg-sky-600 text-white shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex justify-end">
                    <button
                      onClick={handleNextQuestion}
                      className="px-5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-sm font-bold shadow-md"
                    >
                      {currentQuestionIdx + 1 < GRAMMAR_DRILLS.length
                        ? 'Siguiente Pregunta →'
                        : 'Ver Resultado Final'}
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-black text-white">
                ¡Ronda Híbrida Completada! (+50 XP)
              </h3>
              <p className="text-slate-300 text-base">
                Has acertado{' '}
                <strong className="text-emerald-400">{sessionCorrect}</strong> de{' '}
                <strong>{GRAMMAR_DRILLS.length}</strong> estructuras de entrevista.
              </p>
              <button
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold"
              >
                <RotateCcw className="w-4 h-4" />
                Repetir Entrenamiento
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: CONNECTORS B2 & FAUX-AMIS DETECTOR */}
      {subTab === 'connectors' && (
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Link2 className="w-5 h-5 text-sky-400" />
              <h3 className="text-lg font-extrabold text-white">
                Los 6 Bloques de Conectores Lógicos B2
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LOGICAL_CONNECTORS_B2.map((conn) => (
                <div
                  key={conn.id}
                  className="glass-card glass-card-hover rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                      {conn.category}
                    </span>
                    <button
                      onClick={() => speechService.speak(conn.samuelExampleFr)}
                      className="p-2 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 text-sky-300"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-base font-extrabold text-white">
                    {conn.fr}
                  </div>
                  <div className="text-xs text-amber-300">🇪🇸 {conn.es}</div>
                  <p className="text-xs text-slate-400 bg-slate-950/60 p-2.5 rounded-lg border border-white/10">
                    📌 <strong>Regla:</strong> {conn.grammarRule}
                  </p>
                  <div className="bg-slate-950 p-3 rounded-xl border border-white/10 space-y-1">
                    <p className="text-xs sm:text-sm font-medium text-sky-100">
                      « {conn.samuelExampleFr} »
                    </p>
                    <p className="text-xs text-slate-400">
                      {conn.samuelExampleEs}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-extrabold text-white">
                Detector de Falsos Amigos y Trampas (Español / Inglés → Francés)
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FAUX_AMIS_TRAPS.map((trap) => (
                <div
                  key={trap.id}
                  className="glass-card rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-rose-400">
                      ⚠️ Trampa: {trap.wrongWordFr}
                    </span>
                    <button
                      onClick={() =>
                        speechService.speak(
                          trap.goodSentenceFr.replace('✅ ', '')
                        )
                      }
                      className="p-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Oír Correcta
                    </button>
                  </div>
                  <p className="text-xs text-slate-300">
                    {trap.whatItActuallyMeansEs}
                  </p>
                  <div className="space-y-1.5 text-xs">
                    <div className="p-2.5 rounded-lg bg-rose-950/30 border border-rose-500/30 text-rose-200">
                      {trap.badSentenceFr}
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-200 font-medium">
                      {trap.goodSentenceFr}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
