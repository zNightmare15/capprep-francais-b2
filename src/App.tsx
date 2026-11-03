import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';
import { Navbar, ActiveTab } from './components/Navbar';
import { DashboardModule } from './components/DashboardModule';
import { DataCampModule } from './components/DataCampModule';
import { CasualConversationModule } from './components/CasualConversationModule';
import { PitchAndCVModule } from './components/PitchAndCVModule';
import { WrittenTestModule } from './components/WrittenTestModule';
import { GrammarHybridModule } from './components/GrammarHybridModule';
import { VocabAndAgileModule } from './components/VocabAndAgileModule';
import { InterviewSimulatorModule } from './components/InterviewSimulatorModule';
import { SurvivalSheetModule } from './components/SurvivalSheetModule';
import {
  StudyProgress,
  loadProgress,
  saveProgress,
  toggleItemInList,
} from './utils/storage';
import { INTERVIEW_VERBS } from './data/verbsAndGrammar';
import { TECH_VOCAB_LIST } from './data/telecomAndTechVocab';
import { INTERVIEW_QUESTIONS } from './data/interviewQuestions';
import { speechService } from './utils/speech';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());
  const [xpToast, setXpToast] = useState<{
    id: number;
    amount: number;
    label: string;
  } | null>(null);

  useEffect(() => {
    speechService.setRate(progress.speechRate);
  }, [progress.speechRate]);

  const updateProgress = (updater: (prev: StudyProgress) => StudyProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveProgress(next);
      return next;
    });
  };

  const handleAddXp = (amount: number, label: string) => {
    updateProgress((prev) => ({
      ...prev,
      xp: (prev.xp || 0) + amount,
    }));
    const toastId = Date.now();
    setXpToast({ id: toastId, amount, label });
    setTimeout(() => {
      setXpToast((current) => (current?.id === toastId ? null : current));
    }, 2200);
  };

  const handleToggleRoadmapTask = (taskId: string) => {
    updateProgress((prev) => ({
      ...prev,
      completedRoadmapTasks: toggleItemInList(
        prev.completedRoadmapTasks,
        taskId
      ),
    }));
  };

  const handleToggleMasteredVerb = (verbId: string) => {
    updateProgress((prev) => ({
      ...prev,
      masteredVerbs: toggleItemInList(prev.masteredVerbs, verbId),
    }));
  };

  const handleToggleMasteredVocab = (vocabId: string) => {
    updateProgress((prev) => ({
      ...prev,
      masteredVocab: toggleItemInList(prev.masteredVocab, vocabId),
    }));
  };

  const handleToggleMasteredQuestion = (questionId: string) => {
    updateProgress((prev) => ({
      ...prev,
      masteredQuestions: toggleItemInList(prev.masteredQuestions, questionId),
    }));
  };

  const handleSaveCustomPitch = (text: string) => {
    updateProgress((prev) => ({
      ...prev,
      savedCustomPitch: text,
    }));
  };

  const handleRecordDrillResult = (isCorrect: boolean) => {
    updateProgress((prev) => ({
      ...prev,
      grammarAttempts: prev.grammarAttempts + 1,
      grammarScore: prev.grammarScore + (isCorrect ? 1 : 0),
    }));
  };

  const handleRateChange = (rate: number) => {
    updateProgress((prev) => ({
      ...prev,
      speechRate: rate,
    }));
  };

  const totalItems =
    INTERVIEW_VERBS.length +
    TECH_VOCAB_LIST.length +
    INTERVIEW_QUESTIONS.length;
  const masteredItems =
    progress.masteredVerbs.length +
    progress.masteredVocab.length +
    progress.masteredQuestions.length;
  const overallMasteryPercent = Math.min(
    100,
    Math.round((masteredItems / totalItems) * 100)
  );

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern text-slate-100 relative pb-24 md:pb-0">
      {/* Floating XP Gain Toast (positioned above iPhone dock on mobile) */}
      {xpToast && (
        <div
          key={xpToast.id}
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 pointer-events-none animate-xp-toast"
        >
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-black text-xs sm:text-sm shadow-2xl shadow-amber-500/30 border border-amber-300/40">
            <Zap className="w-4 h-4 fill-white" />
            <span>+{xpToast.amount} XP</span>
            <span className="font-semibold text-amber-100">
              • {xpToast.label}
            </span>
          </div>
        </div>
      )}

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        speechRate={progress.speechRate}
        onRateChange={handleRateChange}
        overallMasteryPercent={overallMasteryPercent}
        xp={progress.xp || 120}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8">
        {activeTab === 'dashboard' && (
          <DashboardModule
            progress={progress}
            onToggleRoadmapTask={handleToggleRoadmapTask}
            onNavigate={setActiveTab}
            onAddXp={handleAddXp}
          />
        )}

        {activeTab === 'datacamp' && (
          <DataCampModule onAddXp={handleAddXp} />
        )}

        {activeTab === 'casual' && (
          <CasualConversationModule onAddXp={handleAddXp} />
        )}

        {activeTab === 'pitch' && (
          <PitchAndCVModule
            savedCustomPitch={progress.savedCustomPitch}
            onSaveCustomPitch={handleSaveCustomPitch}
            onAddXp={handleAddXp}
          />
        )}

        {activeTab === 'written' && (
          <WrittenTestModule onAddXp={handleAddXp} />
        )}

        {activeTab === 'grammar' && (
          <GrammarHybridModule
            masteredVerbs={progress.masteredVerbs}
            onToggleMasteredVerb={handleToggleMasteredVerb}
            onRecordDrillResult={handleRecordDrillResult}
            onAddXp={handleAddXp}
          />
        )}

        {activeTab === 'vocab' && (
          <VocabAndAgileModule
            masteredVocab={progress.masteredVocab}
            onToggleMasteredVocab={handleToggleMasteredVocab}
            onAddXp={handleAddXp}
          />
        )}

        {activeTab === 'simulator' && (
          <InterviewSimulatorModule
            masteredQuestions={progress.masteredQuestions}
            onToggleMasteredQuestion={handleToggleMasteredQuestion}
            onAddXp={handleAddXp}
          />
        )}

        {activeTab === 'survival' && <SurvivalSheetModule />}
      </main>

      <footer className="border-t border-white/5 py-4 text-center text-xs text-slate-500">
        CapPrep Studio B2 • Diseñado para Samuel Eduardo Ramírez Zambrano (4º Ing. Telemática ETSE-UV → Capgemini ADC Valencia)
      </footer>
    </div>
  );
}

export default App;
