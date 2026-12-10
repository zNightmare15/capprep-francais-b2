import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Mic,
  MicOff,
  Volume2,
  Shuffle,
  CheckCircle2,
  Eye,
  EyeOff,
  Sparkles,
  AlertCircle,
  Check,
  RotateCcw,
  Wand2,
  PhoneCall,
  PhoneIncoming,
  Timer,
  ArrowRight,
  ArrowLeft,
  LifeBuoy,
  BookOpen,
  Flame,
  ShieldCheck,
} from 'lucide-react';
import {
  INTERVIEW_QUESTIONS,
  PHONE_SCREENING_STEPS,
  MORNING_CHECK_A2_BLOCKS,
  A2_WILDCARDS_PHONETIC,
} from '../data/interviewQuestions';
import { speechService, createFrenchRecognizer } from '../utils/speech';

interface InterviewSimulatorModuleProps {
  masteredQuestions: string[];
  onToggleMasteredQuestion: (questionId: string) => void;
  onAddXp: (amount: number, label: string) => void;
}

export const InterviewSimulatorModule: React.FC<
  InterviewSimulatorModuleProps
> = ({ masteredQuestions, onToggleMasteredQuestion, onAddXp }) => {
  const [simMode, setSimMode] = useState<
    'morning-sprint' | 'phone-call' | 'question-bank'
  >('morning-sprint');
  const [masteredA2Blocks, setMasteredA2Blocks] = useState<string[]>([]);
  const [showPhonetics, setShowPhonetics] = useState<boolean>(true);

  // --- Phone Call 5-10 min Simulator State ---
  const [callActive, setCallActive] = useState<boolean>(false);
  const [callStepIdx, setCallStepIdx] = useState<number>(0);
  const [callSecondsLeft, setCallSecondsLeft] = useState<number>(600); // 10 min
  const [hideScriptMode, setHideScriptMode] = useState<boolean>(false);
  const [callCompleted, setCallCompleted] = useState<boolean>(false);
  const [checkedChecklist, setCheckedChecklist] = useState<number[]>([]);

  // --- Full Question Bank State ---
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(
    INTERVIEW_QUESTIONS[0].id
  );
  const [userTranscript, setUserTranscript] = useState<string>('');
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [showModelAnswer, setShowModelAnswer] = useState<boolean>(true);
  const [isRecruiterSpeaking, setIsRecruiterSpeaking] =
    useState<boolean>(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognizerRef = useRef<any>(null);

  useEffect(() => {
    return speechService.subscribe((speaking) => {
      setIsRecruiterSpeaking(speaking);
    });
  }, []);

  useEffect(() => {
    if (!callActive || callCompleted) return;
    if (callSecondsLeft <= 0) {
      setCallActive(false);
      return;
    }
    const timer = setInterval(() => {
      setCallSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [callActive, callCompleted, callSecondsLeft]);

  const currentPhoneStep =
    PHONE_SCREENING_STEPS[callStepIdx] || PHONE_SCREENING_STEPS[0];

  const formatCountdown = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleStartPhoneCall = () => {
    setCallActive(true);
    setCallCompleted(false);
    setCallStepIdx(0);
    setCallSecondsLeft(600);
    setCheckedChecklist([]);
    setUserTranscript('');
    speechService.speak(PHONE_SCREENING_STEPS[0].callerPromptFr);
  };

  const handleNextPhoneStep = () => {
    if (isRecording && recognizerRef.current) {
      recognizerRef.current.stop();
      setIsRecording(false);
    }
    setCheckedChecklist([]);
    setUserTranscript('');
    if (callStepIdx + 1 < PHONE_SCREENING_STEPS.length) {
      const nextIdx = callStepIdx + 1;
      setCallStepIdx(nextIdx);
      speechService.speak(PHONE_SCREENING_STEPS[nextIdx].callerPromptFr);
      onAddXp(15, `Fase ${nextIdx + 1}/5 de llamada superada`);
    } else {
      setCallCompleted(true);
      setCallActive(false);
      onAddXp(75, '¡Llamada Express 5-10 min completada!');
      try {
        confetti({ particleCount: 100, spread: 75, origin: { y: 0.6 } });
      } catch {
        // ignore
      }
    }
  };

  const handlePrevPhoneStep = () => {
    if (callStepIdx > 0) {
      const prevIdx = callStepIdx - 1;
      setCallStepIdx(prevIdx);
      setCheckedChecklist([]);
      speechService.speak(PHONE_SCREENING_STEPS[prevIdx].callerPromptFr);
    }
  };

  const toggleCallCheck = (idx: number) => {
    setCheckedChecklist((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const activeQuestion =
    INTERVIEW_QUESTIONS.find((q) => q.id === selectedQuestionId) ||
    INTERVIEW_QUESTIONS[0];

  const handleSelectQuestion = (id: string) => {
    if (isRecording && recognizerRef.current) {
      recognizerRef.current.stop();
      setIsRecording(false);
    }
    setSelectedQuestionId(id);
    setUserTranscript('');
    setMicError(null);
  };

  const handleRandomQuestion = () => {
    const others = INTERVIEW_QUESTIONS.filter(
      (q) => q.id !== selectedQuestionId
    );
    const randomQ = others[Math.floor(Math.random() * others.length)];
    if (randomQ) {
      handleSelectQuestion(randomQ.id);
      speechService.speak(randomQ.questionFr);
    }
  };

  const handleToggleRecording = () => {
    if (isRecording) {
      if (recognizerRef.current) {
        recognizerRef.current.stop();
      }
      setIsRecording(false);
      return;
    }

    setMicError(null);
    const recognizer = createFrenchRecognizer({
      onResult: (transcript) => {
        setUserTranscript(transcript);
      },
      onError: (err) => {
        setMicError(
          `Aviso de micrófono (${err}): Usa Chrome/Edge con permiso de micrófono o habla en voz alta libremente.`
        );
        setIsRecording(false);
      },
      onEnd: () => {
        setIsRecording(false);
      },
    });

    if (!recognizer) {
      setMicError(
        'Tu navegador no soporta dictado directo Web Speech API (en iPhone Safari usa el teclado con micrófono dictado o practica leyendo en voz alta).'
      );
      return;
    }

    recognizerRef.current = recognizer;
    setIsRecording(true);
    recognizer.start();
  };

  const handleInsertConnector = (phrase: string) => {
    speechService.speak(phrase);
    setUserTranscript((prev) =>
      prev ? `${prev.trim()} ${phrase} ` : `${phrase} `
    );
  };

  const normalizedResponse = userTranscript.toLowerCase();
  const matchedKeywords = activeQuestion.keyWordsFr.filter((kw) =>
    normalizedResponse.includes(kw.toLowerCase())
  );
  const keywordScore = Math.round(
    (matchedKeywords.length / activeQuestion.keyWordsFr.length) * 100
  );

  return (
    <div className="space-y-6">
      {/* Top Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 glass-card p-3 sm:p-4 rounded-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSimMode('morning-sprint')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 ${
              simMode === 'morning-sprint'
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Flame className="w-4 h-4" />
            1. Plan Choque Mañana 10:00 (Fonética + Reasignación)
          </button>
          <button
            onClick={() => setSimMode('phone-call')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 ${
              simMode === 'phone-call'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 shadow-lg shadow-emerald-500/25'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            2. Simulacro Llamada 5–10 min
          </button>
          <button
            onClick={() => setSimMode('question-bank')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              simMode === 'question-bank'
                ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/25'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            3. Banco 12 Preguntas ({masteredQuestions.length}/12)
          </button>
        </div>
      </div>

      {/* MODE 0: MORNING 10:00 AM SPRINT (A2/B1 CHECK + PHONETICS + REASSIGNMENT) */}
      {simMode === 'morning-sprint' && (
        <div className="space-y-6">
          <div className="glass-card rounded-3xl p-5 sm:p-6 border-amber-400/50 bg-gradient-to-r from-amber-950/35 via-slate-900/95 to-orange-950/30 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black">
                  <Flame className="w-3.5 h-3.5" />
                  ESTRATEGIA MAÑANA 10:00 AM • CHECK ORAL + REASIGNACIÓN
                </span>
                <h2 className="text-lg sm:text-2xl font-black text-white mt-2">
                  Los 5 Bloques Exactos para Asegurar tu Plaza Mañana
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowPhonetics(!showPhonetics)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-300 border border-amber-400/30"
                >
                  {showPhonetics
                    ? '🙈 Ocultar Fonética'
                    : '🗣️ Mostrar Guía Fonética'}
                </button>
                <span className="px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-black">
                  Dominados: {masteredA2Blocks.length} /{' '}
                  {MORNING_CHECK_A2_BLOCKS.length}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              💡 <strong>Regla de oro para mañana:</strong> No corras ni intentes fingir un francés perfecto. Habla <strong>despacio y vocalizando</strong>, demuestra tu base técnica (Telemática ETSE-UV, PyTorch, Java, Certificado Capgemini 2025, Inglés nativo) y ten lista la <strong>Frase #5 de Reasignación</strong> por si el proyecto exige B2 puro desde el día 1.
            </p>
          </div>

          <div className="space-y-4">
            {MORNING_CHECK_A2_BLOCKS.map((blk) => {
              const isDone = masteredA2Blocks.includes(blk.id);
              const isReassign = blk.id === 'a2-reassignment';
              return (
                <div
                  key={blk.id}
                  className={`glass-card rounded-3xl p-5 sm:p-6 space-y-4 transition-all ${
                    isReassign
                      ? 'border-2 border-amber-400/60 bg-amber-950/15'
                      : isDone
                      ? 'border-emerald-500/50 bg-emerald-950/10'
                      : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-black border ${
                        isReassign
                          ? 'bg-amber-500/20 text-amber-300 border-amber-400/50'
                          : 'bg-sky-500/15 text-sky-300 border-sky-400/30'
                      }`}
                    >
                      {blk.badgeEs}
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => speechService.speak(blk.questionFr)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Oír Pregunta
                      </button>
                      <button
                        onClick={() => {
                          speechService.speak(blk.answerFr);
                          onAddXp(10, 'Audio de repaso escuchado');
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs font-bold shadow"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Escuchar Tu Respuesta
                      </button>
                      <button
                        onClick={() => {
                          if (!isDone) {
                            setMasteredA2Blocks((prev) => [...prev, blk.id]);
                            onAddXp(25, 'Bloque para mañana dominado');
                            try {
                              confetti({
                                particleCount: 50,
                                spread: 60,
                                origin: { y: 0.65 },
                              });
                            } catch {
                              // ignore
                            }
                          } else {
                            setMasteredA2Blocks((prev) =>
                              prev.filter((id) => id !== blk.id)
                            );
                          }
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black border transition-all ${
                          isDone
                            ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                            : 'bg-slate-900 border-white/15 text-slate-200 hover:border-emerald-400'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {isDone ? 'Dominado' : 'Ya me sale'}
                      </button>
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm font-bold text-slate-300">
                    🎙️ Entrevistador: « {blk.questionFr} »{' '}
                    <span className="text-slate-500 font-normal">
                      ({blk.questionEs})
                    </span>
                  </div>

                  <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-4 space-y-2.5">
                    <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                      « {blk.answerFr} »
                    </p>
                    {showPhonetics && (
                      <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs sm:text-sm font-mono text-amber-200 leading-relaxed">
                        🗣️ <strong>Cómo suena (léelo tal cual en español):</strong>{' '}
                        {blk.phoneticSpanish}
                      </div>
                    )}
                    <p className="text-xs text-slate-400 pt-1">
                      🇪🇸 {blk.answerEs}
                    </p>
                  </div>

                  <div className="text-xs text-emerald-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>
                      <strong>Consejo táctico:</strong> {blk.strategyTipEs}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4 Emergency Wildcards with Spanish Phonetics */}
          <div className="glass-card rounded-3xl p-5 sm:p-6 border-rose-500/30 space-y-4">
            <div className="flex items-center gap-2 text-rose-400 font-extrabold text-sm sm:text-base">
              <LifeBuoy className="w-5 h-5" />
              4 Comodines de Supervivencia (Tenlos delante mañana a las 10:00)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {A2_WILDCARDS_PHONETIC.map((wc, i) => (
                <div
                  key={i}
                  className="bg-slate-950/85 border border-white/10 rounded-2xl p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-amber-300">
                      {wc.titleEs}
                    </span>
                    <button
                      onClick={() => speechService.speak(wc.fr)}
                      className="p-1.5 rounded-lg bg-sky-500/20 text-sky-300"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-sm font-bold text-white">« {wc.fr} »</p>
                  {showPhonetics && (
                    <p className="text-xs font-mono text-amber-200">
                      🗣️ {wc.phonetic}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-400">🇪🇸 {wc.es}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODE 1: 5-10 MIN PHONE SCREENING SIMULATOR */}
      {simMode === 'phone-call' && (
        <div className="space-y-5">
          {/* Incoming Call Header / Status Bar */}
          <div className="glass-card rounded-3xl p-5 sm:p-6 border-emerald-500/35 bg-gradient-to-r from-slate-900/95 via-emerald-950/25 to-slate-900/95">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${
                    callActive
                      ? 'bg-emerald-500 text-slate-950 animate-pulse'
                      : 'bg-gradient-to-br from-emerald-500/20 to-teal-600/20 border border-emerald-400/40 text-emerald-300'
                  }`}
                >
                  {callActive ? (
                    <PhoneCall className="w-7 h-7" />
                  ) : (
                    <PhoneIncoming className="w-7 h-7" />
                  )}
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 block">
                    Simulación Real • Test de Nivel Telefónico (5–10 min)
                  </span>
                  <h2 className="text-lg sm:text-xl font-black text-white">
                    Llamada con Capgemini ADC Valencia (5 Fases Reales)
                  </h2>
                  <p className="text-xs text-slate-300 mt-0.5">
                    En una llamada corta de 5-10 min siempre siguen este orden exacto: Saludo → Pitch → TFG/Proyecto → Motivación/Disponibilidad → Cierre.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-950 border border-white/10">
                  <Timer className="w-4 h-4 text-amber-400" />
                  <span className="font-mono font-black text-base text-white">
                    {formatCountdown(callSecondsLeft)}
                  </span>
                </div>

                {!callActive && !callCompleted ? (
                  <button
                    onClick={handleStartPhoneCall}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm shadow-lg shadow-emerald-500/25 active:scale-95 transition-all"
                  >
                    <PhoneCall className="w-4 h-4" />
                    📞 Contestar Llamada Ahora
                  </button>
                ) : (
                  <button
                    onClick={handleStartPhoneCall}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-white/10"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reiniciar Llamada
                  </button>
                )}
              </div>
            </div>

            {/* 5-Step Progress Stepper */}
            <div className="grid grid-cols-5 gap-2 mt-5 pt-4 border-t border-white/10">
              {PHONE_SCREENING_STEPS.map((st, idx) => {
                const isCurrent = idx === callStepIdx && !callCompleted;
                const isDone = idx < callStepIdx || callCompleted;
                return (
                  <button
                    key={st.stepNumber}
                    onClick={() => {
                      setCallStepIdx(idx);
                      setCallActive(true);
                      setCallCompleted(false);
                      setCheckedChecklist([]);
                      speechService.speak(st.callerPromptFr);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isCurrent
                        ? 'bg-emerald-500/20 border-emerald-400 text-white shadow'
                        : isDone
                        ? 'bg-sky-500/15 border-sky-400/30 text-sky-200'
                        : 'bg-slate-950/60 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-[10px] font-extrabold uppercase">
                      Fase {st.stepNumber}/5
                    </div>
                    <div className="text-[11px] font-bold truncate mt-0.5">
                      {st.timeWindow}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {callCompleted ? (
            <div className="glass-card rounded-3xl p-8 text-center space-y-4 border-emerald-400/50">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-black text-white">
                🎉 ¡Llamada de 5–10 Minutos Completada! (+75 XP)
              </h3>
              <p className="text-sm text-slate-300 max-w-xl mx-auto">
                Si repites esta simulación <strong>2 o 3 veces seguidas</strong> activando el modo <strong>«Ocultar Guion»</strong>, llegarás a la llamada real con reflejos automáticos en francés B2.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setHideScriptMode(true);
                    handleStartPhoneCall();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-black text-sm shadow-lg"
                >
                  🔥 Repetir SIN Chuleta (Modo Real)
                </button>
                <button
                  onClick={handleStartPhoneCall}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm"
                >
                  Repetir Con Ayuda
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left 7 cols: What the Caller Asks + Your Mic/Practice + Your Script */}
              <div className="lg:col-span-7 space-y-5">
                {/* Caller Bubble */}
                <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4 border-sky-500/30">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
                        {currentPhoneStep.timeWindow} •{' '}
                        {currentPhoneStep.stageTitleEs}
                      </span>
                      <div className="text-xs text-slate-400 mt-0.5">
                        Lo que te dirán por teléfono:
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        speechService.speak(currentPhoneStep.callerPromptFr)
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs font-bold shadow"
                    >
                      <Volume2
                        className={`w-4 h-4 ${
                          isRecruiterSpeaking ? 'animate-bounce' : ''
                        }`}
                      />
                      Escuchar al Reclutador
                    </button>
                  </div>

                  <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-4 space-y-2">
                    <p className="text-base sm:text-lg font-extrabold text-white leading-relaxed">
                      « {currentPhoneStep.callerPromptFr} »
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400">
                      🇪🇸 {currentPhoneStep.callerPromptEs}
                    </p>
                  </div>

                  {/* Mic & Voice Check */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      onClick={handleToggleRecording}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        isRecording
                          ? 'bg-rose-600 text-white recording-pulse'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow'
                      }`}
                    >
                      {isRecording ? (
                        <>
                          <MicOff className="w-4 h-4" /> Parar Micrófono
                        </>
                      ) : (
                        <>
                          <Mic className="w-4 h-4" /> Practicar Respondiendo con Voz
                        </>
                      )}
                    </button>

                    <span className="text-xs text-slate-400">
                      Duración ideal de tu respuesta: ~{currentPhoneStep.targetSeconds}s
                    </span>
                  </div>

                  {micError && (
                    <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200">
                      {micError}
                    </div>
                  )}

                  {userTranscript && (
                    <div className="p-3.5 rounded-2xl bg-slate-950 border border-emerald-500/30 text-xs sm:text-sm text-emerald-100">
                      <span className="text-[11px] font-bold text-emerald-400 block mb-1">
                        Tu transcripción en vivo:
                      </span>
                      {userTranscript}
                    </div>
                  )}
                </div>

                {/* Samuel's Guided Script / Teleprompter */}
                <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4 border-emerald-500/30">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm sm:text-base font-extrabold text-emerald-400">
                      Tu Respuesta Recomendada (Guion B2 para Samuel)
                    </h4>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setHideScriptMode(!hideScriptMode)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
                      >
                        {hideScriptMode ? (
                          <>
                            <Eye className="w-3.5 h-3.5" /> Mostrar Guion
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" /> Ocultar Guion (Modo Examen)
                          </>
                        )}
                      </button>
                      <button
                        onClick={() =>
                          speechService.speak(currentPhoneStep.samuelScriptFr)
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Oír Modelo FR
                      </button>
                    </div>
                  </div>

                  {!hideScriptMode ? (
                    <div className="bg-slate-950/90 border border-emerald-500/30 rounded-2xl p-4 space-y-2.5">
                      <p className="text-sm sm:text-base font-semibold text-white leading-relaxed">
                        « {currentPhoneStep.samuelScriptFr} »
                      </p>
                      <p className="text-xs text-slate-400 pt-2 border-t border-white/10">
                        🇪🇸 {currentPhoneStep.samuelScriptEs}
                      </p>
                    </div>
                  ) : (
                    <div className="p-6 rounded-2xl border-2 border-dashed border-slate-700 text-center space-y-2">
                      <p className="text-sm font-bold text-slate-300">
                        🎙️ Modo Examen Activado: Intenta responder en voz alta usando solo los 3 puntos clave de la derecha.
                      </p>
                      <button
                        onClick={() => setHideScriptMode(false)}
                        className="text-xs font-bold text-sky-400 hover:underline"
                      >
                        Revelar guion si te quedas en blanco
                      </button>
                    </div>
                  )}

                  {/* Step Navigation */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <button
                      onClick={handlePrevPhoneStep}
                      disabled={callStepIdx === 0}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-bold text-slate-200"
                    >
                      <ArrowLeft className="w-4 h-4" /> Fase Anterior
                    </button>
                    <button
                      onClick={handleNextPhoneStep}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg"
                    >
                      {callStepIdx + 1 < PHONE_SCREENING_STEPS.length
                        ? 'Siguiente Fase de la Llamada'
                        : 'Finalizar Llamada (+75 XP)'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 5 cols: Checklist + Emergency Phone Lifeline */}
              <div className="lg:col-span-5 space-y-5">
                <div className="glass-card rounded-3xl p-5 space-y-3">
                  <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Qué debes incluir en esta fase (Checklist):
                  </h4>
                  <div className="space-y-2">
                    {currentPhoneStep.checklistEs.map((item, idx) => {
                      const isChecked = checkedChecklist.includes(idx);
                      return (
                        <button
                          key={idx}
                          onClick={() => toggleCallCheck(idx)}
                          className={`w-full text-left p-3 rounded-xl border text-xs font-semibold flex items-start gap-2.5 transition-all ${
                            isChecked
                              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                              : 'bg-slate-950/70 border-white/10 text-slate-200 hover:border-sky-400/40'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                              isChecked
                                ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                                : 'border-slate-600'
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3" />}
                          </span>
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Emergency Phone Lifeline Card */}
                <div className="glass-card rounded-3xl p-5 space-y-3 border-rose-500/30 bg-rose-950/10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                      <LifeBuoy className="w-4 h-4" />
                      Comodín de Emergencia por Teléfono
                    </span>
                    <button
                      onClick={() =>
                        speechService.speak(currentPhoneStep.emergencyLineFr)
                      }
                      className="p-2 rounded-lg bg-rose-500/20 text-rose-300"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-300">
                    Si por teléfono no oyes bien o te bloqueas en esta fase, suelta esta frase tal cual:
                  </p>
                  <p className="text-sm font-bold text-white bg-slate-950/90 p-3.5 rounded-xl border border-rose-500/30">
                    « {currentPhoneStep.emergencyLineFr} »
                  </p>
                  <p className="text-xs text-slate-400">
                    🇪🇸 {currentPhoneStep.emergencyLineEs}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: FULL 12-QUESTION BANK */}
      {simMode === 'question-bank' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar: Question Bank */}
          <div className="lg:col-span-4 glass-card rounded-3xl p-4 space-y-3 h-fit">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
              <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
                12 Preguntas Clave ({masteredQuestions.length}/12)
              </span>
              <button
                onClick={handleRandomQuestion}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs font-bold shadow"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Aleatoria
              </button>
            </div>

            <div className="space-y-1.5 max-h-[640px] overflow-y-auto pr-1">
              {INTERVIEW_QUESTIONS.map((q, idx) => {
                const isSelected = q.id === selectedQuestionId;
                const isMastered = masteredQuestions.includes(q.id);
                return (
                  <button
                    key={q.id}
                    onClick={() => handleSelectQuestion(q.id)}
                    className={`w-full text-left p-3 rounded-2xl transition-all flex items-start justify-between gap-2 border ${
                      isSelected
                        ? 'bg-gradient-to-r from-sky-600 to-indigo-600 border-sky-400 text-white shadow-lg'
                        : 'bg-slate-950/60 hover:bg-slate-800/80 border-white/10 text-slate-200'
                    }`}
                  >
                    <div className="space-y-1">
                      <div
                        className={`text-[11px] font-bold ${
                          isSelected ? 'text-sky-200' : 'text-sky-400'
                        }`}
                      >
                        Pregunta #{idx + 1} • {q.category.split('.')[1]}
                      </div>
                      <div className="text-xs sm:text-sm font-bold line-clamp-2">
                        {q.questionFr}
                      </div>
                    </div>
                    {isMastered && (
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-1 ${
                          isSelected ? 'text-white' : 'text-emerald-400'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Main Area: Virtual Interview Room */}
          <div className="lg:col-span-8 space-y-5">
            {/* Recruiter Video-Call Style Card */}
            <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4 border-sky-500/30">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="relative">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center font-black text-white text-base shadow-lg ${
                        isRecruiterSpeaking
                          ? 'ring-4 ring-sky-400/50 animate-pulse'
                          : ''
                      }`}
                    >
                      CM
                    </div>
                    <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-950" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-sky-400 uppercase tracking-wider flex items-center gap-2">
                      Camille Moreau • Recruteuse Capgemini ADC Valence
                    </div>
                    <div className="text-sm font-bold text-white">
                      {activeQuestion.category}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      speechService.speak(activeQuestion.questionFr);
                      onAddXp(5, 'Pregunta escuchada');
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-sky-600/20"
                  >
                    <Volume2 className="w-4 h-4" />
                    Escuchar Pregunta
                  </button>
                  <button
                    onClick={() => {
                      if (!masteredQuestions.includes(activeQuestion.id)) {
                        onAddXp(35, 'Pregunta de entrevista dominada');
                        try {
                          confetti({
                            particleCount: 55,
                            spread: 60,
                            origin: { y: 0.6 },
                          });
                        } catch {
                          // ignore
                        }
                      }
                      onToggleMasteredQuestion(activeQuestion.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                      masteredQuestions.includes(activeQuestion.id)
                        ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-600/20'
                        : 'bg-slate-800 border-white/15 text-slate-300 hover:border-emerald-500/40'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    {masteredQuestions.includes(activeQuestion.id)
                      ? 'Dominada (+35 XP)'
                      : 'Marcar Dominada'}
                  </button>
                </div>
              </div>

              <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-4 space-y-2">
                <p className="text-base sm:text-lg font-extrabold text-white leading-relaxed">
                  « {activeQuestion.questionFr} »
                </p>
                <p className="text-xs sm:text-sm text-slate-400">
                  🇪🇸 {activeQuestion.questionEs}
                </p>
              </div>

              <div className="bg-amber-950/20 border border-amber-500/30 rounded-2xl p-3.5 text-xs text-amber-200 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong>Objetivo del reclutador en Valencia:</strong>{' '}
                  {activeQuestion.recruiterIntentEs}
                </div>
              </div>
            </div>

            {/* User Voice / Text Response Practice Area */}
            <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm sm:text-base font-extrabold text-white">
                    Tu Respuesta en Vivo (Habla por Micrófono o Construye tu Respuesta)
                  </h4>
                  <p className="text-xs text-slate-400">
                    Haz clic en los conectores o palabras clave de abajo para inyectarlos y ver subir tu medidor B2 en tiempo real.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleToggleRecording}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      isRecording
                        ? 'bg-rose-600 text-white recording-pulse'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20'
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <MicOff className="w-4 h-4" /> Detener Micrófono
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4" /> Hablar en Francés (Mic)
                      </>
                    )}
                  </button>
                  <button
                    onClick={() =>
                      userTranscript.trim() && speechService.speak(userTranscript)
                    }
                    disabled={!userTranscript.trim()}
                    className="px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1"
                    title="Escuchar lo que has escrito/dicho"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Oír Mi Respuesta
                  </button>
                  <button
                    onClick={() => setUserTranscript('')}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                    title="Limpiar respuesta"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive B2 Connector & Starter Chips */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-sky-400 flex items-center gap-1 mr-1">
                  <Wand2 className="w-3.5 h-3.5" /> Insertar conector B2:
                </span>
                {activeQuestion.b2ConnectorsUsed.map((conn, i) => (
                  <button
                    key={i}
                    onClick={() => handleInsertConnector(conn)}
                    className="px-2.5 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 border border-sky-400/30 text-sky-200 text-xs font-bold transition-all"
                  >
                    + {conn}
                  </button>
                ))}
              </div>

              {micError && (
                <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{micError}</span>
                </div>
              )}

              <textarea
                value={userTranscript}
                onChange={(e) => setUserTranscript(e.target.value)}
                rows={4}
                placeholder="Habla por el micrófono en francés o haz clic en las palabras clave de abajo para construir tu respuesta..."
                className="w-full rounded-2xl bg-slate-950/90 border border-white/10 focus:border-sky-400 focus:outline-none p-4 text-base text-white leading-relaxed"
              />

              {/* Live Keyword Detection Bar */}
              <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-300">
                    Radar de Palabras Clave B2 (haz clic en cualquiera para oírla e insertarla):
                  </span>
                  <span className="font-black text-emerald-400">
                    {matchedKeywords.length} / {activeQuestion.keyWordsFr.length}{' '}
                    detectadas ({keywordScore}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300"
                    style={{ width: `${keywordScore}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeQuestion.keyWordsFr.map((kw, i) => {
                    const isHit = normalizedResponse.includes(kw.toLowerCase());
                    return (
                      <button
                        key={i}
                        onClick={() => handleInsertConnector(kw)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                          isHit
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow'
                            : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white hover:border-sky-400'
                        }`}
                      >
                        {isHit ? '✅ ' : '+ 🔊 '}
                        {kw}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Personalized Model Answer B2 */}
            <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="text-sm sm:text-base font-extrabold text-emerald-400 flex items-center gap-2">
                  Respuesta Modelo B2 Personalizada para Samuel Ramírez
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowModelAnswer(!showModelAnswer)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300"
                  >
                    {showModelAnswer ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" /> Ocultar Respuesta
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" /> Ver Respuesta Modelo
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      speechService.speak(activeQuestion.modelAnswerFr);
                      onAddXp(10, 'Respuesta modelo practicada');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold shadow-lg"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Escuchar Respuesta Modelo FR
                  </button>
                </div>
              </div>

              {showModelAnswer && (
                <div className="space-y-4">
                  <div className="bg-slate-950/90 border border-emerald-500/30 rounded-2xl p-4 space-y-2.5">
                    <p className="text-sm sm:text-base font-semibold text-white leading-relaxed">
                      « {activeQuestion.modelAnswerFr} »
                    </p>
                    <p className="text-xs text-slate-400 pt-2 border-t border-white/10">
                      🇪🇸 {activeQuestion.modelAnswerEs}
                    </p>
                  </div>

                  <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 text-xs text-rose-200">
                    <strong className="text-rose-400">
                      ⚠️ Error típico a evitar en esta pregunta:
                    </strong>{' '}
                    {activeQuestion.trapToAvoidEs}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
