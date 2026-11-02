import React, { useState, useEffect } from 'react';
import {
  Volume2,
  Square,
  Timer,
  Play,
  RotateCcw,
  Sparkles,
  Code2,
  HelpCircle,
  Check,
  Save,
  BookOpen,
} from 'lucide-react';
import {
  PITCH_VERSIONS,
  CV_PROJECTS_DEFENSE,
} from '../data/samuelProfile';
import { speechService } from '../utils/speech';

interface PitchAndCVModuleProps {
  savedCustomPitch: string;
  onSaveCustomPitch: (text: string) => void;
}

export const PitchAndCVModule: React.FC<PitchAndCVModuleProps> = ({
  savedCustomPitch,
  onSaveCustomPitch,
}) => {
  const [subTab, setSubTab] = useState<'pitch' | 'projects'>('pitch');
  const [selectedPitchId, setSelectedPitchId] = useState<string>(
    PITCH_VERSIONS[0].id
  );
  const [showTranslations, setShowTranslations] = useState<boolean>(true);
  const [customText, setCustomText] = useState<string>(savedCustomPitch);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  // Practice stopwatch
  const [seconds, setSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const currentPitch =
    PITCH_VERSIONS.find((p) => p.id === selectedPitchId) || PITCH_VERSIONS[0];

  const handleSpeakFullPitch = () => {
    const fullText = currentPitch.paragraphs.map((p) => p.fr).join(' ');
    speechService.speak(fullText);
  };

  const formatTime = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleLoadDefaultIntoEditor = () => {
    const fullText = currentPitch.paragraphs.map((p) => p.fr).join('\n\n');
    setCustomText(fullText);
  };

  const handleSavePitch = () => {
    onSaveCustomPitch(customText);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSubTab('pitch')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              subTab === 'pitch'
                ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/25'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            1. Mi Pitch « Parlez-moi de vous »
          </button>
          <button
            onClick={() => setSubTab('projects')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              subTab === 'projects'
                ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/25'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            2. Defensa de Mi TFG (PyTorch) y Proyectos del CV
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowTranslations(!showTranslations)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 border border-slate-700"
          >
            {showTranslations
              ? 'Ocultar Español (Modo Inmersión)'
              : 'Mostrar Traducción Español'}
          </button>
          <button
            onClick={() => speechService.stop()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-medium"
          >
            <Square className="w-3.5 h-3.5" />
            Parar Audio
          </button>
        </div>
      </div>

      {subTab === 'pitch' ? (
        <div className="space-y-6">
          {/* Pitch Version Selector + Stopwatch */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {PITCH_VERSIONS.map((pv) => (
                    <button
                      key={pv.id}
                      onClick={() => setSelectedPitchId(pv.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                        selectedPitchId === pv.id
                          ? 'bg-sky-500/20 border-sky-500 text-sky-200'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {pv.title}
                    </button>
                  ))}
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
                  ⏱️ Duración: {currentPitch.duration}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <p className="text-xs text-slate-400">
                  Escucha cada bloque por separado para perfeccionar la pronunciación o reproduce el discurso completo.
                </p>
                <button
                  onClick={handleSpeakFullPitch}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-sky-600/20 transition-all"
                >
                  <Volume2 className="w-4 h-4" />
                  Escuchar Pitch Completo en Francés
                </button>
              </div>
            </div>

            {/* Stopwatch Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Timer className="w-4 h-4 text-sky-400" />
                  Cronómetro de Práctica Oral
                </span>
                <span className="text-xs text-slate-400">Meta: 90s - 120s</span>
              </div>
              <div className="text-3xl font-extrabold text-white font-mono my-2">
                {formatTime(seconds)}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isRunning
                      ? 'bg-amber-600 hover:bg-amber-500 text-white'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                >
                  <Play className="w-3.5 h-3.5" />
                  {isRunning ? 'Pausar' : 'Empezar a Hablar'}
                </button>
                <button
                  onClick={() => {
                    setIsRunning(false);
                    setSeconds(0);
                  }}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                  title="Reiniciar"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Pitch Paragraphs Breakdown */}
          <div className="space-y-4">
            {currentPitch.paragraphs.map((block, index) => (
              <div
                key={index}
                className="bg-slate-900 border border-slate-800 hover:border-sky-500/40 rounded-2xl p-5 transition-all space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs sm:text-sm font-bold text-sky-400">
                    {block.label}
                  </span>
                  <button
                    onClick={() => speechService.speak(block.fr)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 text-sky-300 text-xs font-semibold transition-colors"
                  >
                    <Volume2 className="w-4 h-4" />
                    Escuchar Bloque #{index + 1}
                  </button>
                </div>

                <p className="text-base sm:text-lg font-medium text-white leading-relaxed bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                  {block.fr}
                </p>

                {showTranslations && (
                  <p className="text-xs sm:text-sm text-slate-300 pl-3 border-l-2 border-sky-500/50">
                    🇪🇸 {block.es}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                  <div className="text-amber-300/90 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      <strong>Consejo fonético:</strong> {block.phoneticTips}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-slate-400">Conectores B2:</span>
                    {block.keyConnectors.map((c, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 border border-sky-500/20 font-medium"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Custom Pitch Editor */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  Tu Laboratorio Personal de Pitch (Editable con Voz)
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Adapta cualquier frase a tu gusto, guárdala y pulsa «Escuchar Mi Versión» para oír cómo suena en francés nativo.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleLoadDefaultIntoEditor}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300"
                >
                  Cargar Plantilla Actual
                </button>
                <button
                  onClick={() =>
                    customText.trim() && speechService.speak(customText)
                  }
                  disabled={!customText.trim()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-xs font-bold text-white"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Escuchar Mi Versión
                </button>
                <button
                  onClick={handleSavePitch}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white"
                >
                  {savedNotice ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Guardado
                    </>
                  ) : (
                    <>
                      <Save className="w-3.5 h-3.5" /> Guardar
                    </>
                  )}
                </button>
              </div>
            </div>

            <textarea
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              rows={5}
              placeholder="Pulsa 'Cargar Plantilla Actual' o escribe aquí tu discurso en francés para escucharlo con pronunciación nativa..."
              className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 focus:outline-none p-4 text-sm text-white leading-relaxed"
            />
          </div>
        </div>
      ) : (
        /* SubTab 2: Defense of TFG & CV Projects */
        <div className="space-y-5">
          <div className="bg-sky-950/40 border border-sky-500/30 rounded-2xl p-4 text-xs sm:text-sm text-sky-200">
            💡 <strong>Por qué esta sección asegura tu plaza:</strong> Al no haber examen de código en directo, el entrevistador de Capgemini Valencia mirará tu CV y te dirá:{' '}
            <em>« Parlez-moi de votre projet de fin d'études »</em> o{' '}
            <em>« Expliquez-moi un projet que vous avez réalisé »</em>. Aquí tienes cada proyecto de tu CV listo para defender en un francés B2 impecable.
          </div>

          {CV_PROJECTS_DEFENSE.map((proj) => (
            <div
              key={proj.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                      {proj.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      Año: {proj.year}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-1.5">
                    {proj.titleFr}
                  </h3>
                  {showTranslations && (
                    <p className="text-xs text-slate-400">{proj.titleEs}</p>
                  )}
                </div>

                <button
                  onClick={() => speechService.speak(proj.pitchFr)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md shadow-sky-600/20"
                >
                  <Volume2 className="w-4 h-4" />
                  Escuchar Explicación FR
                </button>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                <Code2 className="w-4 h-4 text-slate-400 mr-1" />
                {proj.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Main Project Pitch */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  Cómo explicarlo en la entrevista (Nivel B2):
                </div>
                <p className="text-sm sm:text-base text-white leading-relaxed font-medium">
                  « {proj.pitchFr} »
                </p>
                {showTranslations && (
                  <p className="text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                    🇪🇸 {proj.pitchEs}
                  </p>
                )}
              </div>

              {/* Follow-up Recruiter Question & Answer */}
              <div className="bg-slate-950/50 border border-amber-500/25 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-amber-300 text-xs sm:text-sm font-bold">
                    <HelpCircle className="w-4 h-4 shrink-0" />
                    Pregunta de repregunta típica del reclutador:
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => speechService.speak(proj.followUpQuestionFr)}
                      className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 text-xs font-semibold flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Pregunta
                    </button>
                    <button
                      onClick={() => speechService.speak(proj.followUpAnswerFr)}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 text-xs font-semibold flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Tu Respuesta
                    </button>
                  </div>
                </div>

                <p className="text-sm font-semibold text-amber-100">
                  — « {proj.followUpQuestionFr} »
                </p>
                <p className="text-sm text-emerald-200 bg-emerald-950/20 border border-emerald-500/20 p-3 rounded-lg">
                  👉 <strong>Tu respuesta:</strong> « {proj.followUpAnswerFr} »
                </p>
                {showTranslations && (
                  <p className="text-xs text-slate-400">
                    🇪🇸 <em>{proj.followUpQuestionEs}</em> → {proj.followUpAnswerEs}
                  </p>
                )}
              </div>

              {/* Key Verbs & Vocabulary Highlight */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3">
                  <div className="text-xs font-bold text-slate-400 mb-1.5">
                    Verbos y Tiempos Clave Usados:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.keyVerbsUsed.map((v, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/25 text-xs"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3">
                  <div className="text-xs font-bold text-slate-400 mb-1.5">
                    Expresiones Estrella (haz clic para oír):
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.vocabularyHighlight.map((vh, i) => (
                      <button
                        key={i}
                        onClick={() => speechService.speak(vh.fr)}
                        className="px-2 py-0.5 rounded bg-sky-500/10 hover:bg-sky-500/25 text-sky-300 border border-sky-500/20 text-xs text-left transition-colors"
                        title={vh.es}
                      >
                        🔊 {vh.fr} <span className="text-slate-400">({vh.es})</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

