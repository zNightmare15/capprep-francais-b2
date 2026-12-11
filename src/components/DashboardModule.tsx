import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Circle,
  Sparkles,
  Volume2,
  ArrowRight,
  Target,
  Flame,
  Calendar,
  Zap,
  Trophy,
  Cpu,
  RotateCcw,
  Terminal,
  Coffee,
  FileEdit,
  UserCheck,
  BookOpenCheck,
  Mic,
  LifeBuoy,
  PhoneCall,
} from 'lucide-react';
import { SAMUEL_PROFILE, FOUR_WEEK_ROADMAP } from '../data/samuelProfile';
import { INTERVIEW_VERBS } from '../data/verbsAndGrammar';
import { TECH_VOCAB_LIST } from '../data/telecomAndTechVocab';
import { INTERVIEW_QUESTIONS } from '../data/interviewQuestions';
import { StudyProgress } from '../utils/storage';
import { speechService } from '../utils/speech';
import { ActiveTab } from './Navbar';

interface DashboardModuleProps {
  progress: StudyProgress;
  onToggleRoadmapTask: (taskId: string) => void;
  onNavigate: (tab: ActiveTab) => void;
  onAddXp: (amount: number, label: string) => void;
}

const QUICK_CHALLENGES = [
  {
    qEs: '¿Cómo dices en la entrevista «Hice la formación de Capgemini en 2025»?',
    options: [
      "En 2025, j'ai suivi la formation de Capgemini",
      "En 2025, j'ai assisté la carrière de Capgemini",
      "En 2025, je suis fait le cours de Capgemini",
    ],
    correct: "En 2025, j'ai suivi la formation de Capgemini",
    tip: '¡Exacto! "Suivre une formation" -> "J\'ai suivi la formation".',
  },
  {
    qEs: '¿Cómo se dice «Mis prácticas curriculares de fin de grado»?',
    options: [
      "Mon stage de fin d'études",
      'Mes pratiques curriculaires',
      'Mon travail de carrière finale',
    ],
    correct: "Mon stage de fin d'études",
    tip: '¡Brillante! Nunca digas "pratiques", siempre "mon stage de fin d\'études".',
  },
  {
    qEs: 'Completa con subjuntivo B2: «Aunque mi francés aún esté en perfeccionamiento...»',
    options: [
      'Bien que mon français soit encore en perfectionnement...',
      'Bien que mon français est encore en perfectionnement...',
      'Même que mon français sera en perfectionnement...',
    ],
    correct: 'Bien que mon français soit encore en perfectionnement...',
    tip: '¡Nivel B2 puro! "Bien que" + "soit" (subjuntivo de être) enamora a cualquier entrevistador.',
  },
  {
    qEs: '¿Cómo explicas la arquitectura telemática de tu TFG?',
    options: [
      "J'ai conçu une architecture client-serveur entre Gymnasium et PyTorch",
      "J'ai fait un client-serveur en mon TFG avec PyTorch",
      'Je suis conçu une red neuronale en PyTorch',
    ],
    correct:
      "J'ai conçu une architecture client-serveur entre Gymnasium et PyTorch",
    tip: '¡Perfecto! "J\'ai conçu" (del verbo concevoir) demuestra un vocabulario de ingeniero B2/C1.',
  },
  {
    qEs: '¿Cómo preguntas al final «¿Qué puedo mejorar para adaptarme mejor al puesto?»?',
    options: [
      "Qu'est-ce que je peux améliorer pour mieux m'adapter au poste ?",
      "Qu'est-ce que je peux améliorer pour me adapter en le poste ?",
      'Que peux-je améliorer pour adapter le poste ?',
    ],
    correct:
      "Qu'est-ce que je peux améliorer pour mieux m'adapter au poste ?",
    tip: '¡Brutal! "pour mieux m\'adapter au poste" muestra proactividad y humildad profesional.',
  },
];

