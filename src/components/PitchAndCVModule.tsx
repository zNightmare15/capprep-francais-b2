import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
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
  Puzzle,
  Cpu,
  CheckCircle2,
} from 'lucide-react';
import { PITCH_VERSIONS, CV_PROJECTS_DEFENSE } from '../data/samuelProfile';
import { speechService } from '../utils/speech';

interface PitchAndCVModuleProps {
  savedCustomPitch: string;
  onSaveCustomPitch: (text: string) => void;
  onAddXp: (amount: number, label: string) => void;
}

const TFG_INTERACTIVE_NODES = [
  {
    id: 'node-gym',
    title: '1. Client : Simulateur Gymnasium',
    badge: 'Environnement & Capteurs',
    color: 'from-sky-500 to-blue-600',
    fr: "Dans mon architecture, le simulateur Gymnasium agit comme client : il génère l'environnement de vol, les turbulences du vent et envoie l'état du drone au serveur.",
    es: 'En mi arquitectura, el simulador Gymnasium actúa como cliente: genera el entorno de vuelo, las turbulencias del viento y envía el estado del dron al servidor.',
  },
  {
    id: 'node-net',
    title: '2. Canal Télématique : Client ↔ Serveur',
    badge: 'Communication Temps Réel',
    color: 'from-indigo-500 to-purple-600',
    fr: "Sur le plan télématique, j'ai optimisé la communication client-serveur afin de réduire le temps de latence et permettre une prise de décision en temps réel.",
    es: 'En el plano telemático, he optimizado la comunicación cliente-servidor con el fin de reducir la latencia y permitir una toma de decisiones en tiempo real.',
  },
  {
    id: 'node-pytorch',
    title: '3. Serveur : Agent DRL en PyTorch (DQN)',
    badge: 'Réseau de Neurones',
    color: 'from-amber-500 to-orange-600',
    fr: "Le serveur exécute un réseau de neurones profond (Deep Q-Network) développé depuis zéro avec PyTorch, qui calcule la meilleure action grâce à une fonction de récompense.",
    es: 'El servidor ejecuta una red neuronal profunda (DQN) desarrollada desde cero con PyTorch, que calcula la mejor acción gracias a una función de recompensa.',
  },
  {
    id: 'node-uav',
    title: '4. Objectif : Atterrissage Autonome UAV',
    badge: 'Météo Défavorable',
    color: 'from-emerald-500 to-teal-600',
    fr: "Grâce à cet apprentissage par renforcement profond, le drone réussit à atterrir de manière autonome sur une plateforme mobile malgré des conditions météorologiques défavorables.",
    es: 'Gracias a este aprendizaje por refuerzo profundo, el dron logra aterrizar de forma autónoma sobre una plataforma móvil a pesar de condiciones meteorológicas adversas.',
  },
];

