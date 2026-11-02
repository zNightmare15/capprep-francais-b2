import React, { useState } from 'react';
import {
  Volume2,
  CheckCircle2,
  RotateCw,
  Layers,
  ListFilter,
  Check,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { TECH_VOCAB_LIST, TechVocabItem } from '../data/telecomAndTechVocab';
import { speechService } from '../utils/speech';

interface VocabAndAgileModuleProps {
  masteredVocab: string[];
  onToggleMasteredVocab: (vocabId: string) => void;
}

export const VocabAndAgileModule: React.FC<VocabAndAgileModuleProps> = ({
  masteredVocab,
  onToggleMasteredVocab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [studyMode, setStudyMode] = useState<'list' | 'flashcards'>('list');

  // Flashcard state
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const categories: string[] = [
    'ALL',
    'IA, PyTorch & TFG (DRL)',
    'Télématique & Architecture',
    'Full-Stack, Testing & CI/CD',
    'Agile, Scrum & Capgemini ADC',
  ];

  const filteredItems: TechVocabItem[] =
    selectedCategory === 'ALL'
      ? TECH_VOCAB_LIST
      : TECH_VOCAB_LIST.filter((item) => item.category === selectedCategory);

  const safeCardIndex = Math.min(
    cardIndex,
    Math.max(0, filteredItems.length - 1)
  );
  const currentCard = filteredItems[safeCardIndex];

  const handleFlip = () => {
    const nextFlip = !isFlipped;
    setIsFlipped(nextFlip);
    if (nextFlip && currentCard) {
      speechService.speak(currentCard.termFr);
    }
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setCardIndex((i) => (i + 1) % filteredItems.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCardIndex((i) => (i - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <ListFilter className="w-4 h-4 text-sky-400 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCardIndex(0);
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat === 'ALL' ? 'Todos los Bloques (22)' : cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setStudyMode('list')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              studyMode === 'list'
                ? 'bg-emerald-600 border-emerald-500 text-white'
                : 'bg-slate-800 border-slate-700 text-slate-300'
            }`}
          >
            Modo Lista + Frases Reales
          </button>
          <button
            onClick={() => {
              setStudyMode('flashcards');
              setIsFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              studyMode === 'flashcards'
                ? 'bg-emerald-600 border-emerald-500 text-white'
                : 'bg-slate-800 border-slate-700 text-slate-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Modo Flashcards (Memoria Activa)
          </button>
        </div>
      </div>

      {studyMode === 'list' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const isMastered = masteredVocab.includes(item.id);
            return (
              <div
                key={item.id}
                className={`bg-slate-900 border rounded-2xl p-5 flex flex-col justify-between gap-3 transition-all ${
                  isMastered
                    ? 'border-emerald-500/40 bg-emerald-950/10'
                    : 'border-slate-800 hover:border-sky-500/40'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => speechService.speak(item.termFr)}
                        className="p-2 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 text-sky-300"
                        title="Escuchar término"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onToggleMasteredVocab(item.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 border transition-colors ${
                          isMastered
                            ? 'bg-emerald-600 border-emerald-500 text-white'
                            : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-emerald-500/40'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {isMastered ? 'Dominado' : 'Marcar'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-extrabold text-white">
                      {item.termFr}
                    </h4>
                    <div className="text-xs text-amber-300 font-mono mt-0.5">
                      Pronunciación: {item.phonetic}
                    </div>
                    <div className="text-sm text-slate-300 mt-1">
                      🇪🇸 {item.termEs}
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs sm:text-sm font-medium text-sky-100 leading-relaxed">
                      « {item.contextFr} »
                    </p>
                    <button
                      onClick={() => speechService.speak(item.contextFr)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-sky-600 text-slate-300 hover:text-white shrink-0"
                      title="Escuchar frase completa"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-400">{item.contextEs}</p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Flashcard Active Recall Mode */
        currentCard && (
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="flex items-center justify-between text-xs text-slate-400 px-2">
              <span>
                Tarjeta {safeCardIndex + 1} de {filteredItems.length} (
                {currentCard.category})
              </span>
              <span>
                Haz clic en la tarjeta para girar y escuchar la pronunciación
              </span>
            </div>

            <div
              onClick={handleFlip}
              className="cursor-pointer min-h-[290px] bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/60 border-2 border-sky-500/40 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-2xl transition-all space-y-4"
            >
              {!isFlipped ? (
                <>
                  <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold">
                    ¿Cómo se dice esto en Francés B2? (Piénsalo o dilo en voz alta)
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    🇪🇸 {currentCard.termEs}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 max-w-md">
                    Contexto en tu entrevista: « {currentCard.contextEs} »
                  </p>
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400 pt-3">
                    <RotateCw className="w-4 h-4" />
                    Toca para ver y escuchar en francés
                  </div>
                </>
              ) : (
                <>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold">
                    🇫🇷 Respuesta en Francés B2
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-sky-300">
                    {currentCard.termFr}
                  </h3>
                  <div className="text-xs sm:text-sm font-mono text-amber-300">
                    {currentCard.phonetic}
                  </div>
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 max-w-lg">
                    <p className="text-sm text-white font-medium">
                      « {currentCard.contextFr} »
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={handlePrevCard}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-bold"
              >
                <ArrowLeft className="w-4 h-4" /> Anterior
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => speechService.speak(currentCard.contextFr)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-bold"
                >
                  <Volume2 className="w-4 h-4" /> Oír Frase Completa
                </button>
                <button
                  onClick={() => onToggleMasteredVocab(currentCard.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border ${
                    masteredVocab.includes(currentCard.id)
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : 'bg-slate-900 border-slate-700 text-slate-300'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {masteredVocab.includes(currentCard.id)
                    ? 'Dominada'
                    : 'Marcar Dominada'}
                </button>
              </div>

              <button
                onClick={handleNextCard}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-bold"
              >
                Siguiente <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};

