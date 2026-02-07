"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MistakeEntry } from "@/types/progress";
import { chapters } from "@/data/curriculum";
import { RotateCcw, AlertTriangle } from "lucide-react";
import Link from "next/link";

interface MistakeCardProps {
  mistake: MistakeEntry;
}

export default function MistakeCard({ mistake }: MistakeCardProps) {
  const chapter = chapters.find((c) => c.id === mistake.chapterId);
  const lastWrong = new Date(mistake.lastWrongAt).toLocaleDateString("ja-JP");

  return (
    <Card>
      <CardContent className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-4 sm:pt-6">
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-red-50 dark:bg-red-950 shrink-0">
          <AlertTriangle className="h-5 w-5 text-red-500" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-sm truncate">
              第{mistake.chapterId}章: {chapter?.title || "不明"}
            </span>
            <Badge variant="destructive" className="text-xs shrink-0">
              {mistake.wrongCount}回間違い
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            問題ID: {mistake.questionId} ・ 最終: {lastWrong}
          </p>
        </div>

        <Link href={`/exercise/${mistake.chapterId}`}>
          <Button variant="outline" size="sm">
            <RotateCcw className="h-4 w-4 mr-1" /> 再挑戦
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
