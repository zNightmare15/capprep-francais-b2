import React, { useState, useRef } from 'react';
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
} from 'lucide-react';
import { INTERVIEW_QUESTIONS } from '../data/interviewQuestions';
import { speechService, createFrenchRecognizer } from '../utils/speech';

interface InterviewSimulatorModuleProps {
  masteredQuestions: string[];
  onToggleMasteredQuestion: (questionId: string) => void;
}

export const InterviewSimulatorModule: React.FC<
  InterviewSimulatorModuleProps
> = ({ masteredQuestions, onToggleMasteredQuestion }) => {
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(
    INTERVIEW_QUESTIONS[0].id
  );
  const [userTranscript, setUserTranscript] = useState<string>('');
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [showModelAnswer, setShowModelAnswer] = useState<boolean>(true);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognizerRef = useRef<any>(null);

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
          `Nota de micrófono (${err}): Usa Chrome/Edge con permiso de micrófono o escribe/pega tu respuesta abajo.`
        );
        setIsRecording(false);
      },
      onEnd: () => {
        setIsRecording(false);
      },
    });

    if (!recognizer) {
      setMicError(
        'Tu navegador no soporta dictado directo Web Speech API (usa Chrome o Edge), pero puedes escribir tu respuesta en francés aquí abajo y evaluarla igual.'
      );
      return;
    }

    recognizerRef.current = recognizer;
    setIsRecording(true);
    recognizer.start();
  };

  // Evaluate keywords present in user's response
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
      <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 h-fit">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            12 Preguntas Clave ({masteredQuestions.length}/12)
          </span>
          <button
            onClick={handleRandomQuestion}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Pregunta Aleatoria
          </button>
        </div>

        <div className="space-y-1.5 max-h-[620px] overflow-y-auto pr-1">
          {INTERVIEW_QUESTIONS.map((q, idx) => {
            const isSelected = q.id === selectedQuestionId;
            const isMastered = masteredQuestions.includes(q.id);
            return (
              <button
                key={q.id}
                onClick={() => handleSelectQuestion(q.id)}
                className={`w-full text-left p-3 rounded-xl transition-all flex items-start justify-between gap-2 border ${
                  isSelected
                    ? 'bg-sky-600 border-sky-500 text-white shadow-md'
                    : 'bg-slate-950/60 hover:bg-slate-800 border-slate-800/80 text-slate-200'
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
                  <div className="text-xs sm:text-sm font-semibold line-clamp-2">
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

      {/* Right Main Area: Interviewer + Recorder + Model Answer */}
      <div className="lg:col-span-8 space-y-5">
        {/* Recruiter Prompt Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-sky-600 to-indigo-500 flex items-center justify-center font-bold text-white text-sm shadow">
                CM
              </div>
              <div>
                <div className="text-xs font-bold text-sky-400 uppercase tracking-wider">
                  Entrevistadora Capgemini ADC Valencia
                </div>
                <div className="text-sm font-bold text-white">
                  {activeQuestion.category}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => speechService.speak(activeQuestion.questionFr)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-sky-600/20"
              >
                <Volume2 className="w-4 h-4" />
                Escuchar Pregunta en Francés
              </button>
              <button
                onClick={() => onToggleMasteredQuestion(activeQuestion.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                  masteredQuestions.includes(activeQuestion.id)
                    ? 'bg-emerald-600 border-emerald-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-emerald-500/40'
                }`}
              >
                <Check className="w-4 h-4" />
                {masteredQuestions.includes(activeQuestion.id)
                  ? 'Dominada'
                  : 'Marcar Dominada'}
              </button>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
            <p className="text-base sm:text-lg font-extrabold text-white leading-relaxed">
              « {activeQuestion.questionFr} »
            </p>
            <p className="text-xs sm:text-sm text-slate-400">
              🇪🇸 {activeQuestion.questionEs}
            </p>
          </div>

          <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-3.5 text-xs text-amber-200 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong>Qué evalúa aquí el reclutador de Valencia:</strong>{' '}
              {activeQuestion.recruiterIntentEs}
            </div>
          </div>
        </div>

        {/* User Voice / Text Response Practice Area */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Tu Turno: Responde en Francés (Por Voz o Texto)
              </h4>
              <p className="text-xs text-slate-400">
                Pulsa «Hablar por Micrófono» para practicar tu pronunciación o escribe tu respuesta para comprobar cuántas palabras clave B2 incluyes.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleRecording}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isRecording
                    ? 'bg-rose-600 text-white recording-pulse'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20'
                }`}
              >
                {isRecording ? (
                  <>
                    <MicOff className="w-4 h-4" /> Detener Micrófono
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" /> Hablar por Micrófono (FR)
                  </>
                )}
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
            placeholder="Tu respuesta en francés aparecerá aquí al hablar por micrófono, o puedes escribirla directamente para entrenarte..."
            className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 focus:outline-none p-4 text-sm text-white leading-relaxed"
          />

          {/* Live Keyword Detection Bar */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-300">
                Palabras Clave B2 esperadas en tu respuesta:
              </span>
              <span className="font-bold text-emerald-400">
                {matchedKeywords.length} / {activeQuestion.keyWordsFr.length} detectadas ({keywordScore}%)
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeQuestion.keyWordsFr.map((kw, i) => {
                const isHit = normalizedResponse.includes(kw.toLowerCase());
                return (
                  <button
                    key={i}
                    onClick={() => speechService.speak(kw)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                      isHit
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                    title="Haz clic para escuchar cómo se pronuncia"
                  >
                    {isHit ? '✅ ' : '🔊 '}
                    {kw}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Personalized Model Answer B2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
              Respuesta Modelo B2 Personalizada para Samuel Ramírez
            </h4>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowModelAnswer(!showModelAnswer)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300"
              >
                {showModelAnswer ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" /> Ocultar para responder sin mirar
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" /> Mostrar Respuesta Modelo
                  </>
                )}
              </button>
              <button
                onClick={() => speechService.speak(activeQuestion.modelAnswerFr)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Escuchar Respuesta Modelo FR
              </button>
            </div>
          </div>

          {showModelAnswer && (
            <div className="space-y-4">
              <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 space-y-2.5">
                <p className="text-sm sm:text-base font-medium text-white leading-relaxed">
                  « {activeQuestion.modelAnswerFr} »
                </p>
                <p className="text-xs text-slate-400 pt-2 border-t border-slate-800">
                  🇪🇸 {activeQuestion.modelAnswerEs}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
                  <span className="font-bold text-sky-400 block mb-1.5">
                    Conectores B2 usados en esta respuesta:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeQuestion.b2ConnectorsUsed.map((c, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/25"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-rose-950/20 border border-rose-500/25 rounded-xl p-3 text-rose-200">
                  <span className="font-bold text-rose-400 block mb-1">
                    ⚠️ Error típico a evitar:
                  </span>
                  {activeQuestion.trapToAvoidEs}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