export const PitchAndCVModule: React.FC<PitchAndCVModuleProps> = ({
  savedCustomPitch,
  onSaveCustomPitch,
  onAddXp,
}) => {
  const [subTab, setSubTab] = useState<'pitch' | 'puzzle' | 'projects'>('pitch');
  const [selectedPitchId, setSelectedPitchId] = useState<string>(
    PITCH_VERSIONS[0].id
  );
  const [activeBlockIdx, setActiveBlockIdx] = useState<number | null>(null);
  const [showTranslations, setShowTranslations] = useState<boolean>(true);
  const [customText, setCustomText] = useState<string>(savedCustomPitch);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);
  const [selectedTfgNode, setSelectedTfgNode] = useState<string>(
    TFG_INTERACTIVE_NODES[0].id
  );

  // Stopwatch state
  const [seconds, setSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Puzzle state
  const [scrambledOrder, setScrambledOrder] = useState<number[]>([2, 0, 3, 1]);
  const [pickedOrder, setPickedOrder] = useState<number[]>([]);
  const [puzzleFeedback, setPuzzleFeedback] = useState<string | null>(null);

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
    onAddXp(15, 'Escucha de Pitch Completo');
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
    onAddXp(20, 'Pitch personalizado guardado');
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handlePuzzlePick = (originalIdx: number) => {
    if (pickedOrder.includes(originalIdx)) return;
    const expectedNext = pickedOrder.length;
    if (originalIdx === expectedNext) {
      const nextPicked = [...pickedOrder, originalIdx];
      setPickedOrder(nextPicked);
      setPuzzleFeedback(null);
      speechService.speak(PITCH_VERSIONS[0].paragraphs[originalIdx].fr);
      if (nextPicked.length === 4) {
        onAddXp(40, '¡Puzzle de Pitch completado!');
        try {
          confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
        } catch {
          // ignore
        }
      }
    } else {
      setPuzzleFeedback(
        '¡Casi! Piensa en la estructura lógica: 1. Saludo y ETSE-UV → 2. Stack técnico → 3. Tu TFG en PyTorch → 4. Certificado Capgemini 2025 y Motivación.'
      );
    }
  };

  const resetPuzzle = () => {
    setPickedOrder([]);
    setPuzzleFeedback(null);
    setScrambledOrder([...scrambledOrder].sort(() => Math.random() - 0.5));
  };

  const activeTfgNode =
    TFG_INTERACTIVE_NODES.find((n) => n.id === selectedTfgNode) ||
    TFG_INTERACTIVE_NODES[0];

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 glass-card p-4 rounded-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSubTab('pitch')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              subTab === 'pitch'
                ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/25'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🎙️ 1. Teleprompter de Mi Pitch
          </button>
          <button
            onClick={() => setSubTab('puzzle')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              subTab === 'puzzle'
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Puzzle className="w-4 h-4" />
            2. Juego: Reconstruye Tu Pitch (+40 XP)
          </button>
          <button
            onClick={() => setSubTab('projects')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              subTab === 'projects'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Cpu className="w-4 h-4" />
            3. Arquitectura TFG Interactiva & Proyectos CV
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowTranslations(!showTranslations)}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-white/10"
          >
            {showTranslations
              ? '🙈 Ocultar Español (Inmersión)'
              : '🇪🇸 Mostrar Español'}
          </button>
          <button
            onClick={() => speechService.stop()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-bold"
          >
            <Square className="w-3.5 h-3.5" />
            Stop
          </button>
        </div>
      </div>

      {/* SUBTAB 1: TELEPROMPTER PITCH */}
      {subTab === 'pitch' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 glass-card rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {PITCH_VERSIONS.map((pv) => (
                    <button
                      key={pv.id}
                      onClick={() => {
                        setSelectedPitchId(pv.id);
                        setActiveBlockIdx(null);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                        selectedPitchId === pv.id
                          ? 'bg-sky-500/20 border-sky-400 text-sky-200 shadow-lg shadow-sky-500/10'
                          : 'bg-slate-950/60 border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      {pv.title}
                    </button>
                  ))}
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                  ⏱️ Meta: {currentPitch.duration}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <p className="text-xs text-slate-300">
                  Haz clic en cualquier tarjeta para iluminarla en modo Teleprompter y escuchar la pronunciación nativa.
                </p>
                <button
                  onClick={handleSpeakFullPitch}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-sky-600/25 transition-all"
                >
                  <Volume2 className="w-4 h-4" />
                  Reproducir Discurso Completo (+15 XP)
                </button>
              </div>
            </div>

            {/* Stopwatch Card */}
            <div className="glass-card rounded-2xl p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                  <Timer className="w-4 h-4" />
                  Cronómetro en Vivo
                </span>
                <span className="text-xs text-slate-400">Objetivo: &lt; 2:00</span>
              </div>
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-sky-300 font-mono my-2">
                {formatTime(seconds)}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                    isRunning
                      ? 'bg-amber-600 hover:bg-amber-500 text-white'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20'
                  }`}
                >
                  <Play className="w-3.5 h-3.5" />
                  {isRunning ? 'Pausar' : 'Cronometrar Mi Voz'}
                </button>
                <button
                  onClick={() => {
                    setIsRunning(false);
                    setSeconds(0);
                  }}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                  title="Reiniciar"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Pitch Blocks */}
          <div className="space-y-4">
            {currentPitch.paragraphs.map((block, index) => {
              const isFocused = activeBlockIdx === index;
              return (
                <div
                  key={index}
                  onClick={() => setActiveBlockIdx(index)}
                  className={`cursor-pointer glass-card rounded-2xl p-5 sm:p-6 transition-all space-y-3 ${
                    isFocused
                      ? 'border-sky-400 ring-2 ring-sky-500/25 bg-slate-900/90 scale-[1.005]'
                      : 'hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm font-extrabold text-sky-400 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-xs text-sky-300">
                        {index + 1}
                      </span>
                      {block.label}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveBlockIdx(index);
                        speechService.speak(block.fr);
                        onAddXp(5, `Bloque #${index + 1} practicado`);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-sky-500/20 to-indigo-500/20 hover:from-sky-500 hover:to-indigo-600 text-sky-200 hover:text-white border border-sky-400/30 text-xs font-bold transition-all"
                    >
                      <Volume2 className="w-4 h-4" />
                      Escuchar Bloque #{index + 1}
                    </button>
                  </div>

                  <p className="text-base sm:text-lg font-semibold text-white leading-relaxed bg-slate-950/85 p-4 rounded-xl border border-white/10">
                    {block.fr}
                  </p>

                  {showTranslations && (
                    <p className="text-xs sm:text-sm text-slate-300 pl-3 border-l-2 border-sky-500">
                      🇪🇸 {block.es}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                    <div className="text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        <strong>Pronunciación clave:</strong> {block.phoneticTips}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-slate-400">Conectores B2 (clic para oír):</span>
                      {block.keyConnectors.map((c, i) => (
                        <button
                          key={i}
                          onClick={(e) => {
                            e.stopPropagation();
                            speechService.speak(c);
                          }}
                          className="px-2.5 py-0.5 rounded-md bg-sky-500/15 hover:bg-sky-500/30 text-sky-300 border border-sky-500/30 font-bold transition-colors"
                        >
                          🔊 {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Custom Pitch Editor */}
          <div className="glass-card rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  Tu Laboratorio Personal de Pitch (Editable con Síntesis de Voz)
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Modifica cualquier frase, guárdala y pulsa «Escuchar Mi Versión».
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleLoadDefaultIntoEditor}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
                >
                  Cargar Plantilla
                </button>
                <button
                  onClick={() =>
                    customText.trim() && speechService.speak(customText)
                  }
                  disabled={!customText.trim()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-xs font-bold text-white"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Escuchar Mi Versión
                </button>
                <button
                  onClick={handleSavePitch}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white"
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
              placeholder="Pulsa 'Cargar Plantilla' o escribe aquí tu propio discurso en francés para escucharlo..."
              className="w-full rounded-xl bg-slate-950/90 border border-white/10 focus:border-sky-500 focus:outline-none p-4 text-base text-white leading-relaxed"
            />
          </div>
        </div>
      )}

      {/* SUBTAB 2: INTERACTIVE PITCH PUZZLE GAME */}
      {subTab === 'puzzle' && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                Entrenamiento de Memoria Estructural (+40 XP)
              </span>
              <h3 className="text-xl font-extrabold text-white mt-0.5">
                Puzzle Interactivo: Ordena los 4 Bloques de tu Presentación B2
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Haz clic en los párrafos desordenados en el orden correcto (del 1 al 4) para construir tu presentación ante Capgemini Valencia.
              </p>
            </div>
            <button
              onClick={resetPuzzle}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-white/10"
            >
              <RotateCcw className="w-4 h-4" />
              Barajar de Nuevo
            </button>
          </div>

          {/* Assembled Progress */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Tu Discurso Construido ({pickedOrder.length} / 4 bloques):
            </div>
            {pickedOrder.length === 0 ? (
              <div className="p-6 rounded-2xl border-2 border-dashed border-slate-700 text-center text-xs sm:text-sm text-slate-400">
                Haz clic abajo en el <strong>Bloque #1 (Saludo y estudios en la ETSE-UV)</strong> para empezar...
              </div>
            ) : (
              <div className="space-y-2.5">
                {pickedOrder.map((idx, step) => {
                  const p = PITCH_VERSIONS[0].paragraphs[idx];
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <span className="text-xs font-extrabold text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" /> Paso {step + 1}: {p.label}
                        </span>
                        <p className="text-sm text-white font-medium">{p.fr}</p>
                      </div>
                      <button
                        onClick={() => speechService.speak(p.fr)}
                        className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300 shrink-0"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {puzzleFeedback && (
            <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs sm:text-sm text-amber-200 font-medium">
              💡 {puzzleFeedback}
            </div>
          )}

          {/* Scrambled Options */}
          {pickedOrder.length < 4 ? (
            <div className="space-y-3 pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Bloques Disponibles (Selecciona el bloque #{pickedOrder.length + 1}):
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {scrambledOrder.map((origIdx) => {
                  const isUsed = pickedOrder.includes(origIdx);
                  const block = PITCH_VERSIONS[0].paragraphs[origIdx];
                  if (isUsed) return null;
                  return (
                    <button
                      key={origIdx}
                      onClick={() => handlePuzzlePick(origIdx)}
                      className="text-left p-5 rounded-2xl bg-slate-950/80 hover:bg-slate-900 border border-white/10 hover:border-sky-400/50 transition-all space-y-2 group"
                    >
                      <div className="text-xs font-bold text-slate-400 group-hover:text-sky-400">
                        Haz clic si crees que este es el paso #{pickedOrder.length + 1}
                      </div>
                      <p className="text-sm text-slate-100 leading-relaxed font-medium">
                        « {block.fr} »
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950/60 to-sky-950/60 border border-emerald-400/40 text-center space-y-3">
              <h4 className="text-xl font-black text-white">
                🎉 ¡Brillante, Samuel! Has reconstruido tu Pitch de 2 minutos sin fallos.
              </h4>
              <p className="text-xs sm:text-sm text-slate-300">
                Ahora pulsa el botón para escucharlo entero de principio a fin y léelo en voz alta a la vez (técnica de *Shadowing*).
              </p>
              <button
                onClick={handleSpeakFullPitch}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg"
              >
                <Volume2 className="w-4 h-4" />
                Escuchar y Hacer Shadowing del Pitch Completo
              </button>
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 3: INTERACTIVE TFG ARCHITECTURE + CV PROJECTS */}
      {subTab === 'projects' && (
        <div className="space-y-6">
          {/* Interactive TFG Architecture Explorer */}
          <div className="glass-card rounded-3xl p-6 sm:p-7 border-sky-500/30 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
                  Diagrama Interactivo de tu TFG (ETSE-UV)
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                  Explora y Defiende cada Nodo de tu Arquitectura DRL en Francés B2
                </h3>
              </div>
              <span className="text-xs text-slate-400">
                Haz clic en cada bloque del diagrama para oír cómo explicarlo
              </span>
            </div>

            {/* 4 Interactive Architecture Nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {TFG_INTERACTIVE_NODES.map((node) => {
                const isSelected = node.id === selectedTfgNode;
                return (
                  <button
                    key={node.id}
                    onClick={() => {
                      setSelectedTfgNode(node.id);
                      speechService.speak(node.fr);
                      onAddXp(10, 'Nodo TFG practicado');
                    }}
                    className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between gap-2 ${
                      isSelected
                        ? `bg-gradient-to-br ${node.color} text-white border-white/40 shadow-xl scale-[1.02]`
                        : 'bg-slate-950/70 border-white/10 text-slate-200 hover:border-sky-400/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                          isSelected
                            ? 'bg-black/25 text-white'
                            : 'bg-white/5 text-sky-300'
                        }`}
                      >
                        {node.badge}
                      </span>
                      <Volume2 className="w-4 h-4 shrink-0" />
                    </div>
                    <div className="font-extrabold text-sm mt-1">
                      {node.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Node Speech Bubble */}
            <div className="bg-slate-950/90 border border-sky-500/40 rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-sky-400 uppercase">
                  Explicación B2 de: {activeTfgNode.title}
                </span>
                <button
                  onClick={() => speechService.speak(activeTfgNode.fr)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sky-500/20 text-sky-300 text-xs font-bold"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Repetir Audio
                </button>
              </div>
              <p className="text-base sm:text-lg font-bold text-white leading-relaxed">
                « {activeTfgNode.fr} »
              </p>
              {showTranslations && (
                <p className="text-xs sm:text-sm text-slate-400">
                  🇪🇸 {activeTfgNode.es}
                </p>
              )}
            </div>
          </div>

          {/* All 5 CV Projects Cards */}
          <div className="space-y-5">
            {CV_PROJECTS_DEFENSE.map((proj) => (
              <div
                key={proj.id}
                className="glass-card glass-card-hover rounded-3xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                        {proj.category}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        Año: {proj.year}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-white mt-1.5">
                      {proj.titleFr}
                    </h3>
                    {showTranslations && (
                      <p className="text-xs text-slate-400">{proj.titleEs}</p>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      speechService.speak(proj.pitchFr);
                      onAddXp(10, 'Defensa de proyecto practicada');
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-sky-600/20"
                  >
                    <Volume2 className="w-4 h-4" />
                    Escuchar Defensa en Francés
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <Code2 className="w-4 h-4 text-sky-400 mr-1" />
                  {proj.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-lg bg-slate-950/80 text-slate-200 text-xs font-semibold border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="bg-slate-950/85 border border-white/10 rounded-2xl p-4 space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
                    Discurso B2 para el Reclutador:
                  </div>
                  <p className="text-sm sm:text-base text-white leading-relaxed font-medium">
                    « {proj.pitchFr} »
                  </p>
                  {showTranslations && (
                    <p className="text-xs text-slate-400 pt-2 border-t border-white/10">
                      🇪🇸 {proj.pitchEs}
                    </p>
                  )}
                </div>

                {/* Follow-up Recruiter Question & Answer */}
                <div className="bg-amber-950/15 border border-amber-500/30 rounded-2xl p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-amber-300 text-xs sm:text-sm font-extrabold">
                      <HelpCircle className="w-4 h-4 shrink-0" />
                      Repregunta típica del entrevistador:
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          speechService.speak(proj.followUpQuestionFr)
                        }
                        className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 text-xs font-bold flex items-center gap-1"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Pregunta
                      </button>
                      <button
                        onClick={() =>
                          speechService.speak(proj.followUpAnswerFr)
                        }
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 text-xs font-bold flex items-center gap-1"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Tu Respuesta
                      </button>
                    </div>
                  </div>

                  <p className="text-sm font-bold text-amber-100">
                    — « {proj.followUpQuestionFr} »
                  </p>
                  <p className="text-sm text-emerald-200 bg-emerald-950/30 border border-emerald-500/30 p-3 rounded-xl">
                    👉 <strong>Tu respuesta:</strong> « {proj.followUpAnswerFr} »
                  </p>
                </div>

                {/* Key Vocabulary Chips */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-xs font-bold text-slate-400 mr-1">
                    Vocabulario clave (clic para escuchar):
                  </span>
                  {proj.vocabularyHighlight.map((vh, i) => (
                    <button
                      key={i}
                      onClick={() => speechService.speak(vh.fr)}
                      className="px-2.5 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/25 text-sky-300 border border-sky-500/25 text-xs font-semibold transition-colors"
                    >
                      🔊 {vh.fr} <span className="text-slate-400">({vh.es})</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
