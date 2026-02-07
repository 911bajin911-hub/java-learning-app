export interface ChapterProgress {
  status: "not_started" | "in_progress" | "completed";
  sectionsRead: string[];
  lastAccessedAt: string;
}

export interface ExerciseAnswer {
  correct: boolean;
  userAnswer: string | number[];
  attempts: number;
  lastAttemptAt: string;
}

export interface ExerciseResult {
  score: number;
  total: number;
  answers: {
    [questionId: string]: ExerciseAnswer;
  };
}

export interface DailyLog {
  chaptersStudied: number[];
  exercisesSolved: number;
  correctAnswers: number;
  studyMinutes: number;
}

export interface MistakeEntry {
  questionId: string;
  chapterId: number;
  wrongCount: number;
  lastWrongAt: string;
}

export interface UserProgress {
  chapters: {
    [chapterId: number]: ChapterProgress;
  };
  exerciseResults: {
    [chapterId: number]: ExerciseResult;
  };
  dailyLog: {
    [dateStr: string]: DailyLog;
  };
  mistakes: MistakeEntry[];
}
