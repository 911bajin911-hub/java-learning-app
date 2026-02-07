"use client";

import { chapters, phases } from "@/data/curriculum";
import { loadProgress } from "@/lib/progress";
import ChapterCard from "@/components/curriculum/ChapterCard";
import { useEffect, useState } from "react";
import { UserProgress } from "@/types/progress";

export default function CurriculumPage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  return (
    <div className="max-w-4xl space-y-8">
      <h1 className="text-2xl font-bold">カリキュラム</h1>

      {phases.map((phase) => {
        const phaseChapters = chapters.filter((c) => c.phase === phase.phase);
        const completed = progress
          ? phaseChapters.filter((c) => progress.chapters[c.id]?.status === "completed").length
          : 0;

        return (
          <div key={phase.phase}>
            <div className="flex items-center gap-3 mb-4">
              <h2 className={`text-xl font-bold ${phase.color}`}>{phase.label}</h2>
              <span className="text-sm text-muted-foreground">
                {phase.sublabel} — {completed}/{phaseChapters.length} 完了
              </span>
            </div>
            <div className="space-y-3">
              {phaseChapters.map((chapter) => (
                <ChapterCard
                  key={chapter.id}
                  chapter={chapter}
                  progress={progress?.chapters[chapter.id]}
                  exerciseResult={progress?.exerciseResults[chapter.id]}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
