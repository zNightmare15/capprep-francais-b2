import React from 'react';
import {
  LayoutDashboard,
  UserCheck,
  BookOpenCheck,
  Cpu,
  Mic,
  LifeBuoy,
  Volume2,
  Award,
} from 'lucide-react';
import { speechService } from '../utils/speech';

export type ActiveTab =
  | 'dashboard'
  | 'pitch'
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
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  speechRate,
  onRateChange,
  overallMasteryPercent,
}) => {
  const navItems: { id: ActiveTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    {
      id: 'dashboard',
      label: 'Plan 1 Mes & Dashboard',
      shortLabel: 'Plan',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'pitch',
      label: 'Mi Pitch, TFG & CV',
      shortLabel: 'Pitch & TFG',
      icon: <UserCheck className="w-4 h-4" />,
    },
    {
      id: 'grammar',
      label: 'Verbos & Gramática B2',
      shortLabel: 'Verbos B2',
      icon: <BookOpenCheck className="w-4 h-4" />,
    },
    {
      id: 'vocab',
      label: 'Léxico Técnico & Agile',
      shortLabel: 'Técnico',
      icon: <Cpu className="w-4 h-4" />,
    },
    {
      id: 'simulator',
      label: 'Simulador Entrevista',
      shortLabel: 'Simulador',
      icon: <Mic className="w-4 h-4" />,
    },
    {
      id: 'survival',
      label: 'Chuleta & Pronunciación',
      shortLabel: 'Chuleta',
      icon: <LifeBuoy className="w-4 h-4" />,
    },
  ];

  const handleSpeedClick = (newRate: number) => {
    speechService.setRate(newRate);
    onRateChange(newRate);
    speechService.speak('Vitesse de voix ajustée', newRate);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between py-3 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center shadow-md shadow-sky-500/20 font-extrabold text-white text-lg">
              FR
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-white text-base sm:text-lg tracking-tight">
                  CapPrep Français B2
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                  <Award className="w-3.5 h-3.5" />
                  Capgemini ADC Valencia
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Samuel E. Ramírez Zambrano • 4º Ing. Telemática (ETSE-UV)
              </p>
            </div>
          </div>

          {/* Right controls: Audio speed + Global Progress */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700 rounded-lg px-2.5 py-1">
              <Volume2 className="w-4 h-4 text-sky-400" />
              <span className="text-xs text-slate-400 hidden md:inline">Voz FR:</span>
              {[
                { label: '0.8x Lento', value: 0.8 },
                { label: '0.92x B2', value: 0.92 },
                { label: '1.0x Nativo', value: 1.0 },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleSpeedClick(opt.value)}
                  className={`px-2 py-0.5 text-xs rounded font-medium transition-colors ${
                    Math.abs(speechRate - opt.value) < 0.03
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-2.5 bg-slate-800/80 border border-slate-700/80 rounded-lg px-3 py-1.5">
              <div className="text-xs">
                <span className="text-slate-400">Dominio B2: </span>
                <span className="font-bold text-emerald-400">{overallMasteryPercent}%</span>
              </div>
              <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-500"
                  style={{ width: `${overallMasteryPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto pb-2 pt-1 no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

