import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Terminal,
  Play,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Eye,
  RotateCcw,
  Volume2,
  Code2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import {
  DATACAMP_EXERCISES,
  DataCampExercise,
} from '../data/datacampExercises';
import { speechService } from '../utils/speech';

interface DataCampModuleProps {
  onAddXp: (amount: number, label: string) => void;
}

interface TestRunResult {
  blankId: string;
  number: number;
  passed: boolean;
  userVal: string;
  message: string;
}

export const DataCampModule: React.FC<DataCampModuleProps> = ({ onAddXp }) => {
  const [activeExIdx, setActiveExIdx] = useState<number>(0);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [focusedBlankId, setFocusedBlankId] = useState<string>('b1');
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [revealedHints, setRevealedHints] = useState<string[]>([]);
  const [testResults, setTestResults] = useState<TestRunResult[] | null>(null);
  const [allPassed, setAllPassed] = useState<boolean>(false);

  const exercise: DataCampExercise =
    DATACAMP_EXERCISES[activeExIdx] || DATACAMP_EXERCISES[0];

  const handleSelectExercise = (idx: number) => {
    setActiveExIdx(idx);
    setInputs({});
    setFocusedBlankId('b1');
    setRevealedHints([]);
    setTestResults(null);
    setAllPassed(false);
  };

  const handleInputChange = (blankId: string, val: string) => {
    setInputs((prev) => ({ ...prev, [blankId]: val }));
    if (testResults) {
      setTestResults(null);
      setAllPassed(false);
    }
  };

  const handleChipSelect = (blankId: string, val: string) => {
    speechService.speak(val);
    setInputs((prev) => ({ ...prev, [blankId]: val }));
    setFocusedBlankId(blankId);
    if (testResults) {
      setTestResults(null);
      setAllPassed(false);
    }
  };

  const handleToggleHint = (blankId: string) => {
    if (revealedHints.includes(blankId)) {
      setRevealedHints(revealedHints.filter((id) => id !== blankId));
    } else {
      setRevealedHints([...revealedHints, blankId]);
    }
  };

  const handleRunTests = () => {
    const results: TestRunResult[] = exercise.blanks.map((b) => {
      const raw = (inputs[b.id] || '').trim();
      const normalized = raw.toLowerCase().replace(/’/g, "'");
      const isOk = b.acceptedAnswers.some(
        (ans) => ans.toLowerCase() === normalized
      );
      return {
        blankId: b.id,
        number: b.number,
        passed: isOk,
        userVal: raw || '(vacío)',
        message: isOk
          ? `PASS [Hueco #${b.number}]: "${b.displayAnswer}" compilado correctamente.`
          : `SyntaxError B2 [Hueco #${b.number}]: Escribiste "${
              raw || 'vacío'
            }". ${b.errorFeedbackEs}`,
      };
    });

    setTestResults(results);
    const passedEveryBlank = results.every((r) => r.passed);
    setAllPassed(passedEveryBlank);

    if (passedEveryBlank) {
      if (!completedIds.includes(exercise.id)) {
        setCompletedIds((prev) => [...prev, exercise.id]);
        onAddXp(exercise.xpReward, `DataCamp ${exercise.fileName} superado`);
      }
      speechService.speak(exercise.compiledFullAudioFr);
      try {
        confetti({ particleCount: 85, spread: 70, origin: { y: 0.6 } });
      } catch {
        // ignore
      }
    }
  };

  const handleShowSolution = () => {
    const filled: Record<string, string> = {};
    exercise.blanks.forEach((b) => {
      filled[b.id] = b.displayAnswer;
    });
    setInputs(filled);
    setTestResults(null);
    setAllPassed(false);
  };

  const handleReset = () => {
    setInputs({});
    setTestResults(null);
    setAllPassed(false);
    setFocusedBlankId('b1');
  };

  // Helper to render a line of French code containing {{b1}}, {{b2}}, etc.
  const renderLineWithBlanks = (lineText: string) => {
    const parts = lineText.split(/(\{\{b\d+\}\})/g);
    return parts.map((part, idx) => {
      const match = part.match(/^\{\{(b\d+)\}\}$/);
      if (!match) {
        return <span key={idx}>{part}</span>;
      }
      const blankId = match[1];
      const blankObj = exercise.blanks.find((b) => b.id === blankId);
      if (!blankObj) return null;

      const val = inputs[blankId] || '';
      const isFocused = focusedBlankId === blankId;
      const resultForBlank = testResults?.find((r) => r.blankId === blankId);

      let borderClass = 'border-sky-400/60 bg-sky-950/60 text-sky-200';
      if (resultForBlank) {
        borderClass = resultForBlank.passed
          ? 'border-emerald-400 bg-emerald-950/70 text-emerald-200 font-extrabold'
          : 'border-rose-400 bg-rose-950/70 text-rose-200';
      } else if (isFocused) {
        borderClass =
          'border-amber-400 bg-amber-950/50 text-amber-200 ring-2 ring-amber-400/30';
      }

      return (
        <span key={idx} className="inline-flex items-center mx-1 my-0.5">
          <span className="text-[10px] font-mono font-black px-1.5 py-1 rounded-l-lg bg-slate-800 text-slate-300 border border-r-0 border-white/15">
            #{blankObj.number}
          </span>
          <input
            type="text"
            value={val}
            onFocus={() => setFocusedBlankId(blankId)}
            onChange={(e) => handleInputChange(blankId, e.target.value)}
            placeholder={`hueco_${blankObj.number}`}
            style={{
              width: `${Math.max(
                11,
                Math.min(26, (val.length || blankObj.displayAnswer.length) + 3)
              )}ch`,
            }}
            className={`px-2 py-0.5 rounded-r-lg border font-mono text-base sm:text-sm focus:outline-none transition-all ${borderClass}`}
          />
        </span>
      );
    });
  };

  return (
    <div className="space-y-5">
      {/* Top DataCamp Course Track Header */}
      <div className="glass-card rounded-3xl p-4 sm:p-5 border-emerald-500/30 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 font-black">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 block">
                Interactive Career Track • Estilo DataCamp
              </span>
              <h2 className="text-base sm:text-lg font-black text-white">
                Programa tu Francés B2 como si fuera Código (Scripts de Entrevista)
              </h2>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold">
            Labs Superados: {completedIds.length} / {DATACAMP_EXERCISES.length}
          </span>
        </div>

        {/* Lab Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {DATACAMP_EXERCISES.map((ex, idx) => {
            const isActive = idx === activeExIdx;
            const isDone = completedIds.includes(ex.id);
            return (
              <button
                key={ex.id}
                onClick={() => handleSelectExercise(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-2 border transition-all active:scale-95 ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-black border-emerald-300 shadow-lg'
                    : isDone
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                    : 'bg-slate-900/80 border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>
                  Lab {ex.chapterNumber}: {ex.fileName}
                </span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main DataCamp Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LEFT PANE: Theory + Step-by-Step Instructions */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-5 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
                {exercise.titleEs} (+{exercise.xpReward} XP)
              </span>
              <h3 className="text-base sm:text-lg font-black text-white mt-1">
                📖 {exercise.theoryTitleEs}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                {exercise.theorySummaryEs}
              </p>
            </div>

            {/* Syntax Formula Box */}
            <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-sky-500/30 font-mono text-xs text-sky-300">
              <span className="text-[10px] font-sans font-extrabold uppercase text-slate-400 block mb-1">
                Fórmula Sintáctica B2:
              </span>
              {exercise.theoryFormulaFr}
            </div>

            {/* Step-by-step Instructions with 1-Tap Chips */}
            <div className="space-y-3 pt-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Instrucciones (Escribe en el editor o toca una opción):
              </div>

              <div className="space-y-2.5">
                {exercise.blanks.map((b) => {
                  const isFocused = focusedBlankId === b.id;
                  const currentVal = inputs[b.id] || '';
                  const res = testResults?.find((r) => r.blankId === b.id);
                  const showHint = revealedHints.includes(b.id);

                  return (
                    <div
                      key={b.id}
                      onClick={() => setFocusedBlankId(b.id)}
                      className={`cursor-pointer p-3.5 rounded-2xl border transition-all space-y-2 ${
                        isFocused
                          ? 'bg-slate-900/95 border-amber-400/60 shadow-md'
                          : 'bg-slate-950/60 border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-bold text-slate-100 leading-snug">
                          <span className="inline-block px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[11px] mr-1.5">
                            Hueco #{b.number}
                          </span>
                          {b.instructionEs}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleHint(b.id);
                          }}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 shrink-0"
                          title="Pedir pista DataCamp"
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* 1-Tap Chips for iPhone & Quick Selection */}
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {b.chipOptions.map((chip) => {
                          const isPicked =
                            currentVal.toLowerCase() === chip.toLowerCase();
                          return (
                            <button
                              key={chip}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleChipSelect(b.id, chip);
                              }}
                              className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border transition-all active:scale-95 ${
                                isPicked
                                  ? 'bg-emerald-500 text-slate-950 border-emerald-300 shadow'
                                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-white/10'
                              }`}
                            >
                              {chip}
                            </button>
                          );
                        })}
                      </div>

                      {showHint && (
                        <div className="text-[11px] text-amber-200 bg-amber-950/35 border border-amber-500/30 p-2 rounded-xl">
                          💡 <strong>Pista:</strong> {b.hintEs}
                        </div>
                      )}

                      {res && !res.passed && (
                        <div className="text-[11px] text-rose-300 flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{b.errorFeedbackEs}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANE: DataCamp Code Editor + Test Console */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Code Editor Window */}
          <div className="glass-card rounded-3xl overflow-hidden border border-white/15 flex flex-col">
            {/* IDE Top Bar */}
            <div className="bg-slate-950 px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-xs font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-2.5 py-0.5 rounded-md">
                  {exercise.fileName}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShowSolution}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-300"
                >
                  <Eye className="w-3.5 h-3.5" /> Solución
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
            </div>

            {/* Code Lines Area */}
            <div className="p-4 sm:p-6 bg-[#070b18] font-mono text-xs sm:text-sm space-y-5 overflow-x-auto">
              <div className="text-emerald-400/80 font-bold">
                {exercise.codeCommentHeader}
              </div>

              {exercise.scriptLines.map((line) => (
                <div key={line.lineNumber} className="space-y-1.5">
                  {line.commentEs && (
                    <div className="text-slate-500 text-xs pl-7">
                      {line.commentEs}
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <span className="text-slate-600 select-none w-4 text-right font-bold pt-1">
                      {line.lineNumber}
                    </span>
                    <div className="flex-1 text-slate-100 leading-8">
                      {renderLineWithBlanks(line.contentFr)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Editor Action Bar (Run Script + Audio) */}
            <div className="bg-slate-950/90 px-4 sm:px-6 py-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => speechService.speak(exercise.compiledFullAudioFr)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold"
              >
                <Volume2 className="w-4 h-4" />
                Escuchar Script Compilado FR
              </button>

              <button
                type="button"
                onClick={handleRunTests}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/25 active:scale-95 transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                Ejecutar & Validar Script B2
              </button>
            </div>
          </div>

          {/* Bottom Console Output Window */}
          <div className="glass-card rounded-3xl p-5 border border-white/15 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                Consola de Salida & Unit Tests B2
              </span>
              {testResults && (
                <span
                  className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
                    allPassed
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                  }`}
                >
                  {testResults.filter((r) => r.passed).length} /{' '}
                  {testResults.length} Tests Passed
                </span>
              )}
            </div>

            {!testResults ? (
              <div className="font-mono text-xs text-slate-500 py-4">
                &gt; Completa los huecos #1 a #{exercise.blanks.length} y pulsa
                «Ejecutar &amp; Validar Script B2» para compilar tu respuesta...
              </div>
            ) : (
              <div className="space-y-2 font-mono text-xs">
                {testResults.map((res) => (
                  <div
                    key={res.blankId}
                    className={`p-2.5 rounded-xl border flex items-start gap-2 ${
                      res.passed
                        ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200'
                        : 'bg-rose-950/35 border-rose-500/40 text-rose-200'
                    }`}
                  >
                    {res.passed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <span>{res.message}</span>
                  </div>
                ))}

                {allPassed && (
                  <div className="mt-3 p-4 rounded-2xl bg-gradient-to-r from-emerald-950/70 to-sky-950/70 border border-emerald-400/50 font-sans flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-black text-white">
                        🎉 ¡Compilación B2 Perfecta! (+{exercise.xpReward} XP)
                      </div>
                      <p className="text-xs text-slate-300 mt-0.5">
                        « {exercise.compiledFullAudioFr} »
                      </p>
                    </div>
                    {activeExIdx + 1 < DATACAMP_EXERCISES.length && (
                      <button
                        type="button"
                        onClick={() => handleSelectExercise(activeExIdx + 1)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs shrink-0"
                      >
                        Siguiente Lab DataCamp <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

