import React, { useState, useEffect } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { DashboardModule } from './components/DashboardModule';
import { PitchAndCVModule } from './components/PitchAndCVModule';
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
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        speechRate={progress.speechRate}
        onRateChange={handleRateChange}
        overallMasteryPercent={overallMasteryPercent}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'dashboard' && (
          <DashboardModule
            progress={progress}
            onToggleRoadmapTask={handleToggleRoadmapTask}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'pitch' && (
          <PitchAndCVModule
            savedCustomPitch={progress.savedCustomPitch}
            onSaveCustomPitch={handleSaveCustomPitch}
          />
        )}

        {activeTab === 'grammar' && (
          <GrammarHybridModule
            masteredVerbs={progress.masteredVerbs}
            onToggleMasteredVerb={handleToggleMasteredVerb}
            onRecordDrillResult={handleRecordDrillResult}
          />
        )}

        {activeTab === 'vocab' && (
          <VocabAndAgileModule
            masteredVocab={progress.masteredVocab}
            onToggleMasteredVocab={handleToggleMasteredVocab}
          />
        )}

        {activeTab === 'simulator' && (
          <InterviewSimulatorModule
            masteredQuestions={progress.masteredQuestions}
            onToggleMasteredQuestion={handleToggleMasteredQuestion}
          />
        )}

        {activeTab === 'survival' && <SurvivalSheetModule />}
      </main>

      <footer className="border-t border-slate-900 py-4 text-center text-xs text-slate-500">
        CapPrep Français B2 • Creado a medida para Samuel Eduardo Ramírez Zambrano (4º Ing. Telemática ETSE-UV → Capgemini ADC Valencia)
      </footer>
    </div>
  );
}

export default App;

