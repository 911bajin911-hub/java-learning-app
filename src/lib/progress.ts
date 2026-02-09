"use client";

import { UserProgress } from "@/types/progress";
import { getSyncCode } from "@/lib/sync";

const STORAGE_KEY = "java-learning-progress";
const UPDATED_AT_KEY = "java-learning-progress-updatedAt";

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
  const now = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  localStorage.setItem(UPDATED_AT_KEY, now);
  syncProgressToServer(progress, now);
}

async function syncProgressToServer(progress: UserProgress, updatedAt: string): Promise<void> {
  try {
    const syncCode = getSyncCode();
    if (!syncCode) return;

    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: syncCode, data: progress, updatedAt }),
    });
  } catch {
    // Silently fail - localStorage is the primary store
  }
}

export async function pullProgressFromServer(): Promise<UserProgress | null> {
  try {
    const syncCode = getSyncCode();
    if (!syncCode) return null;

    const res = await fetch(`/api/progress?code=${syncCode}`);
    if (!res.ok) return null;

    const result = await res.json();
    if (!result.data) return null;

    const remoteData: UserProgress = result.data;
    const remoteUpdatedAt: string = result.updatedAt || "";
    const localUpdatedAt = localStorage.getItem(UPDATED_AT_KEY) || "";

    if (remoteUpdatedAt > localUpdatedAt) {
      const merged = mergeProgress(loadProgress(), remoteData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      localStorage.setItem(UPDATED_AT_KEY, remoteUpdatedAt);
      return merged;
    }

    return null;
  } catch {
    return null;
  }
}

function mergeProgress(local: UserProgress, remote: UserProgress): UserProgress {
  const merged: UserProgress = {
    chapters: { ...local.chapters },
    exerciseResults: { ...local.exerciseResults },
    dailyLog: { ...local.dailyLog },
    mistakes: [...local.mistakes],
  };

  // chapters: merge with union of sectionsRead, prefer more advanced status
  for (const [id, remoteCh] of Object.entries(remote.chapters)) {
    const chId = Number(id);
    const localCh = merged.chapters[chId];
    if (!localCh) {
      merged.chapters[chId] = remoteCh;
    } else {
      const betterStatus =
        remoteCh.status === "completed" || localCh.status === "completed"
          ? "completed"
          : remoteCh.status === "in_progress" || localCh.status === "in_progress"
            ? "in_progress"
            : "not_started";
      const newer = remoteCh.lastAccessedAt > localCh.lastAccessedAt ? remoteCh : localCh;
      merged.chapters[chId] = {
        ...newer,
        sectionsRead: [...new Set([...localCh.sectionsRead, ...remoteCh.sectionsRead])],
        status: betterStatus,
      };
    }
  }

  // exerciseResults: merge answers, prefer latest attempt
  for (const [id, remoteEx] of Object.entries(remote.exerciseResults)) {
    const chId = Number(id);
    const localEx = merged.exerciseResults[chId];
    if (!localEx) {
      merged.exerciseResults[chId] = remoteEx;
    } else {
      const mergedAnswers = { ...localEx.answers };
      for (const [qId, remoteAns] of Object.entries(remoteEx.answers)) {
        const localAns = mergedAnswers[qId];
        if (!localAns || remoteAns.lastAttemptAt > localAns.lastAttemptAt) {
          mergedAnswers[qId] = {
            ...remoteAns,
            attempts: Math.max(remoteAns.attempts, localAns?.attempts || 0),
          };
        }
      }
      const score = Object.values(mergedAnswers).filter((a) => a.correct).length;
      merged.exerciseResults[chId] = {
        score,
        total: Math.max(localEx.total, remoteEx.total),
        answers: mergedAnswers,
      };
    }
  }

  // dailyLog: take larger values
  for (const [date, remoteLog] of Object.entries(remote.dailyLog)) {
    const localLog = merged.dailyLog[date];
    if (!localLog) {
      merged.dailyLog[date] = remoteLog;
    } else {
      merged.dailyLog[date] = {
        chaptersStudied: [...new Set([...localLog.chaptersStudied, ...remoteLog.chaptersStudied])],
        exercisesSolved: Math.max(localLog.exercisesSolved, remoteLog.exercisesSolved),
        correctAnswers: Math.max(localLog.correctAnswers, remoteLog.correctAnswers),
        studyMinutes: Math.max(localLog.studyMinutes, remoteLog.studyMinutes),
      };
    }
  }

  // mistakes: merge by chapterId + questionId
  const mistakeMap = new Map<string, (typeof merged.mistakes)[0]>();
  for (const m of [...merged.mistakes, ...remote.mistakes]) {
    const key = `${m.chapterId}:${m.questionId}`;
    const existing = mistakeMap.get(key);
    if (!existing || m.lastWrongAt > existing.lastWrongAt) {
      mistakeMap.set(key, {
        ...m,
        wrongCount: Math.max(m.wrongCount, existing?.wrongCount || 0),
      });
    }
  }
  merged.mistakes = Array.from(mistakeMap.values());

  return merged;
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
