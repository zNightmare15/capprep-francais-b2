import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Volume2,
  CheckCircle2,
  RotateCw,
  Layers,
  ListFilter,
  Check,
  ArrowLeft,
  ArrowRight,
  Gamepad2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { TECH_VOCAB_LIST, TechVocabItem } from '../data/telecomAndTechVocab';
import { speechService } from '../utils/speech';

interface VocabAndAgileModuleProps {
  masteredVocab: string[];
  onToggleMasteredVocab: (vocabId: string) => void;
  onAddXp: (amount: number, label: string) => void;
}

interface MatchTile {
  uid: string;
  vocabId: string;
  lang: 'fr' | 'es';
  text: string;
}

function buildMatchBoard(items: TechVocabItem[]): MatchTile[] {
  const sample = [...items].sort(() => Math.random() - 0.5).slice(0, 6);
  const tiles: MatchTile[] = [];
  sample.forEach((item) => {
    tiles.push({
      uid: `fr-${item.id}`,
      vocabId: item.id,
      lang: 'fr',
      text: item.termFr,
    });
    tiles.push({
      uid: `es-${item.id}`,
      vocabId: item.id,
      lang: 'es',
      text: item.termEs,
    });
  });
  return tiles.sort(() => Math.random() - 0.5);
}

export const VocabAndAgileModule: React.FC<VocabAndAgileModuleProps> = ({
  masteredVocab,
  onToggleMasteredVocab,
  onAddXp,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [studyMode, setStudyMode] = useState<'list' | 'flashcards' | 'match'>(
    'list'
  );

  // Flashcard state
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  // Speed Match Game State
  const [tiles, setTiles] = useState<MatchTile[]>(() =>
    buildMatchBoard(TECH_VOCAB_LIST)
  );
  const [selectedTile, setSelectedTile] = useState<MatchTile | null>(null);
  const [matchedVocabIds, setMatchedVocabIds] = useState<string[]>([]);
  const [wrongPairUids, setWrongPairUids] = useState<string[]>([]);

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
      onAddXp(5, 'Flashcard practicada');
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

  const handleNewMatchGame = () => {
    setTiles(buildMatchBoard(filteredItems));
    setSelectedTile(null);
    setMatchedVocabIds([]);
    setWrongPairUids([]);
  };

  const handleTileClick = (tile: MatchTile) => {
    if (matchedVocabIds.includes(tile.vocabId)) return;
    if (tile.lang === 'fr') {
      speechService.speak(tile.text);
    }
    if (!selectedTile) {
      setSelectedTile(tile);
      setWrongPairUids([]);
      return;
    }
    if (selectedTile.uid === tile.uid) {
      setSelectedTile(null);
      return;
    }

    if (
      selectedTile.vocabId === tile.vocabId &&
      selectedTile.lang !== tile.lang
    ) {
      const nextMatched = [...matchedVocabIds, tile.vocabId];
      setMatchedVocabIds(nextMatched);
      setSelectedTile(null);
      if (nextMatched.length === 6) {
        onAddXp(45, '¡Tablero Speed Match superado!');
        try {
          confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
        } catch {
          // ignore
        }
      } else {
        onAddXp(10, 'Pareja técnica encontrada');
      }
    } else {
      setWrongPairUids([selectedTile.uid, tile.uid]);
      setSelectedTile(null);
      setTimeout(() => setWrongPairUids([]), 700);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 glass-card p-4 rounded-2xl">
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
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat === 'ALL' ? 'Todos los Bloques (22)' : cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setStudyMode('list')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              studyMode === 'list'
                ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/20'
                : 'bg-slate-800 border-white/10 text-slate-300'
            }`}
          >
            📋 Glosario Contexto
          </button>
          <button
            onClick={() => {
              setStudyMode('flashcards');
              setIsFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              studyMode === 'flashcards'
                ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/20'
                : 'bg-slate-800 border-white/10 text-slate-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Flashcards 3D
          </button>
          <button
            onClick={() => {
              setStudyMode('match');
              handleNewMatchGame();
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              studyMode === 'match'
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 border-amber-400 text-white shadow-lg shadow-amber-500/20'
                : 'bg-slate-800 border-white/10 text-slate-300'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            Juego Speed Match (+45 XP)
          </button>
        </div>
      </div>

      {/* MODE 1: LIST */}
      {studyMode === 'list' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const isMastered = masteredVocab.includes(item.id);
            return (
              <div
                key={item.id}
                className={`glass-card glass-card-hover rounded-3xl p-5 flex flex-col justify-between gap-3 ${
                  isMastered
                    ? 'border-emerald-500/40 bg-emerald-950/15'
                    : ''
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => speechService.speak(item.termFr)}
                        className="p-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 text-sky-300"
                        title="Escuchar término"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (!isMastered) {
                            onAddXp(15, 'Término técnico dominado');
                          }
                          onToggleMasteredVocab(item.id);
                        }}
                        className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1 border transition-colors ${
                          isMastered
                            ? 'bg-emerald-600 border-emerald-500 text-white'
                            : 'bg-slate-800 border-white/10 text-slate-300 hover:border-emerald-500/40'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {isMastered ? 'Dominado' : 'Marcar'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-black text-white">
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

                <div className="bg-slate-950/85 border border-white/10 rounded-2xl p-3.5 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs sm:text-sm font-medium text-sky-100 leading-relaxed">
                      « {item.contextFr} »
                    </p>
                    <button
                      onClick={() => speechService.speak(item.contextFr)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-sky-600 text-slate-300 hover:text-white shrink-0"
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
      )}

      {/* MODE 2: 3D FLASHCARDS */}
      {studyMode === 'flashcards' && currentCard && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-400 px-2">
            <span>
              Tarjeta {safeCardIndex + 1} de {filteredItems.length} (
              {currentCard.category})
            </span>
            <span>Haz clic en la tarjeta para girar y escuchar (+5 XP)</span>
          </div>

          <div
            onClick={handleFlip}
            className="cursor-pointer min-h-[310px] bg-gradient-to-br from-slate-900/95 via-indigo-950/70 to-slate-900/95 border-2 border-sky-400/40 hover:border-sky-400 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-2xl transition-all duration-300 hover:scale-[1.01] space-y-4"
          >
            {!isFlipped ? (
              <>
                <span className="px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-extrabold">
                  ¿Cómo se dice esto en Francés B2?
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  🇪🇸 {currentCard.termEs}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 max-w-md">
                  Contexto en tu entrevista: « {currentCard.contextEs} »
                </p>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400 pt-3">
                  <RotateCw className="w-4 h-4" />
                  Toca la tarjeta para girar y escuchar en francés
                </div>
              </>
            ) : (
              <>
                <span className="px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold">
                  🇫🇷 Respuesta en Francés B2
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-sky-300">
                  {currentCard.termFr}
                </h3>
                <div className="text-xs sm:text-sm font-mono text-amber-300">
                  {currentCard.phonetic}
                </div>
                <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-4 max-w-lg">
                  <p className="text-sm text-white font-semibold">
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
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs sm:text-sm font-bold shadow"
              >
                <Volume2 className="w-4 h-4" /> Oír Frase Completa
              </button>
              <button
                onClick={() => onToggleMasteredVocab(currentCard.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border ${
                  masteredVocab.includes(currentCard.id)
                    ? 'bg-emerald-600 border-emerald-500 text-white'
                    : 'bg-slate-900 border-white/10 text-slate-300'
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
      )}

      {/* MODE 3: SPEED MATCH ARCADE GAME */}
      {studyMode === 'match' && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Arcade de Memoria Rápida (+45 XP)
              </span>
              <h3 className="text-xl font-black text-white mt-0.5">
                Empareja cada término en Francés 🇫🇷 con su traducción en Español 🇪🇸
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-extrabold text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1.5 rounded-xl">
                Parejas: {matchedVocabIds.length} / 6
              </span>
              <button
                onClick={handleNewMatchGame}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white border border-white/10"
              >
                <RotateCcw className="w-4 h-4" />
                Nuevo Tablero
              </button>
            </div>
          </div>

          {matchedVocabIds.length === 6 ? (
            <div className="text-center py-8 space-y-4">
              <h4 className="text-2xl font-black text-emerald-400">
                🎉 ¡Tablero Completado! Has ganado +45 XP
              </h4>
              <p className="text-sm text-slate-300">
                Dominas estos términos técnicos en francés. ¿Jugamos con 6 nuevos términos?
              </p>
              <button
                onClick={handleNewMatchGame}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-black text-sm shadow-lg"
              >
                Jugar Otra Ronda →
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
              {tiles.map((tile) => {
                const isMatched = matchedVocabIds.includes(tile.vocabId);
                const isSelected = selectedTile?.uid === tile.uid;
                const isWrong = wrongPairUids.includes(tile.uid);

                let tileStyle =
                  'bg-slate-950/80 hover:bg-slate-900 border-white/10 text-slate-100 hover:border-sky-400/50';
                if (isMatched) {
                  tileStyle =
                    'bg-emerald-950/30 border-emerald-500/30 text-emerald-400/50 scale-95 cursor-default';
                } else if (isWrong) {
                  tileStyle =
                    'bg-rose-950/80 border-rose-500 text-rose-200 animate-pulse';
                } else if (isSelected) {
                  tileStyle =
                    'bg-gradient-to-br from-sky-500/30 to-indigo-600/30 border-sky-400 text-white ring-2 ring-sky-400/40 scale-[1.03]';
                }

                return (
                  <button
                    key={tile.uid}
                    disabled={isMatched}
                    onClick={() => handleTileClick(tile)}
                    className={`min-h-[96px] p-4 rounded-2xl border text-center flex flex-col items-center justify-center gap-1.5 transition-all ${tileStyle}`}
                  >
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      {tile.lang === 'fr' ? '🇫🇷 Français (Audio)' : '🇪🇸 Español'}
                    </span>
                    <span className="text-xs sm:text-sm font-bold leading-snug">
                      {tile.text}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
