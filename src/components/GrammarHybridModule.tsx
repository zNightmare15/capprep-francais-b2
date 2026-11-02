import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Link2,
  BookOpen,
  Sparkles,
  RotateCcw,
  Check,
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
}

export const GrammarHybridModule: React.FC<GrammarHybridModuleProps> = ({
  masteredVerbs,
  onToggleMasteredVerb,
  onRecordDrillResult,
}) => {
  const [subTab, setSubTab] = useState<'verbs' | 'quiz' | 'connectors'>('verbs');
  const [selectedVerbId, setSelectedVerbId] = useState<string>(
    INTERVIEW_VERBS[0].id
  );

  // Quiz state
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState<number>(0);
  const [sessionTotal, setSessionTotal] = useState<number>(0);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);

  const activeVerb =
    INTERVIEW_VERBS.find((v) => v.id === selectedVerbId) || INTERVIEW_VERBS[0];
  const currentDrill = GRAMMAR_DRILLS[currentQuestionIdx];

  const handleOptionSelect = (option: string) => {
    if (selectedOption !== null) return;
    setSelectedOption(option);
    const isCorrect = option === currentDrill.correctAnswer;
    setSessionTotal((t) => t + 1);
    if (isCorrect) {
      setSessionCorrect((c) => c + 1);
    }
    onRecordDrillResult(isCorrect);

    // Speak the complete correct sentence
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
      try {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      } catch {
        // Ignore confetti error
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
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSubTab('verbs')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              subTab === 'verbs'
                ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/25'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            1. Los 12 Verbos Clave Conjugados ({masteredVerbs.length}/{INTERVIEW_VERBS.length})
          </button>
          <button
            onClick={() => setSubTab('quiz')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              subTab === 'quiz'
                ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/25'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            2. Entrenador Híbrido (Test de Conjugaciones y Frases Reales)
          </button>
          <button
            onClick={() => setSubTab('connectors')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              subTab === 'connectors'
                ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/25'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            3. Conectores B2 & Falsos Amigos (Trampas ES/EN → FR)
          </button>
        </div>
      </div>

      {/* TAB 1: VERB CONJUGATION LAB */}
      {subTab === 'verbs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left sidebar: list of 12 verbs */}
          <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2 h-fit">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 pb-1">
              Selecciona un verbo para estudiar:
            </div>
            <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
              {INTERVIEW_VERBS.map((verb) => {
                const isSelected = verb.id === selectedVerbId;
                const isMastered = masteredVerbs.includes(verb.id);
                return (
                  <button
                    key={verb.id}
                    onClick={() => setSelectedVerbId(verb.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-all ${
                      isSelected
                        ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                        : 'bg-slate-950/60 hover:bg-slate-800 text-slate-200 border border-slate-800/80'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm">{verb.infinitive}</div>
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

          {/* Right detail panel: Full conjugation & interview usage */}
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                    {activeVerb.group}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                    Auxiliar: {activeVerb.auxiliary} • Participio: {activeVerb.pastParticiple}
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-white mt-2 flex items-center gap-3">
                  {activeVerb.infinitive}
                  <button
                    onClick={() => speechService.speak(activeVerb.infinitive)}
                    className="p-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/30 text-sky-300"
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
                onClick={() => onToggleMasteredVerb(activeVerb.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                  masteredVerbs.includes(activeVerb.id)
                    ? 'bg-emerald-600 border-emerald-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-200 hover:border-emerald-500/50'
                }`}
              >
                <Check className="w-4 h-4" />
                {masteredVerbs.includes(activeVerb.id)
                  ? 'Verbo Dominado'
                  : 'Marcar como Dominado'}
              </button>
            </div>

            {/* Why crucial & Real Interview Sentence */}
            <div className="bg-slate-950/80 border border-sky-500/30 rounded-xl p-4 space-y-2.5">
              <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Por qué es clave en tu entrevista en Capgemini: {activeVerb.whyCrucialForInterview}
              </div>
              <div className="flex items-start justify-between gap-3 pt-1">
                <div>
                  <p className="text-sm sm:text-base font-semibold text-white">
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
                  className="p-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white shrink-0"
                  title="Escuchar frase de entrevista"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 6 Essential Tenses Grid */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Los 6 Tiempos Esenciales para sonar B2 (Pulsa cualquier tarjeta para escuchar la pronunciación):
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {/* 1. Présent */}
                <div
                  onClick={() =>
                    speechService.speak(
                      `${activeVerb.tenses.present.je}, ${activeVerb.tenses.present.nous}, ${activeVerb.tenses.present.ils}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/70 hover:bg-slate-950 border border-slate-800 hover:border-sky-500/40 rounded-xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-sky-400">
                      1. PRÉSENT (Tu 4º año y tu TFG actual)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-slate-400" />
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

                {/* 2. Passé Composé */}
                <div
                  onClick={() =>
                    speechService.speak(
                      `${activeVerb.tenses.passeCompose.je}, ${activeVerb.tenses.passeCompose.nous}, ${activeVerb.tenses.passeCompose.ils}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/70 hover:bg-slate-950 border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400">
                      2. PASSÉ COMPOSÉ (Tus proyectos y certificados)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-slate-400" />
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

                {/* 3. Imparfait */}
                <div
                  onClick={() =>
                    speechService.speak(
                      `${activeVerb.tenses.imparfait.je}, ${activeVerb.tenses.imparfait.nous}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/70 hover:bg-slate-950 border border-slate-800 hover:border-sky-500/40 rounded-xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-400">
                      3. IMPARFAIT (Contexto en el pasado)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <div className="text-sm font-bold text-white">
                    • {activeVerb.tenses.imparfait.je}
                  </div>
                  <div className="text-xs text-slate-300">
                    • {activeVerb.tenses.imparfait.nous} | •{' '}
                    {activeVerb.tenses.imparfait.ils}
                  </div>
                </div>

                {/* 4. Futur Simple */}
                <div
                  onClick={() =>
                    speechService.speak(
                      `${activeVerb.tenses.futurSimple.je}, ${activeVerb.tenses.futurSimple.nous}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/70 hover:bg-slate-950 border border-slate-800 hover:border-sky-500/40 rounded-xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-400">
                      4. FUTUR SIMPLE (Lo que harás en las prácticas)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <div className="text-sm font-bold text-white">
                    • {activeVerb.tenses.futurSimple.je}
                  </div>
                  <div className="text-xs text-slate-300">
                    • {activeVerb.tenses.futurSimple.nous} | •{' '}
                    {activeVerb.tenses.futurSimple.ils}
                  </div>
                </div>

                {/* 5. Conditionnel Présent */}
                <div
                  onClick={() =>
                    speechService.speak(
                      `${activeVerb.tenses.conditionnel.je}, ${activeVerb.tenses.conditionnel.nous}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/70 hover:bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400">
                      5. CONDITIONNEL B2 (Cortesía y deseos)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-slate-400" />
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

                {/* 6. Subjonctif Présent */}
                <div
                  onClick={() =>
                    speechService.speak(
                      `Il faut ${activeVerb.tenses.subjonctif.queJe}, bien ${activeVerb.tenses.subjonctif.quIl}`
                    )
                  }
                  className="cursor-pointer bg-slate-950/70 hover:bg-slate-950 border border-slate-800 hover:border-purple-500/40 rounded-xl p-4 space-y-1.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-400">
                      6. SUBJONCTIF B2 (Il faut que / Bien que)
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-slate-400" />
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

      {/* TAB 2: INTERACTIVE HYBRID GRAMMAR & CONJUGATION QUIZ */}
      {subTab === 'quiz' && (
        <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          {!quizCompleted ? (
            <>
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    Pregunta {currentQuestionIdx + 1} de {GRAMMAR_DRILLS.length} •{' '}
                    {currentDrill.tenseOrTopic}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    Completa tu frase de entrevista con la forma B2 correcta
                  </h3>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs font-bold text-emerald-400">
                  Aciertos: {sessionCorrect} / {sessionTotal}
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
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
                    'bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-100';
                  if (selectedOption !== null) {
                    if (isCorrect) {
                      btnClass =
                        'bg-emerald-950/60 border-emerald-500 text-emerald-200 font-bold';
                    } else if (isChosen) {
                      btnClass =
                        'bg-rose-950/60 border-rose-500 text-rose-200';
                    } else {
                      btnClass = 'bg-slate-950/40 border-slate-800/50 text-slate-500';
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
                <div className="bg-sky-950/30 border border-sky-500/30 rounded-xl p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
                      💡 <strong>Explicación B2:</strong> {currentDrill.explanationEs}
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
                      title="Volver a escuchar"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex justify-end">
                    <button
                      onClick={handleNextQuestion}
                      className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold shadow-md"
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
              <h3 className="text-2xl font-extrabold text-white">
                ¡Ronda Híbrida Completada!
              </h3>
              <p className="text-slate-300 text-base">
                Has acertado{' '}
                <strong className="text-emerald-400">{sessionCorrect}</strong> de{' '}
                <strong>{GRAMMAR_DRILLS.length}</strong> estructuras reales de entrevista.
              </p>
              <button
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold"
              >
                <RotateCcw className="w-4 h-4" />
                Repetir Entrenamiento para Automatizar al 100%
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: CONNECTORS B2 & FAUX-AMIS DETECTOR */}
      {subTab === 'connectors' && (
        <div className="space-y-8">
          {/* Section A: B2 Logical Connectors */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Link2 className="w-5 h-5 text-sky-400" />
              <h3 className="text-lg font-bold text-white">
                Los 6 Bloques de Conectores Lógicos B2 (El Secreto para Sonar Fluido)
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LOGICAL_CONNECTORS_B2.map((conn) => (
                <div
                  key={conn.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                      {conn.category}
                    </span>
                    <button
                      onClick={() => speechService.speak(conn.samuelExampleFr)}
                      className="p-2 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 text-sky-300"
                      title="Escuchar ejemplo"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-base font-extrabold text-white">
                    {conn.fr}
                  </div>
                  <div className="text-xs text-amber-300">🇪🇸 {conn.es}</div>
                  <p className="text-xs text-slate-400 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                    📌 <strong>Regla:</strong> {conn.grammarRule}
                  </p>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                    <p className="text-xs sm:text-sm font-medium text-sky-100">
                      « {conn.samuelExampleFr} »
                    </p>
                    <p className="text-xs text-slate-400">{conn.samuelExampleEs}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section B: Faux-Amis & Spanish/English Traps */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">
                Detector de Falsos Amigos y Trampas (Español / Inglés → Francés)
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FAUX_AMIS_TRAPS.map((trap) => (
                <div
                  key={trap.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3"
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

