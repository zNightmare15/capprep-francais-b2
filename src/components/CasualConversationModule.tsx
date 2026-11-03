import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  MessageCircle,
  Volume2,
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Coffee,
  Flame,
  Timer,
  Play,
} from 'lucide-react';
import {
  CASUAL_SCENARIOS,
  NATURAL_EXPRESSIONS_B2,
  IMPROV_TOPICS,
} from '../data/casualFrenchContent';
import { speechService } from '../utils/speech';

interface CasualConversationModuleProps {
  onAddXp: (amount: number, label: string) => void;
}

export const CasualConversationModule: React.FC<
  CasualConversationModuleProps
> = ({ onAddXp }) => {
  const [subTab, setSubTab] = useState<'chat' | 'expressions' | 'improv'>(
    'chat'
  );
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    CASUAL_SCENARIOS[0].id
  );
  const [currentTurnIdx, setCurrentTurnIdx] = useState<number>(0);
  const [pickedOptionIds, setPickedOptionIds] = useState<
    Record<number, string>
  >({});

  // Improv state
  const [improvIdx, setImprovIdx] = useState<number>(0);
  const [improvSec, setImprovSec] = useState<number>(30);
  const [improvRunning, setImprovRunning] = useState<boolean>(false);
  const [showImprovModel, setShowImprovModel] = useState<boolean>(false);

  useEffect(() => {
    if (!improvRunning) return;
    if (improvSec <= 0) {
      setImprovRunning(false);
      onAddXp(30, 'Reto de improvisación de 30s completado');
      return;
    }
    const timer = setInterval(() => {
      setImprovSec((s) => s - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [improvRunning, improvSec, onAddXp]);

  const activeScenario =
    CASUAL_SCENARIOS.find((s) => s.id === selectedScenarioId) ||
    CASUAL_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    setSelectedScenarioId(id);
    setCurrentTurnIdx(0);
    setPickedOptionIds({});
  };

  const handlePickOption = (
    turnIdx: number,
    optId: string,
    textFr: string,
    isBest: boolean
  ) => {
    setPickedOptionIds((prev) => ({ ...prev, [turnIdx]: optId }));
    speechService.speak(textFr);
    if (isBest) {
      onAddXp(15, 'Respuesta natural elegida');
      if (turnIdx + 1 < activeScenario.turns.length) {
        setTimeout(() => {
          setCurrentTurnIdx(turnIdx + 1);
        }, 700);
      } else {
        onAddXp(35, 'Diálogo casual completado');
        try {
          confetti({ particleCount: 70, spread: 65, origin: { y: 0.65 } });
        } catch {
          // ignore
        }
      }
    }
  };

  const currentImprov = IMPROV_TOPICS[improvIdx] || IMPROV_TOPICS[0];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 border-amber-500/30 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-extrabold">
            <Coffee className="w-3.5 h-3.5" />
            Francés de la Vida Real & Small Talk (Más allá de lo Técnico)
          </span>
          <span className="text-xs text-slate-400">
            Sonar humano, simpático y fluido en los primeros y últimos minutos
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
          La diferencia entre alguien que «recita respuestas de memoria» y alguien con un <strong>verdadero nivel B2 fluido</strong> está en cómo rompe el hielo al principio (el clima en Valencia, qué tal la semana en la ETSE-UV, tus aficiones) y en usar <strong>conectores orales naturales</strong> (<em>Tout à fait !, À vrai dire, Du coup, Ça marche, J'ai hâte de...</em>).
        </p>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center gap-2 glass-card p-3 sm:p-4 rounded-2xl">
        <button
          onClick={() => setSubTab('chat')}
          className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${
            subTab === 'chat'
              ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          1. Diálogos Casuales (iMessage Roleplay)
        </button>
        <button
          onClick={() => setSubTab('expressions')}
          className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${
            subTab === 'expressions'
              ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          2. Muletillas Nativas (Robot vs Francés Real)
        </button>
        <button
          onClick={() => setSubTab('improv')}
          className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${
            subTab === 'improv'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Flame className="w-4 h-4" />
          3. Reto Improvisación 30s (Vida Cotidiana)
        </button>
      </div>

      {/* SUBTAB 1: INTERACTIVE CHAT ROLEPLAY */}
      {subTab === 'chat' && (
        <div className="space-y-5">
          {/* Scenario Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {CASUAL_SCENARIOS.map((sc) => {
              const isSelected = sc.id === selectedScenarioId;
              return (
                <button
                  key={sc.id}
                  onClick={() => handleSelectScenario(sc.id)}
                  className={`text-left p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-500/25 to-orange-600/25 border-amber-400 text-white shadow-lg'
                      : 'bg-slate-900/70 border-white/10 text-slate-300 hover:border-white/25'
                  }`}
                >
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 block">
                    {sc.badge}
                  </span>
                  <span className="text-xs sm:text-sm font-bold mt-1 block">
                    {sc.titleEs}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Chat Thread Window */}
          <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-base sm:text-lg font-black text-white">
                  {activeScenario.titleEs}
                </h3>
                <p className="text-xs text-slate-400">
                  {activeScenario.descriptionEs}
                </p>
              </div>
              <button
                onClick={() => {
                  setCurrentTurnIdx(0);
                  setPickedOptionIds({});
                }}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                title="Reiniciar conversación"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-6">
              {activeScenario.turns
                .slice(0, currentTurnIdx + 1)
                .map((turn, tIdx) => {
                  const chosenId = pickedOptionIds[tIdx];
                  const chosenObj = turn.options.find(
                    (o) => o.id === chosenId
                  );

                  return (
                    <div key={tIdx} className="space-y-4">
                      {/* Incoming Bubble from French Interlocutor */}
                      <div className="flex items-start gap-3 max-w-2xl">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center font-black text-white text-xs shrink-0 shadow">
                          FR
                        </div>
                        <div className="bg-slate-950/90 border border-white/15 rounded-2xl rounded-tl-sm p-4 space-y-2 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-sky-400">
                              {turn.speakerName} • {turn.speakerRole}
                            </span>
                            <button
                              onClick={() => speechService.speak(turn.messageFr)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-300 text-xs font-bold"
                            >
                              <Volume2 className="w-3.5 h-3.5" /> Escuchar
                            </button>
                          </div>
                          <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                            « {turn.messageFr} »
                          </p>
                          <p className="text-xs text-slate-400">
                            🇪🇸 {turn.messageEs}
                          </p>
                        </div>
                      </div>

                      {/* User Response Choices */}
                      <div className="pl-4 sm:pl-12 space-y-2.5">
                        <div className="text-xs font-bold text-amber-300">
                          ¿Cómo le respondes con naturalidad B2?
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {turn.options.map((opt) => {
                            const isPicked = chosenId === opt.id;
                            let cardStyle =
                              'bg-slate-900/90 hover:bg-slate-800 border-white/10 text-slate-100 hover:border-sky-400/50';
                            if (chosenId) {
                              if (opt.isBestB2) {
                                cardStyle =
                                  'bg-emerald-950/60 border-emerald-400 text-emerald-100';
                              } else if (isPicked) {
                                cardStyle =
                                  'bg-rose-950/60 border-rose-400 text-rose-200';
                              } else {
                                cardStyle =
                                  'bg-slate-950/40 border-white/5 text-slate-500';
                              }
                            }

                            return (
                              <button
                                key={opt.id}
                                onClick={() =>
                                  handlePickOption(
                                    tIdx,
                                    opt.id,
                                    opt.textFr,
                                    opt.isBestB2
                                  )
                                }
                                className={`text-left p-4 rounded-2xl border transition-all space-y-1.5 ${cardStyle}`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <p className="text-xs sm:text-sm font-bold leading-relaxed">
                                    « {opt.textFr} »
                                  </p>
                                  {chosenId && opt.isBestB2 && (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                  )}
                                  {chosenId && isPicked && !opt.isBestB2 && (
                                    <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                                  )}
                                </div>
                                <p className="text-[11px] text-slate-400">
                                  🇪🇸 {opt.textEs}
                                </p>
                              </button>
                            );
                          })}
                        </div>

                        {chosenObj && (
                          <div
                            className={`p-3.5 rounded-2xl border text-xs font-medium ${
                              chosenObj.isBestB2
                                ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200'
                                : 'bg-amber-950/35 border-amber-500/40 text-amber-200'
                            }`}
                          >
                            💡 {chosenObj.feedbackEs}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: NATURAL EXPRESSIONS (ROBOT SPANISH VS REAL FRENCH) */}
      {subTab === 'expressions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {NATURAL_EXPRESSIONS_B2.map((item) => (
            <div
              key={item.id}
              className="glass-card glass-card-hover rounded-3xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    {item.category}
                  </span>
                  <button
                    onClick={() => {
                      speechService.speak(item.naturalFrenchExampleFr);
                      onAddXp(5, 'Expresión nativa practicada');
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-sky-500/20 text-sky-300 text-xs font-bold"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Oír Ejemplo
                  </button>
                </div>

                <h4 className="text-lg font-black text-white">{item.exprFr}</h4>
                <div className="text-xs font-mono text-amber-300">
                  Pronunciación: {item.phonetic}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-semibold">
                  🇪🇸 {item.meaningEs}
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/30 text-rose-200">
                  {item.robotSpanishTrapFr}
                </div>
                <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-1">
                  <div className="font-bold text-emerald-200">
                    ✅ Francés Natural: « {item.naturalFrenchExampleFr} »
                  </div>
                  <div className="text-slate-400">
                    {item.naturalFrenchExampleEs}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBTAB 3: 30-SECOND CASUAL IMPROV CHALLENGE */}
      {subTab === 'improv' && (
        <div className="max-w-3xl mx-auto glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                Entrenamiento de Agilidad Mental y Fluidez Oral
              </span>
              <h3 className="text-xl font-black text-white mt-0.5">
                Reto de los 30 Segundos: Habla sin parar en Francés sobre un Tema Cotidiano
              </h3>
            </div>

            <div className="flex items-center gap-2">
              {IMPROV_TOPICS.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setImprovIdx(i);
                    setImprovRunning(false);
                    setImprovSec(30);
                    setShowImprovModel(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                    improvIdx === i
                      ? 'bg-emerald-500 text-slate-950 font-black'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Tema #{i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-sky-400">
                {currentImprov.titleEs}
              </span>
              <button
                onClick={() =>
                  speechService.speak(currentImprov.promptQuestionFr)
                }
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-sky-500/20 text-sky-300 text-xs font-bold"
              >
                <Volume2 className="w-3.5 h-3.5" /> Oír Pregunta
              </button>
            </div>
            <p className="text-lg sm:text-xl font-black text-white">
              « {currentImprov.promptQuestionFr} »
            </p>
          </div>

          {/* 4 Helper Expression Chips */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-300 block">
              Apóyate en estas 4 expresiones naturales mientras hablas (haz clic para escucharlas):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentImprov.helperExpressions.map((he, i) => (
                <button
                  key={i}
                  onClick={() => speechService.speak(he.fr)}
                  className="text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-sky-300">
                      🔊 {he.fr}
                    </div>
                    <div className="text-[11px] text-slate-400">{he.es}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 30s Timer Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-950/80 border border-white/10 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <Timer className="w-6 h-6 text-emerald-400" />
              <div>
                <div className="text-2xl font-black font-mono text-white">
                  00:{improvSec < 10 ? `0${improvSec}` : improvSec}
                </div>
                <div className="text-[11px] text-slate-400">
                  Habla en voz alta sin detenerte durante 30 segundos
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (improvSec === 0) setImprovSec(30);
                  setImprovRunning(!improvRunning);
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-xs sm:text-sm shadow-lg"
              >
                <Play className="w-4 h-4 fill-current" />
                {improvRunning ? 'Pausar' : '¡Empezar 30s en Voz Alta!'}
              </button>
              <button
                onClick={() => setShowImprovModel(!showImprovModel)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-sky-300 border border-sky-500/30"
              >
                {showImprovModel
                  ? 'Ocultar Ejemplo'
                  : 'Ver Ejemplo Natural 10/10'}
              </button>
            </div>
          </div>

          {showImprovModel && (
            <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-emerald-400">
                  Ejemplo de Respuesta Espontánea y Fluida:
                </span>
                <button
                  onClick={() =>
                    speechService.speak(currentImprov.sampleNaturalAnswerFr)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Escuchar en Francés
                </button>
              </div>
              <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                « {currentImprov.sampleNaturalAnswerFr} »
              </p>
              <p className="text-xs text-slate-300">
                🇪🇸 {currentImprov.sampleNaturalAnswerEs}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

