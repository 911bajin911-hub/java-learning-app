"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CurriculumChapter } from "@/data/curriculum";
import { ChapterProgress, ExerciseResult } from "@/types/progress";
import { Circle, Clock, CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface ChapterCardProps {
  chapter: CurriculumChapter;
  progress?: ChapterProgress;
  exerciseResult?: ExerciseResult;
}

export default function ChapterCard({ chapter, progress, exerciseResult }: ChapterCardProps) {
  const status = progress?.status ?? "not_started";

  const statusConfig = {
    not_started: { icon: Circle, label: "未着手", color: "text-muted-foreground" },
    in_progress: { icon: Clock, label: "学習中", color: "text-blue-500" },
    completed: { icon: CheckCircle2, label: "完了", color: "text-emerald-500" },
  };

  const { icon: StatusIcon, color } = statusConfig[status];

  return (
    <Link href={`/lesson/${chapter.id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="flex items-start gap-3 sm:gap-4 pt-4 sm:pt-6">
          <div className="flex flex-col items-center gap-1">
            <div className={`flex items-center justify-center h-10 w-10 rounded-full border-2 ${
              status === "completed" ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950" :
              status === "in_progress" ? "border-blue-500 bg-blue-50 dark:bg-blue-950" :
              "border-muted-foreground/30"
            }`}>
              <span className="font-bold text-sm">{chapter.id}</span>
            </div>
            <StatusIcon className={`h-4 w-4 ${color}`} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold truncate">{chapter.title}</h3>
              <Badge variant="outline" className="shrink-0 text-xs">
                {chapter.phaseLabel}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{chapter.description}</p>
            <div className="flex flex-wrap gap-1">
              {chapter.topics.slice(0, 4).map((t) => (
                <span key={t} className="text-xs bg-muted px-1.5 py-0.5 rounded">{t}</span>
              ))}
              {chapter.topics.length > 4 && (
                <span className="text-xs text-muted-foreground">+{chapter.topics.length - 4}</span>
              )}
            </div>
          </div>

          {exerciseResult && exerciseResult.total > 0 && (
            <div className="text-right shrink-0">
              <p className="text-lg font-bold">{exerciseResult.score}/{exerciseResult.total}</p>
              <p className="text-xs text-muted-foreground">正答</p>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
