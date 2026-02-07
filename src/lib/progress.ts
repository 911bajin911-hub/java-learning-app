"use client";

import { UserProgress, DailyLog, MistakeEntry, ExerciseAnswer } from "@/types/progress";

const STORAGE_KEY = "java-learning-progress";

function getDefaultProgress(): UserProgress {
  return {
    chapters: {},
    exerciseResults: {},
    dailyLog: {},
    mistakes: [],
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return getDefaultProgress();
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return getDefaultProgress();
    return JSON.parse(data) as UserProgress;
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  syncProgressToServer(progress);
}

async function syncProgressToServer(progress: UserProgress): Promise<void> {
  try {
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(progress),
    });
  } catch {
    // Silently fail - localStorage is the primary store
  }
}

export function getTodayStr(): string {
  const now = new Date();
  return now.toISOString().split("T")[0];
}

export function markSectionRead(chapterId: number, sectionId: string): void {
  const progress = loadProgress();
  if (!progress.chapters[chapterId]) {
    progress.chapters[chapterId] = {
      status: "in_progress",
      sectionsRead: [],
      lastAccessedAt: new Date().toISOString(),
    };
  }
  const chapter = progress.chapters[chapterId];
  if (!chapter.sectionsRead.includes(sectionId)) {
    chapter.sectionsRead.push(sectionId);
  }
  chapter.lastAccessedAt = new Date().toISOString();

  // Update daily log
  const today = getTodayStr();
  if (!progress.dailyLog[today]) {
    progress.dailyLog[today] = { chaptersStudied: [], exercisesSolved: 0, correctAnswers: 0, studyMinutes: 0 };
  }
  if (!progress.dailyLog[today].chaptersStudied.includes(chapterId)) {
    progress.dailyLog[today].chaptersStudied.push(chapterId);
  }

  saveProgress(progress);
}

export function markChapterCompleted(chapterId: number): void {
  const progress = loadProgress();
  if (!progress.chapters[chapterId]) {
    progress.chapters[chapterId] = {
      status: "completed",
      sectionsRead: [],
      lastAccessedAt: new Date().toISOString(),
    };
  } else {
    progress.chapters[chapterId].status = "completed";
    progress.chapters[chapterId].lastAccessedAt = new Date().toISOString();
  }
  saveProgress(progress);
}

export function saveExerciseAnswer(
  chapterId: number,
  questionId: string,
  correct: boolean,
  userAnswer: string | number[],
  totalQuestions: number
): void {
  const progress = loadProgress();

  if (!progress.exerciseResults[chapterId]) {
    progress.exerciseResults[chapterId] = { score: 0, total: totalQuestions, answers: {} };
  }

  const result = progress.exerciseResults[chapterId];
  const existing = result.answers[questionId];

  result.answers[questionId] = {
    correct,
    userAnswer,
    attempts: existing ? existing.attempts + 1 : 1,
    lastAttemptAt: new Date().toISOString(),
  };

  // Recalculate score
  result.total = totalQuestions;
  result.score = Object.values(result.answers).filter((a) => a.correct).length;

  // Update daily log
  const today = getTodayStr();
  if (!progress.dailyLog[today]) {
    progress.dailyLog[today] = { chaptersStudied: [], exercisesSolved: 0, correctAnswers: 0, studyMinutes: 0 };
  }
  progress.dailyLog[today].exercisesSolved += 1;
  if (correct) progress.dailyLog[today].correctAnswers += 1;

  // Update mistakes
  if (!correct) {
    const mistakeIdx = progress.mistakes.findIndex(
      (m) => m.questionId === questionId && m.chapterId === chapterId
    );
    if (mistakeIdx >= 0) {
      progress.mistakes[mistakeIdx].wrongCount += 1;
      progress.mistakes[mistakeIdx].lastWrongAt = new Date().toISOString();
    } else {
      progress.mistakes.push({
        questionId,
        chapterId,
        wrongCount: 1,
        lastWrongAt: new Date().toISOString(),
      });
    }
  } else {
    // Remove from mistakes if answered correctly
    progress.mistakes = progress.mistakes.filter(
      (m) => !(m.questionId === questionId && m.chapterId === chapterId)
    );
  }

  saveProgress(progress);
}

export function getStreak(): number {
  const progress = loadProgress();
  const today = new Date();
  let streak = 0;
  let date = new Date(today);

  // Check if today has activity
  const todayStr = getTodayStr();
  if (progress.dailyLog[todayStr]) {
    streak = 1;
    date.setDate(date.getDate() - 1);
  }

  while (true) {
    const dateStr = date.toISOString().split("T")[0];
    if (progress.dailyLog[dateStr]) {
      streak++;
      date.setDate(date.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

export function getRecommendedChapter(): number {
  const progress = loadProgress();
  for (let i = 1; i <= 26; i++) {
    const ch = progress.chapters[i];
    if (!ch || ch.status === "not_started") return i;
    if (ch.status === "in_progress") return i;
  }
  return 1;
}

export function addStudyMinutes(minutes: number): void {
  const progress = loadProgress();
  const today = getTodayStr();
  if (!progress.dailyLog[today]) {
    progress.dailyLog[today] = { chaptersStudied: [], exercisesSolved: 0, correctAnswers: 0, studyMinutes: 0 };
  }
  progress.dailyLog[today].studyMinutes += minutes;
  saveProgress(progress);
}
