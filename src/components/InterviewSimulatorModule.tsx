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
} from 'lucide-react';
import { INTERVIEW_QUESTIONS } from '../data/interviewQuestions';
import { speechService, createFrenchRecognizer } from '../utils/speech';

interface InterviewSimulatorModuleProps {
  masteredQuestions: string[];
  onToggleMasteredQuestion: (questionId: string) => void;
  onAddXp: (amount: number, label: string) => void;
}

export const InterviewSimulatorModule: React.FC<
  InterviewSimulatorModuleProps
> = ({ masteredQuestions, onToggleMasteredQuestion, onAddXp }) => {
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
          `Aviso de micrófono (${err}): Usa Chrome/Edge con permiso de micrófono o escribe/construye tu respuesta abajo.`
        );
        setIsRecording(false);
      },
      onEnd: () => {
        setIsRecording(false);
      },
    });

    if (!recognizer) {
      setMicError(
        'Tu navegador no soporta dictado directo Web Speech API (usa Chrome o Edge), pero puedes construir tu respuesta abajo y evaluarla igual.'
      );
      return;
    }

    recognizerRef.current = recognizer;
    setIsRecording(true);
    recognizer.start();
  };

  const handleInsertConnector = (phrase: string) => {
    speechService.speak(phrase);
    setUserTranscript((prev) => (prev ? `${prev.trim()} ${phrase} ` : `${phrase} `));
  };

  const normalizedResponse = userTranscript.toLowerCase();
  const matchedKeywords = activeQuestion.keyWordsFr.filter((kw) =>
    normalizedResponse.includes(kw.toLowerCase())
  );
  const keywordScore = Math.round(
    (matchedKeywords.length / activeQuestion.keyWordsFr.length) * 100
  );

  return (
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
                    isRecruiterSpeaking ? 'ring-4 ring-sky-400/50 animate-pulse' : ''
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
  );
};
