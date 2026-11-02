import React from 'react';
import {
  CheckCircle2,
  Circle,
  Sparkles,
  Volume2,
  ArrowRight,
  Target,
  Flame,
  GraduationCap,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import { SAMUEL_PROFILE, FOUR_WEEK_ROADMAP } from '../data/samuelProfile';
import { INTERVIEW_VERBS } from '../data/verbsAndGrammar';
import { TECH_VOCAB_LIST } from '../data/telecomAndTechVocab';
import { INTERVIEW_QUESTIONS } from '../data/interviewQuestions';
import { StudyProgress } from '../utils/storage';
import { speechService } from '../utils/speech';
import { ActiveTab } from './Navbar';

interface DashboardModuleProps {
  progress: StudyProgress;
  onToggleRoadmapTask: (taskId: string) => void;
  onNavigate: (tab: ActiveTab) => void;
}

export const DashboardModule: React.FC<DashboardModuleProps> = ({
  progress,
  onToggleRoadmapTask,
  onNavigate,
}) => {
  const totalRoadmapTasks = FOUR_WEEK_ROADMAP.reduce(
    (acc, w) => acc + w.tasks.length,
    0
  );
  const completedTasksCount = FOUR_WEEK_ROADMAP.reduce(
    (acc, w) =>
      acc +
      w.tasks.filter((t) => progress.completedRoadmapTasks.includes(t.id))
        .length,
    0
  );

  return (
    <div className="space-y-8">
      {/* Hero Banner Personalized for Samuel */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-sky-950/80 to-slate-900 border border-sky-500/30 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <Target className="w-3.5 h-3.5" />
              Objetivo: Asegurar Plaza Prácticas Curriculares • Capgemini ADC Valencia
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Bienvenue, {SAMUEL_PROFILE.fullName}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Como tu entrevista en la sede de <strong className="text-sky-300">Valencia</strong> no tendrá prueba técnica pura, el reclutador evaluará <strong className="text-white">3 cosas clave</strong>: que puedas <span className="text-sky-300 font-medium">presentarte con soltura (nivel B2)</span>, explicar tus <span className="text-sky-300 font-medium">proyectos reales (tu TFG en PyTorch, tu certificado de Capgemini 2025, tu pipeline con Ollama)</span> usando bien los tiempos verbales, y demostrar <span className="text-sky-300 font-medium">actitud Agile y ganas de aprender</span>.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate('pitch')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm shadow-lg shadow-sky-600/25 transition-all"
              >
                Practicar Mi Pitch & TFG
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('simulator')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-semibold text-sm transition-all"
              >
                Ir al Simulador con Voz
              </button>
            </div>
          </div>

          {/* Stats Quick Summary */}
          <div className="grid grid-cols-2 gap-3 min-w-[260px] sm:min-w-[300px]">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
              <div className="text-xs text-slate-400">Verbos Dominados</div>
              <div className="text-2xl font-extrabold text-sky-400 mt-1">
                {progress.masteredVerbs.length}{' '}
                <span className="text-sm font-normal text-slate-500">
                  / {INTERVIEW_VERBS.length}
                </span>
              </div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
              <div className="text-xs text-slate-400">Preguntas Entrevista</div>
              <div className="text-2xl font-extrabold text-emerald-400 mt-1">
                {progress.masteredQuestions.length}{' '}
                <span className="text-sm font-normal text-slate-500">
                  / {INTERVIEW_QUESTIONS.length}
                </span>
              </div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
              <div className="text-xs text-slate-400">Léxico Técnico</div>
              <div className="text-2xl font-extrabold text-amber-400 mt-1">
                {progress.masteredVocab.length}{' '}
                <span className="text-sm font-normal text-slate-500">
                  / {TECH_VOCAB_LIST.length}
                </span>
              </div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
              <div className="text-xs text-slate-400">Plan 4 Semanas</div>
              <div className="text-2xl font-extrabold text-purple-400 mt-1">
                {completedTasksCount}{' '}
                <span className="text-sm font-normal text-slate-500">
                  / {totalRoadmapTasks}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Golden Hooks Section: Samuel's 3 Unfair Advantages */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">
              Tus 3 Argumentos Ganadores (« Golden Hooks ») en Francés
            </h3>
          </div>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Pulsa el altavoz y repítelos en voz alta cada día
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SAMUEL_PROFILE.goldenHooks.map((hook, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 hover:border-sky-500/40 rounded-xl p-5 flex flex-col justify-between transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-bold">
                    <Flame className="w-3.5 h-3.5" />
                    Argumento #{idx + 1}: {hook.title}
                  </span>
                  <button
                    onClick={() => speechService.speak(hook.fr)}
                    className="p-2 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 text-sky-300 transition-colors"
                    title="Escuchar en francés"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm font-medium text-white leading-relaxed bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                  « {hook.fr} »
                </p>
              </div>
              <p className="text-xs text-slate-400 mt-3 pt-3 border-t border-slate-800/80">
                💡 {hook.es}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4-Week Intensive Roadmap */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-sky-400" />
            <h3 className="text-lg font-bold text-white">
              Hoja de Ruta de 1 Mes (4 Semanas hacia el B2 Operativo)
            </h3>
          </div>
          <span className="text-xs text-slate-400">
            Marca cada objetivo a medida que lo domines
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {FOUR_WEEK_ROADMAP.map((week) => {
            const doneInWeek = week.tasks.filter((t) =>
              progress.completedRoadmapTasks.includes(t.id)
            ).length;
            return (
              <div
                key={week.weekNumber}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                      Semana {week.weekNumber} de 4
                    </span>
                    <h4 className="text-base font-bold text-white mt-0.5">
                      {week.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">{week.focus}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800 text-slate-300 border border-slate-700 whitespace-nowrap">
                    {doneInWeek} / {week.tasks.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {week.tasks.map((task) => {
                    const isChecked = progress.completedRoadmapTasks.includes(
                      task.id
                    );
                    return (
                      <div
                        key={task.id}
                        className={`flex items-start justify-between gap-3 p-3 rounded-xl border transition-all ${
                          isChecked
                            ? 'bg-emerald-950/20 border-emerald-500/30'
                            : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <button
                          onClick={() => onToggleRoadmapTask(task.id)}
                          className="flex items-start gap-3 text-left flex-1"
                        >
                          {isChecked ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <div
                              className={`text-sm font-semibold ${
                                isChecked
                                  ? 'line-through text-slate-400'
                                  : 'text-slate-100'
                              }`}
                            >
                              {task.title}
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {task.description}
                            </p>
                          </div>
                        </button>
                        <button
                          onClick={() => onNavigate(task.moduleTarget)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-sky-600 text-xs font-medium text-slate-300 hover:text-white transition-colors shrink-0"
                        >
                          Ir
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Strategy Advice for Capgemini Valencia */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/30">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              Consejo Estratégico para el ADC de Valencia
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </h4>
            <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
              En las entrevistas de prácticas curriculares en Valencia, la parte en francés suele durar entre <strong>10 y 15 minutos</strong> dentro de una entrevista de 30-45 minutos. Si llevas tu <strong>Pitch de 2 minutos</strong>, la explicación de tu <strong>TFG en PyTorch</strong> y tu <strong>motivación por Capgemini</strong> totalmente automatizados con conectores B2 (<em>Tout d'abord, Par ailleurs, Afin de, Bien que ce soit</em>), causarás una impresión de nivel B2 sólido desde el minuto uno.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

