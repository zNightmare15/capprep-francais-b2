export interface StudyProgress {
  masteredQuestions: string[];
  masteredVocab: string[];
  masteredVerbs: string[];
  completedRoadmapTasks: string[];
  grammarScore: number;
  grammarAttempts: number;
  savedCustomPitch: string;
  interviewNotes: Record<string, string>;
  speechRate: number;
  xp: number;
  bestMatchTimeSec: number | null;
}

const STORAGE_KEY = 'capprep_samuel_b2_progress_v2';

const defaultProgress: StudyProgress = {
  masteredQuestions: [],
  masteredVocab: [],
  masteredVerbs: [],
  completedRoadmapTasks: ['w1-t1'],
  grammarScore: 0,
  grammarAttempts: 0,
  savedCustomPitch: '',
  interviewNotes: {},
  speechRate: 0.92,
  xp: 120,
  bestMatchTimeSec: null,
};

export function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: StudyProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function toggleItemInList(list: string[], id: string): string[] {
  if (list.includes(id)) {
    return list.filter((item) => item !== id);
  }
  return [...list, id];
}

export function getRankInfo(xp: number) {
  if (xp < 250) {
    return {
      level: 1,
      title: 'Candidat Junior (A2+)',
      nextXp: 250,
      color: 'from-sky-400 to-blue-500',
    };
  }
  if (xp < 550) {
    return {
      level: 2,
      title: 'Ingénieur Télématique (B1)',
      nextXp: 550,
      color: 'from-cyan-400 to-indigo-500',
    };
  }
  if (xp < 900) {
    return {
      level: 3,
      title: 'Développeur Agile (B1+)',
      nextXp: 900,
      color: 'from-indigo-400 to-purple-500',
    };
  }
  if (xp < 1400) {
    return {
      level: 4,
      title: 'Consultant Capgemini B2',
      nextXp: 1400,
      color: 'from-emerald-400 to-teal-500',
    };
  }
  return {
    level: 5,
    title: 'Master ADC Valencia (B2+)',
    nextXp: 2000,
    color: 'from-amber-400 to-orange-500',
  };
}
