import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  FileEdit,
  CheckCircle2,
  XCircle,
  Volume2,
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  Mail,
  ListChecks,
  HelpCircle,
  Wand2,
} from 'lucide-react';
import {
  EMAIL_MASTER_TEMPLATE_BLOCKS,
  WRITTEN_TEST_SCENARIOS,
  WRITTEN_QCM_QUESTIONS,
} from '../data/writtenTestContent';
import { speechService } from '../utils/speech';

interface WrittenTestModuleProps {
  onAddXp: (amount: number, label: string) => void;
}

export const WrittenTestModule: React.FC<WrittenTestModuleProps> = ({
  onAddXp,
}) => {
  const [subTab, setSubTab] = useState<'simulator' | 'template' | 'qcm'>(
    'simulator'
  );
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    WRITTEN_TEST_SCENARIOS[0].id
  );
  const [draftText, setDraftText] = useState<string>('');
  const [showModel, setShowModel] = useState<boolean>(true);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  // QCM State
  const [qcmIdx, setQcmIdx] = useState<number>(0);
  const [qcmSelected, setQcmSelected] = useState<string | null>(null);
  const [qcmScore, setQcmScore] = useState<number>(0);

  const activeScenario =
    WRITTEN_TEST_SCENARIOS.find((s) => s.id === selectedScenarioId) ||
    WRITTEN_TEST_SCENARIOS[0];

  const wordCount = draftText
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;

  const lowerDraft = draftText.toLowerCase();
  const checklistStatus = activeScenario.requiredChecklist.map((item) => {
    const passed = item.patterns.some((pat) =>
      lowerDraft.includes(pat.toLowerCase())
    );
    return { ...item, passed };
  });

  const passedCount = checklistStatus.filter((c) => c.passed).length;

  const handleInsertPhrase = (phrase: string) => {
    setDraftText((prev) => {
      if (!prev.trim()) return phrase + ' ';
      const needsNewline =
        phrase.startsWith('Bonjour') ||
        phrase.startsWith('Tout d’abord') ||
        phrase.startsWith('Cependant') ||
        phrase.startsWith('Par conséquent') ||
        phrase.startsWith('Je reste') ||
        phrase.startsWith('Bien cordialement');
      return needsNewline
        ? `${prev.trim()}\n\n${phrase} `
        : `${prev.trim()} ${phrase} `;
    });
    onAddXp(5, 'Fórmula escrita insertada');
  };

  const handleInsertAccent = (ch: string) => {
    setDraftText((prev) => prev + ch);
  };

  const handleCopyModel = () => {
    navigator.clipboard?.writeText(activeScenario.modelAnswerFr);
    setCopiedNotice(true);
    onAddXp(15, 'Modelo escrito estudiado');
    setTimeout(() => setCopiedNotice(false), 2000);
  };

  const currentQcm = WRITTEN_QCM_QUESTIONS[qcmIdx];

  const handleQcmPick = (opt: string) => {
    if (qcmSelected !== null) return;
    setQcmSelected(opt);
    const isCorrect = opt === currentQcm.correctAnswer;
    if (isCorrect) {
      setQcmScore((s) => s + 1);
      onAddXp(20, 'Acierto en Test Escrito B2');
      try {
        confetti({ particleCount: 45, spread: 60, origin: { y: 0.7 } });
      } catch {
        // ignore
      }
    }
    speechService.speak(
      currentQcm.sentenceFr.replace('______', currentQcm.correctAnswer)
    );
  };

  return (
    <div className="space-y-6">
      {/* Intro Banner Explaining Capgemini's Written Test Structure */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 border-sky-500/30 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-extrabold">
            <FileEdit className="w-3.5 h-3.5" />
            Cómo se estructura la Prueba Escrita B2 de Capgemini
          </span>
          <span className="text-xs text-slate-400">
            Duración habitual: 15 - 25 minutos
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
          En los procesos de selección del <strong>Agile Delivery Center de Valencia</strong>, la prueba escrita de francés suele tener <strong>uno o dos de estos bloques</strong>:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-3.5 space-y-1">
            <div className="font-extrabold text-sky-400">
              1. E-mail Profesional Agile (80-120 palabras)
            </div>
            <p className="text-slate-300">
              Escribir un correo a tu jefe de proyecto o cliente informando del avance de una tarea, reportando un bloqueo técnico o confirmando una entrega.
            </p>
          </div>
          <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-3.5 space-y-1">
            <div className="font-extrabold text-emerald-400">
              2. Pregunta Abierta (100-130 palabras)
            </div>
            <p className="text-slate-300">
              Explicar por escrito un proyecto técnico que hayas hecho (tu TFG en PyTorch) o por qué quieres hacer tus prácticas en Capgemini.
            </p>
          </div>
          <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-3.5 space-y-1">
            <div className="font-extrabold text-amber-400">
              3. Test QCM Gramática & Correo
            </div>
            <p className="text-slate-300">
              Frases con huecos sobre fórmulas de correo (<em>Suite à, ci-joint</em>), subjuntivo, condicional y pronombres (<em>dont, où</em>).
            </p>
          </div>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center gap-2 glass-card p-3 sm:p-4 rounded-2xl">
        <button
          onClick={() => setSubTab('simulator')}
          className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${
            subTab === 'simulator'
              ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <FileEdit className="w-4 h-4" />
          1. Simulador de Redacción (4 Casos Reales)
        </button>
        <button
          onClick={() => setSubTab('template')}
          className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${
            subTab === 'template'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Mail className="w-4 h-4" />
          2. Plantilla Maestra de E-mail (5 Pasos)
        </button>
        <button
          onClick={() => setSubTab('qcm')}
          className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${
            subTab === 'qcm'
              ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <ListChecks className="w-4 h-4" />
          3. Test Escrito QCM Corporativo
        </button>
      </div>

      {/* SUBTAB 1: WRITTEN SIMULATOR */}
      {subTab === 'simulator' && (
        <div className="space-y-6">
          {/* Scenario Selector Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {WRITTEN_TEST_SCENARIOS.map((sc) => {
              const isSelected = sc.id === selectedScenarioId;
              return (
                <button
                  key={sc.id}
                  onClick={() => {
                    setSelectedScenarioId(sc.id);
                    setDraftText('');
                  }}
                  className={`text-left p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-sky-600/30 to-indigo-600/30 border-sky-400 text-white shadow-lg'
                      : 'bg-slate-900/70 border-white/10 text-slate-300 hover:border-white/25'
                  }`}
                >
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400 block">
                    {sc.type} • Meta: ~{sc.targetWordCount} palabras
                  </span>
                  <span className="text-xs sm:text-sm font-bold mt-1 block">
                    {sc.titleEs}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Prompt + Editor + Rubric Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 7 cols: Prompt & Interactive Editor */}
            <div className="lg:col-span-7 glass-card rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="space-y-2 border-b border-white/10 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                    Enunciado del Examen Escrito:
                  </span>
                  <button
                    onClick={() =>
                      speechService.speak(activeScenario.scenarioPromptFr)
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-300 text-xs font-bold"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Oír Enunciado
                  </button>
                </div>
                <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                  « {activeScenario.scenarioPromptFr} »
                </p>
                <p className="text-xs text-slate-400">
                  🇪🇸 {activeScenario.scenarioPromptEs}
                </p>
              </div>

              {/* 1-Tap Formal Phrases Bar */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                  <Wand2 className="w-3.5 h-3.5" />
                  Toca para insertar bloques formales B2 en tu texto:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeScenario.quickInsertPhrases.map((phrase, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleInsertPhrase(phrase)}
                      className="text-left px-2.5 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/30 active:scale-95 border border-sky-400/30 text-sky-200 text-xs font-semibold transition-all"
                    >
                      + {phrase}
                    </button>
                  ))}
                </div>
              </div>

              {/* French Accents Helper Bar */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-xs text-slate-400 mr-1">Acentos:</span>
                {["'", 'é', 'è', 'ê', 'ç', 'à', 'ù', 'œ'].map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => handleInsertAccent(ch)}
                    className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-sky-600 active:scale-95 text-white font-bold text-sm border border-white/10"
                  >
                    {ch}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setDraftText('')}
                  className="ml-auto p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                  title="Limpiar editor"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Textarea (text-base prevents iOS Safari zoom on focus!) */}
              <textarea
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                rows={8}
                placeholder="Escribe aquí tu correo o redacción en francés (o usa los botones rápidos de arriba para ir armando cada párrafo)..."
                className="w-full rounded-2xl bg-slate-950/90 border border-white/15 focus:border-sky-400 focus:outline-none p-4 text-base text-white leading-relaxed"
              />

              {/* Word Counter & Load Model Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-xl text-xs font-extrabold border ${
                      wordCount >= activeScenario.targetWordCount * 0.75
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                        : 'bg-slate-900 border-white/10 text-slate-300'
                    }`}
                  >
                    Palabras: {wordCount} / ~{activeScenario.targetWordCount}
                  </span>
                  <span className="text-xs text-slate-400">
                    Criterios B2 cumplidos: {passedCount}/
                    {checklistStatus.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDraftText(activeScenario.modelAnswerFr);
                    onAddXp(15, 'Plantilla modelo cargada');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-sky-300 border border-sky-500/30"
                >
                  Cargar Respuesta 10/10 en el Editor
                </button>
              </div>
            </div>

            {/* Right 5 cols: Automatic Rubric Checklist & Model Answer */}
            <div className="lg:col-span-5 space-y-5">
              {/* Rubric Card */}
              <div className="glass-card rounded-3xl p-5 space-y-3">
                <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-emerald-400" />
                  Evaluador de Calidad Escrita B2 en Vivo
                </h4>
                <div className="space-y-2">
                  {checklistStatus.map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 transition-all ${
                        item.passed
                          ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200'
                          : 'bg-slate-950/60 border-white/10 text-slate-400'
                      }`}
                    >
                      <span>{item.labelEs}</span>
                      {item.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <span className="text-[10px] text-slate-500">
                          Pendiente
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Model Answer 10/10 Card */}
              <div className="glass-card rounded-3xl p-5 space-y-3 border-emerald-500/30">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                    Respuesta Modelo 10/10 (Lista para Memorizar)
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        speechService.speak(activeScenario.modelAnswerFr)
                      }
                      className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300"
                      title="Escuchar texto modelo"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleCopyModel}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
                    >
                      {copiedNotice ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />{' '}
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copiar
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setShowModel(!showModel)}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-800 text-xs font-bold text-slate-300"
                    >
                      {showModel ? 'Ocultar' : 'Ver'}
                    </button>
                  </div>
                </div>

                {showModel && (
                  <>
                    {activeScenario.modelSubjectFr && (
                      <div className="p-2.5 rounded-xl bg-sky-950/50 border border-sky-500/30 text-xs font-bold text-sky-200">
                        {activeScenario.modelSubjectFr}
                      </div>
                    )}
                    <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-white bg-slate-950/90 p-4 rounded-2xl border border-white/10 leading-relaxed">
                      {activeScenario.modelAnswerFr}
                    </pre>
                    <p className="text-xs text-amber-200 bg-amber-950/25 border border-amber-500/30 p-3 rounded-xl">
                      💡 <strong>Clave del éxito:</strong>{' '}
                      {activeScenario.keyTakeawayEs}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: 5-STEP EMAIL MASTER TEMPLATE */}
      {subTab === 'template' && (
        <div className="space-y-4">
          <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-2">
            <h3 className="text-lg sm:text-xl font-black text-white">
              La Estructura Mágica en 5 Bloques (Sirve para CUALQUIER E-mail en Capgemini)
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Si en la prueba escrita te piden redactar un correo, no improvises: usa siempre este esqueleto de 5 piezas y tendrás un nivel B2 garantizado sin faltas.
            </p>
          </div>

          <div className="space-y-3.5">
            {EMAIL_MASTER_TEMPLATE_BLOCKS.map((blk, i) => (
              <div
                key={i}
                className="glass-card glass-card-hover rounded-2xl p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-extrabold text-sky-400">
                    {blk.step}
                  </span>
                  <button
                    onClick={() => speechService.speak(blk.fr)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 text-sky-300 text-xs font-bold"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Escuchar
                  </button>
                </div>
                <p className="whitespace-pre-wrap text-sm sm:text-base font-bold text-white bg-slate-950/85 p-3.5 rounded-xl border border-white/10">
                  {blk.fr}
                </p>
                <p className="text-xs text-slate-300">🇪🇸 {blk.es}</p>
                <p className="text-xs text-amber-300 flex items-center gap-1.5 pt-1">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{blk.tip}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: WRITTEN CORPORATE FRENCH QCM */}
      {subTab === 'qcm' && (
        <div className="max-w-3xl mx-auto glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                Pregunta Escrita {qcmIdx + 1} de {WRITTEN_QCM_QUESTIONS.length}{' '}
                • {currentQcm.topic}
              </span>
              <h3 className="text-lg sm:text-xl font-black text-white mt-0.5">
                Completa la frase formal de prueba escrita
              </h3>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs font-bold text-emerald-400">
              Puntos: {qcmScore}
            </span>
          </div>

          <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-5 space-y-2">
            <p className="text-base sm:text-xl font-bold text-white leading-relaxed">
              {currentQcm.sentenceFr}
            </p>
            <p className="text-xs sm:text-sm text-slate-400">
              🇪🇸 {currentQcm.translationEs}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQcm.options.map((opt) => {
              const isChosen = qcmSelected === opt;
              const isCorrect = opt === currentQcm.correctAnswer;
              let btnStyle =
                'bg-slate-950/80 hover:bg-slate-800 border-white/10 text-slate-100';
              if (qcmSelected !== null) {
                if (isCorrect) {
                  btnStyle =
                    'bg-emerald-950/70 border-emerald-400 text-emerald-200 font-bold';
                } else if (isChosen) {
                  btnStyle = 'bg-rose-950/70 border-rose-400 text-rose-200';
                } else {
                  btnStyle = 'bg-slate-950/30 border-white/5 text-slate-500';
                }
              }

              return (
                <button
                  key={opt}
                  disabled={qcmSelected !== null}
                  onClick={() => handleQcmPick(opt)}
                  className={`p-4 rounded-xl border text-left text-base font-semibold transition-all flex items-center justify-between ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {qcmSelected !== null && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                  {qcmSelected !== null && isChosen && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {qcmSelected !== null && (
            <div className="bg-sky-950/35 border border-sky-500/35 rounded-2xl p-4 space-y-3">
              <p className="text-xs sm:text-sm text-sky-100 leading-relaxed flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Regla de examen escrito:</strong>{' '}
                  {currentQcm.explanationEs}
                </span>
              </p>
              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setQcmSelected(null);
                    setQcmIdx((i) => (i + 1) % WRITTEN_QCM_QUESTIONS.length);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs sm:text-sm font-bold shadow"
                >
                  Siguiente Pregunta Escrita →
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

