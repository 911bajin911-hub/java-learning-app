"use client";

import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { chapters, phases } from "@/data/curriculum";
import { loadProgress } from "@/lib/progress";
import { useEffect, useState } from "react";

export default function ProgressOverview() {
  const [phaseProgress, setPhaseProgress] = useState<{ phase: number; label: string; completed: number; total: number }[]>([]);

  useEffect(() => {
    const progress = loadProgress();
    const result = phases.map((p) => {
      const phaseChapters = chapters.filter((c) => c.phase === p.phase);
      const completed = phaseChapters.filter(
        (c) => progress.chapters[c.id]?.status === "completed"
      ).length;
      return {
        phase: p.phase,
        label: p.label,
        completed,
        total: phaseChapters.length,
      };
    });
    setPhaseProgress(result);
  }, []);

  const totalCompleted = phaseProgress.reduce((s, p) => s + p.completed, 0);
  const totalChapters = phaseProgress.reduce((s, p) => s + p.total, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">全体進捗</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>全体</span>
            <span>{totalCompleted}/{totalChapters} 章完了</span>
          </div>
          <Progress value={totalChapters > 0 ? (totalCompleted / totalChapters) * 100 : 0} />
        </div>
        {phaseProgress.map((p) => (
          <div key={p.phase}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-muted-foreground">{p.label}</span>
              <span className="text-muted-foreground">{p.completed}/{p.total}</span>
            </div>
            <Progress value={p.total > 0 ? (p.completed / p.total) * 100 : 0} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
