"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, RotateCcw, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ResultSummaryProps {
  chapterId: number;
  score: number;
  total: number;
  onRetry: () => void;
}

export default function ResultSummary({ chapterId, score, total, onRetry }: ResultSummaryProps) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  let message = "";
  let color = "";
  if (percentage >= 80) {
    message = "素晴らしい成績です！";
    color = "text-emerald-500";
  } else if (percentage >= 60) {
    message = "よく頑張りました！もう少し復習しましょう。";
    color = "text-yellow-500";
  } else {
    message = "レッスンを復習してからもう一度挑戦しましょう。";
    color = "text-red-500";
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <Trophy className={`h-12 w-12 mx-auto mb-2 ${color}`} />
        <CardTitle>結果</CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <div>
          <p className="text-4xl font-bold">{score}/{total}</p>
          <p className="text-lg text-muted-foreground">{percentage}% 正解</p>
        </div>
        <p className={`font-medium ${color}`}>{message}</p>
        <div className="flex gap-2 justify-center">
          <Button variant="outline" onClick={onRetry}>
            <RotateCcw className="h-4 w-4 mr-1" /> もう一度
          </Button>
          {chapterId < 26 && (
            <Link href={`/lesson/${chapterId + 1}`}>
              <Button>
                次の章へ <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
