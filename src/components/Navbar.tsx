import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  UserCheck,
  BookOpenCheck,
  Cpu,
  Mic,
  LifeBuoy,
  Volume2,
  Award,
  Zap,
  Square,
  FileEdit,
  Terminal,
  Coffee,
} from 'lucide-react';
import { speechService } from '../utils/speech';
import { getRankInfo } from '../utils/storage';

export type ActiveTab =
  | 'dashboard'
  | 'datacamp'
  | 'casual'
  | 'pitch'
  | 'written'
  | 'grammar'
  | 'vocab'
  | 'simulator'
  | 'survival';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  speechRate: number;
  onRateChange: (rate: number) => void;
  overallMasteryPercent: number;
  xp: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  speechRate,
  onRateChange,
  overallMasteryPercent,
  xp,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return speechService.subscribe((speaking) => {
      setIsSpeaking(speaking);
    });
  }, []);

  const rank = getRankInfo(xp);
  const rankPercent = Math.min(100, Math.round((xp / rank.nextXp) * 100));

  const navItems: {
    id: ActiveTab;
    label: string;
    mobileLabel: string;
    icon: React.ReactNode;
    badge?: string;
  }[] = [
    {
      id: 'dashboard',
      label: 'Centro de Mando',
      mobileLabel: 'Inicio',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'datacamp',
      label: 'DataCamp FR Lab',
      mobileLabel: 'DataCamp',
      icon: <Terminal className="w-4 h-4" />,
      badge: 'IDE',
    },
    {
      id: 'casual',
      label: 'Café & Charla Casual',
      mobileLabel: 'Casual',
      icon: <Coffee className="w-4 h-4" />,
      badge: 'Fluidez',
    },
    {
      id: 'pitch',
      label: 'Pitch & TFG',
      mobileLabel: 'Pitch',
      icon: <UserCheck className="w-4 h-4" />,
    },
    {
      id: 'written',
      label: 'Prueba Escrita B2',
      mobileLabel: 'Escrito',
      icon: <FileEdit className="w-4 h-4" />,
    },
    {
      id: 'grammar',
      label: 'Arena Verbos B2',
      mobileLabel: 'Verbos',
      icon: <BookOpenCheck className="w-4 h-4" />,
    },
    {
      id: 'vocab',
      label: 'Arcade Técnico',
      mobileLabel: 'Técnico',
      icon: <Cpu className="w-4 h-4" />,
    },
    {
      id: 'simulator',
      label: 'Entrevista Oral',
      mobileLabel: 'Oral',
      icon: <Mic className="w-4 h-4" />,
    },
    {
      id: 'survival',
      label: 'Chuleta Día D',
      mobileLabel: 'Chuleta',
      icon: <LifeBuoy className="w-4 h-4" />,
    },
  ];

  const handleSpeedClick = (newRate: number) => {
    speechService.setRate(newRate);
    onRateChange(newRate);
    speechService.speak('Vitesse ajustée', newRate);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#070b19]/88 backdrop-blur-2xl border-b border-white/10 shadow-2xl">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center justify-between py-2.5 sm:py-3 gap-2">
            {/* Brand Logo + User Identity */}
            <div
              className="flex items-center gap-2.5 sm:gap-3.5 cursor-pointer"
              onClick={() => setActiveTab('dashboard')}
            >
              <div className="relative group shrink-0">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-400 opacity-70 blur group-hover:opacity-100 transition duration-300" />
                <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-slate-950 border border-white/15 flex items-center justify-center font-black text-transparent bg-clip-text bg-gradient-to-br from-sky-300 to-indigo-400 text-sm sm:text-lg">
                  FR
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="font-extrabold text-white text-sm sm:text-lg tracking-tight truncate">
                    CapPrep{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">
                      Studio B2
                    </span>
                  </h1>
                  <span className="hidden lg:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/15 text-sky-300 border border-sky-400/30">
                    <Award className="w-3 h-3 text-sky-400" />
                    ADC Valencia
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-400 truncate">
                  Samuel Ramírez • 4º Telemática ETSE-UV
                </p>
              </div>
            </div>

            {/* Right Bar: Live Equalizer + Speed Control + XP Rank */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {isSpeaking && (
                <button
                  onClick={() => speechService.stop()}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-sky-500/20 border border-sky-400/50 text-sky-200 text-[11px] font-bold shadow-lg active:scale-95 transition-all"
                  title="Detener voz en francés"
                >
                  <div className="flex items-end gap-0.5 h-3.5">
                    <span className="w-1 bg-sky-400 rounded-full eq-bar-1" />
                    <span className="w-1 bg-indigo-400 rounded-full eq-bar-2" />
                    <span className="w-1 bg-emerald-400 rounded-full eq-bar-3" />
                  </div>
                  <Square className="w-3 h-3 fill-current" />
                </button>
              )}

              {/* Voice Speed Switcher */}
              <div className="flex items-center gap-0.5 bg-slate-900/90 border border-white/10 rounded-xl p-1">
                <Volume2 className="w-3.5 h-3.5 text-sky-400 ml-1 mr-0.5 hidden sm:inline" />
                {[
                  { label: '0.8x', value: 0.8 },
                  { label: 'B2', value: 0.92 },
                  { label: '1.0x', value: 1.0 },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleSpeedClick(opt.value)}
                    className={`px-2 py-1 text-[10px] sm:text-[11px] rounded-lg font-bold transition-all ${
                      Math.abs(speechRate - opt.value) < 0.03
                        ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* XP Badge */}
              <div className="flex items-center gap-2 bg-slate-900/90 border border-white/10 rounded-xl px-2.5 py-1.5">
                <div className="flex items-center gap-1 text-amber-400 font-extrabold text-xs">
                  <Zap className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{xp}</span>
                </div>
                <div className="hidden md:flex flex-col">
                  <span className="text-[10px] font-bold text-slate-300 leading-none">
                    Niv. {rank.level} • {overallMasteryPercent}% B2
                  </span>
                  <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
                    <div
                      className={`h-full bg-gradient-to-r ${rank.color} transition-all duration-500`}
                      style={{ width: `${rankPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop / Tablet Top Pill Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 overflow-x-auto pb-2.5 pt-1 no-scrollbar">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`group relative flex items-center gap-2 px-3 py-2 rounded-xl text-xs lg:text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-lg shadow-sky-600/25 border border-sky-400/40'
                      : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <span
                    className={`transition-transform duration-200 ${
                      isActive
                        ? 'scale-110 text-white'
                        : 'group-hover:scale-110 text-sky-400'
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`px-1.5 py-0.2 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* iPhone / Mobile Native Bottom Dock Navigation Bar (Horizontal swipeable or 8-grid) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#070b19]/95 backdrop-blur-2xl border-t border-white/15 px-1.5 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(0,0,0,0.6)]"
        aria-label="Navegación móvil iPhone"
      >
        <div className="flex items-center justify-between gap-1 overflow-x-auto no-scrollbar max-w-md mx-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col items-center justify-center py-1.5 px-2 min-w-[48px] rounded-xl transition-all active:scale-90 shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-b from-sky-500/25 to-indigo-600/25 text-sky-300 border border-sky-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className={isActive ? 'text-sky-400 scale-110' : ''}>
                  {item.icon}
                </div>
                <span className="text-[9px] font-bold mt-1 leading-none tracking-tight">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