const INTERACTIVE_CV_BADGES = [
  {
    label: '🎓 4º Ing. Telemática ETSE-UV',
    color: 'from-sky-500/20 to-blue-600/20 border-sky-400/40 text-sky-200',
    audioFr:
      "Je suis étudiant en quatrième et dernière année d'Ingénierie Télématique à l'Université de Valence, à l'ETSE-UV.",
  },
  {
    label: '🏆 Certificat Capgemini CI (2025)',
    color: 'from-amber-500/20 to-orange-600/20 border-amber-400/40 text-amber-200',
    audioFr:
      "En 2025, j'ai obtenu la certification Testing et Intégration Continue dispensée par Capgemini.",
  },
  {
    label: '🚁 TFG: DRL PyTorch + Drone UAV',
    color: 'from-purple-500/20 to-indigo-600/20 border-purple-400/40 text-purple-200',
    audioFr:
      "Mon projet de fin d'études porte sur un agent d'apprentissage par renforcement profond en PyTorch pour l'atterrissage autonome d'un drone.",
  },
  {
    label: '🤖 Pipeline Ollama + TTS',
    color: 'from-emerald-500/20 to-teal-600/20 border-emerald-400/40 text-emerald-200',
    audioFr:
      "J'ai mis en place une pipeline automatisée en Python avec Ollama et un système de synthèse vocale.",
  },
  {
    label: '⚡ Stack: Python, Java, React, Spring Boot',
    color: 'from-pink-500/20 to-rose-600/20 border-pink-400/40 text-pink-200',
    audioFr:
      'Je maîtrise Python, Java, C++ et SQL, et je me forme actuellement sur React, Node.js et Spring Boot.',
  },
];

