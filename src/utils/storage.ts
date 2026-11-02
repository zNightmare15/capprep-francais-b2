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
}

const STORAGE_KEY = 'capprep_samuel_b2_progress_v1';

const defaultProgress: StudyProgress = {
  masteredQuestions: [],
  masteredVocab: [],
  masteredVerbs: [],
  completedRoadmapTasks: ['task-cv-analysis'],
  grammarScore: 0,
  grammarAttempts: 0,
  savedCustomPitch: '',
  interviewNotes: {},
  speechRate: 0.92,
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