export const DashboardModule: React.FC<DashboardModuleProps> = ({
  progress,
  onToggleRoadmapTask,
  onNavigate,
  onAddXp,
}) => {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedAns, setSelectedAns] = useState<string | null>(null);
  const [activeBadgePhrase, setActiveBadgePhrase] = useState<string | null>(
    null
  );

  const totalRoadmapTasks = FOUR_WEEK_ROADMAP.reduce(
    (acc, w) => acc + w.tasks.length,
    0
  );
  const completedTasksCount = FOUR_WEEK_ROADMAP.reduce(
    (acc, w) =>
      acc +
      w.tasks.filter((t) => progress.completedRoadmapTasks.includes(t.id))
        .length,
    0
  );

  const currentChallenge = QUICK_CHALLENGES[challengeIdx];

  const handleChallengePick = (opt: string) => {
    if (selectedAns !== null) return;
    setSelectedAns(opt);
    const isCorrect = opt === currentChallenge.correct;
    speechService.speak(currentChallenge.correct);
    if (isCorrect) {
      onAddXp(25, 'Reto Express B2 superado');
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      } catch {
        // ignore
      }
    }
  };

  const handleNextChallenge = () => {
    setSelectedAns(null);
    setChallengeIdx((i) => (i + 1) % QUICK_CHALLENGES.length);
  };

  const statsRings = [
    {
      label: 'Verbos Clave B2',
      current: progress.masteredVerbs.length,
      total: INTERVIEW_VERBS.length,
      color: '#38bdf8',
      tab: 'grammar' as ActiveTab,
    },
    {
      label: 'Preguntas Entrevista',
      current: progress.masteredQuestions.length,
      total: INTERVIEW_QUESTIONS.length,
      color: '#34d399',
      tab: 'simulator' as ActiveTab,
    },
    {
      label: 'Léxico Técnico & IA',
      current: progress.masteredVocab.length,
      total: TECH_VOCAB_LIST.length,
      color: '#fbbf24',
      tab: 'vocab' as ActiveTab,
    },
    {
      label: 'Plan 4 Semanas',
      current: completedTasksCount,
      total: totalRoadmapTasks,
      color: '#a78bfa',
      tab: 'dashboard' as ActiveTab,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Urgent Action Banner: 5-10 Min Phone Level Check */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950/90 via-teal-950/80 to-sky-950/90 border-2 border-emerald-400/50 p-5 sm:p-6 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black">
              <PhoneCall className="w-3.5 h-3.5 animate-pulse" />
              ENTREVISTA MAÑANA 10:00 AM • PLAN DE CHOQUE + REASIGNACIÓN
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              Plan Intensivo para Mañana: Check Oral (Fonética en Español + Frase de Reasignación + Llamada 5–10 min)
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
              Incluye tu Pitch de 45–60s con pronunciación escrita en español, cómo explicar tu nivel con honestidad, el cierre de oro para reasignación en Capgemini ADCenter Valencia y el simulacro cronometrado.
            </p>
          </div>
          <button
            onClick={() => onNavigate('simulator')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/25 shrink-0 active:scale-95 transition-all"
          >
            <Flame className="w-4 h-4" />
            Entrar al Plan Mañana 10:00
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Visual Launcher for All 7 Study Modules (Impossible to miss on iPhone or PC!) */}
      <div className="glass-card rounded-3xl p-4 sm:p-6 border-sky-500/30 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
            🚀 Menú Rápido de Módulos Interactivos (Toca cualquiera para entrar)
          </span>
          <span className="text-[11px] text-emerald-400 font-bold">
            v3.0 Live • iPhone & PC
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
          {[
            {
              id: 'casual' as ActiveTab,
              title: '☕ Café & Charla Casual',
              sub: 'Fluidez y vida diaria',
              style: 'from-amber-500/25 to-orange-600/25 border-amber-400/50 text-amber-200',
              icon: <Coffee className="w-5 h-5 text-amber-400" />,
            },
            {
              id: 'datacamp' as ActiveTab,
              title: '💻 DataCamp FR Lab',
              sub: 'Programa tu francés',
              style: 'from-emerald-500/25 to-teal-600/25 border-emerald-400/50 text-emerald-200',
              icon: <Terminal className="w-5 h-5 text-emerald-400" />,
            },
            {
              id: 'written' as ActiveTab,
              title: '✍️ Prueba Escrita B2',
              sub: 'E-mails y examen',
              style: 'from-sky-500/25 to-blue-600/25 border-sky-400/50 text-sky-200',
              icon: <FileEdit className="w-5 h-5 text-sky-400" />,
            },
            {
              id: 'pitch' as ActiveTab,
              title: '🎙️ Pitch, TFG & CV',
              sub: 'Tu defensa personal',
              style: 'from-indigo-500/25 to-purple-600/25 border-indigo-400/50 text-indigo-200',
              icon: <UserCheck className="w-5 h-5 text-indigo-400" />,
            },
            {
              id: 'grammar' as ActiveTab,
              title: '📚 Verbos & Frases B2',
              sub: 'Conjugación y juegos',
              style: 'from-purple-500/25 to-pink-600/25 border-purple-400/50 text-purple-200',
              icon: <BookOpenCheck className="w-5 h-5 text-purple-400" />,
            },
            {
              id: 'vocab' as ActiveTab,
              title: '⚡ Arcade Técnico',
              sub: 'Flashcards & Match',
              style: 'from-cyan-500/25 to-sky-600/25 border-cyan-400/50 text-cyan-200',
              icon: <Cpu className="w-5 h-5 text-cyan-400" />,
            },
            {
              id: 'simulator' as ActiveTab,
              title: '🎧 Simulador Oral',
              sub: 'Entrevista con voz',
              style: 'from-rose-500/25 to-pink-600/25 border-rose-400/50 text-rose-200',
              icon: <Mic className="w-5 h-5 text-rose-400" />,
            },
          ].map((mod) => (
            <button
              key={mod.id}
              onClick={() => onNavigate(mod.id)}
              className={`text-left p-3.5 rounded-2xl bg-gradient-to-br ${mod.style} border hover:scale-[1.03] active:scale-95 transition-all shadow-lg flex flex-col justify-between gap-2`}
            >
              {mod.icon}
              <div>
                <div className="text-xs sm:text-sm font-black leading-tight text-white">
                  {mod.title}
                </div>
                <div className="text-[10px] opacity-80 mt-0.5">{mod.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Top Interactive Grid: Hero Profile + Live Quick-Fire Challenge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 cols: Hero Welcome & Interactive Audio Badges */}
        <div className="lg:col-span-7 relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 via-indigo-950/60 to-slate-900/90 border border-white/15 p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
              <Target className="w-3.5 h-3.5" />
              Misión: Prácticas Curriculares • Capgemini ADC Valencia (1 Mes)
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Salut,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400">
                Samuel Ramírez
              </span>{' '}
              👋
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Sin prueba técnica de código en vivo, tu entrevista en Valencia la ganas por{' '}
              <strong className="text-white">comunicación, fluidez B2 y cómo defiendes tu CV</strong>. Haz clic en cualquiera de tus insignias reales aquí abajo para escuchar cómo presentarlas en francés y ganar experiencia:
            </p>

            {/* Interactive Sound Badges */}
            <div className="pt-1 space-y-2.5">
              <div className="flex flex-wrap gap-2">
                {INTERACTIVE_CV_BADGES.map((b, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setActiveBadgePhrase(b.audioFr);
                      speechService.speak(b.audioFr);
                      onAddXp(5, 'Práctica de insignia CV');
                    }}
                    className={`px-3 py-1.5 rounded-xl bg-gradient-to-r ${b.color} border text-xs font-bold flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all shadow-md`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {b.label}
                  </button>
                ))}
              </div>

              {activeBadgePhrase && (
                <div className="p-3 rounded-xl bg-slate-950/85 border border-sky-500/40 text-xs sm:text-sm text-sky-200 font-medium flex items-center justify-between gap-2 animate-fade-in">
                  <span>🔊 « {activeBadgePhrase} »</span>
                </div>
              )}
            </div>
          </div>

          <div className="relative flex flex-wrap gap-2.5 sm:gap-3 pt-5 mt-4 border-t border-white/10">
            <button
              onClick={() => onNavigate('datacamp')}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/25 active:scale-95 transition-all"
            >
              💻 DataCamp FR Lab
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('casual')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500/25 to-orange-600/25 hover:from-amber-500/40 hover:to-orange-600/40 text-amber-200 border border-amber-400/40 font-bold text-xs sm:text-sm active:scale-95 transition-all"
            >
              ☕ Café & Charla Casual
            </button>
            <button
              onClick={() => onNavigate('pitch')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-sky-500/25 active:scale-95 transition-all"
            >
              Pitch & TFG
            </button>
            <button
              onClick={() => onNavigate('written')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500/25 to-teal-600/25 hover:from-emerald-500/40 hover:to-teal-600/40 text-emerald-200 border border-emerald-400/40 font-bold text-xs sm:text-sm active:scale-95 transition-all"
            >
              ✍️ Simulador Prueba Escrita B2
            </button>
            <button
              onClick={() => onNavigate('grammar')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-100 border border-white/15 font-bold text-xs sm:text-sm active:scale-95 transition-all"
            >
              <Cpu className="w-4 h-4 text-sky-400" />
              Arena Verbos B2
            </button>
          </div>
        </div>

        {/* Right 5 cols: Interactive Daily Flash Challenge Mini-Game */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 flex flex-col justify-between border-sky-500/30 relative overflow-hidden">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-extrabold">
                <Zap className="w-3.5 h-3.5 fill-amber-400" />
                Reto Flash B2 en Vivo (+25 XP)
              </span>
              <span className="text-xs font-bold text-slate-400">
                Reto {challengeIdx + 1} / {QUICK_CHALLENGES.length}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
              {currentChallenge.qEs}
            </h3>

            <div className="space-y-2.5">
              {currentChallenge.options.map((opt, idx) => {
                const isSelected = selectedAns === opt;
                const isCorrect = opt === currentChallenge.correct;
                let style =
                  'bg-slate-950/70 hover:bg-slate-800/90 border-white/10 text-slate-200 hover:border-sky-400/50';

                if (selectedAns !== null) {
                  if (isCorrect) {
                    style =
                      'bg-emerald-950/70 border-emerald-400 text-emerald-200 font-bold shadow-lg shadow-emerald-500/10';
                  } else if (isSelected) {
                    style = 'bg-rose-950/70 border-rose-400 text-rose-200';
                  } else {
                    style = 'bg-slate-950/30 border-white/5 text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleChallengePick(opt)}
                    disabled={selectedAns !== null}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ${style}`}
                  >
                    <span>« {opt} »</span>
                    {selectedAns !== null && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between gap-2">
            {selectedAns !== null ? (
              <>
                <span className="text-xs text-emerald-300 font-medium">
                  {currentChallenge.tip}
                </span>
                <button
                  onClick={handleNextChallenge}
                  className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-extrabold shrink-0 shadow"
                >
                  Siguiente Reto →
                </button>
              </>
            ) : (
              <div className="flex items-center justify-between w-full text-xs text-slate-400">
                <span>Selecciona la opción correcta en francés B2</span>
                <button
                  onClick={handleNextChallenge}
                  className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Saltar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Animated Circular Progress Rings */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statsRings.map((ring, idx) => {
          const pct = Math.min(
            100,
            Math.round((ring.current / Math.max(1, ring.total)) * 100)
          );
          const radius = 28;
          const circumference = 2 * Math.PI * radius;
          const strokeDashoffset =
            circumference - (pct / 100) * circumference;

          return (
            <div
              key={idx}
              onClick={() => onNavigate(ring.tab)}
              className="cursor-pointer glass-card glass-card-hover rounded-2xl p-4 sm:p-5 flex items-center gap-4"
            >
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 68 68">
                  <circle
                    cx="34"
                    cy="34"
                    r={radius}
                    fill="transparent"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="34"
                    cy="34"
                    r={radius}
                    fill="transparent"
                    stroke={ring.color}
                    strokeWidth="6"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <span className="absolute text-xs font-black text-white">
                  {pct}%
                </span>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-400">
                  {ring.label}
                </div>
                <div className="text-xl sm:text-2xl font-black text-white mt-0.5">
                  {ring.current}
                  <span className="text-xs font-semibold text-slate-500">
                    /{ring.total}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Golden Hooks Section: Samuel's 3 Unfair Advantages */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-extrabold text-white">
              Tus 3 Argumentos Ganadores (« Golden Hooks ») en Francés
            </h3>
          </div>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Pulsa el altavoz para practicar (+10 XP)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SAMUEL_PROFILE.goldenHooks.map((hook, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-extrabold">
                    <Flame className="w-3.5 h-3.5" />
                    Gancho #{idx + 1}: {hook.title}
                  </span>
                  <button
                    onClick={() => {
                      speechService.speak(hook.fr);
                      onAddXp(10, 'Golden Hook practicado');
                    }}
                    className="p-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md hover:scale-105 transition-transform"
                    title="Escuchar en francés"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm font-semibold text-white leading-relaxed bg-slate-950/80 p-3.5 rounded-xl border border-white/10">
                  « {hook.fr} »
                </p>
              </div>
              <p className="text-xs text-slate-400 mt-3 pt-3 border-t border-white/10">
                💡 {hook.es}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4-Week Intensive Roadmap */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-sky-400" />
            <h3 className="text-lg font-extrabold text-white">
              Plan de Choque de 4 Semanas (Rumbo a Capgemini ADC Valencia)
            </h3>
          </div>
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            Cada misión completada te otorga +30 XP
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {FOUR_WEEK_ROADMAP.map((week) => {
            const doneInWeek = week.tasks.filter((t) =>
              progress.completedRoadmapTasks.includes(t.id)
            ).length;
            const weekPct = Math.round((doneInWeek / week.tasks.length) * 100);

            return (
              <div
                key={week.weekNumber}
                className="glass-card rounded-3xl p-5 sm:p-6 space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
                        Sprint Semana {week.weekNumber}
                      </span>
                      <h4 className="text-base font-extrabold text-white mt-0.5">
                        {week.title}
                      </h4>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-sky-500/15 text-sky-300 border border-sky-500/30 whitespace-nowrap">
                      {doneInWeek} / {week.tasks.length} ({weekPct}%)
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{week.focus}</p>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-500"
                      style={{ width: `${weekPct}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  {week.tasks.map((task) => {
                    const isChecked = progress.completedRoadmapTasks.includes(
                      task.id
                    );
                    return (
                      <div
                        key={task.id}
                        className={`flex items-start justify-between gap-3 p-3.5 rounded-2xl border transition-all ${
                          isChecked
                            ? 'bg-emerald-950/25 border-emerald-500/35'
                            : 'bg-slate-950/60 border-white/10 hover:border-sky-500/40'
                        }`}
                      >
                        <button
                          onClick={() => {
                            if (!isChecked) {
                              onAddXp(30, 'Misión semanal completada');
                            }
                            onToggleRoadmapTask(task.id);
                          }}
                          className="flex items-start gap-3 text-left flex-1"
                        >
                          {isChecked ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <div
                              className={`text-sm font-bold ${
                                isChecked
                                  ? 'line-through text-slate-400'
                                  : 'text-slate-100'
                              }`}
                            >
                              {task.title}
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {task.description}
                            </p>
                          </div>
                        </button>
                        <button
                          onClick={() => onNavigate(task.moduleTarget)}
                          className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-sky-600/80 to-indigo-600/80 hover:from-sky-500 hover:to-indigo-500 text-xs font-bold text-white transition-all shrink-0 shadow"
                        >
                          Entrenar →
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
