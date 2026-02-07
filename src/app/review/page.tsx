"use client";

import { useEffect, useState } from "react";
import { loadProgress } from "@/lib/progress";
import { MistakeEntry } from "@/types/progress";
import { chapters } from "@/data/curriculum";
import MistakeCard from "@/components/review/MistakeCard";
import { Button } from "@/components/ui/button";
import { BookOpen, Filter } from "lucide-react";

export default function ReviewPage() {
  const [mistakes, setMistakes] = useState<MistakeEntry[]>([]);
  const [filterChapter, setFilterChapter] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<"count" | "recent">("count");

  useEffect(() => {
    const progress = loadProgress();
    setMistakes(progress.mistakes);
  }, []);

  let filtered = filterChapter
    ? mistakes.filter((m) => m.chapterId === filterChapter)
    : mistakes;

  if (sortBy === "count") {
    filtered = [...filtered].sort((a, b) => b.wrongCount - a.wrongCount);
  } else {
    filtered = [...filtered].sort(
      (a, b) => new Date(b.lastWrongAt).getTime() - new Date(a.lastWrongAt).getTime()
    );
  }

  const chaptersWithMistakes = [...new Set(mistakes.map((m) => m.chapterId))].sort();

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">復習・間違いノート</h1>

      {mistakes.length === 0 ? (
        <div className="text-center py-16">
          <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">間違いノートは空です</h2>
          <p className="text-muted-foreground">
            練習問題で間違えた問題がここに記録されます。
          </p>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Button
              variant={filterChapter === null ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterChapter(null)}
            >
              すべて ({mistakes.length})
            </Button>
            {chaptersWithMistakes.map((chId) => {
              const ch = chapters.find((c) => c.id === chId);
              const count = mistakes.filter((m) => m.chapterId === chId).length;
              return (
                <Button
                  key={chId}
                  variant={filterChapter === chId ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterChapter(chId)}
                >
                  第{chId}章 ({count})
                </Button>
              );
            })}
          </div>

          <div className="flex gap-2 mb-4">
            <Button
              variant={sortBy === "count" ? "default" : "outline"}
              size="sm"
              onClick={() => setSortBy("count")}
            >
              間違い回数順
            </Button>
            <Button
              variant={sortBy === "recent" ? "default" : "outline"}
              size="sm"
              onClick={() => setSortBy("recent")}
            >
              最近の間違い順
            </Button>
          </div>

          <div className="space-y-3">
            {filtered.map((mistake) => (
              <MistakeCard key={`${mistake.chapterId}-${mistake.questionId}`} mistake={mistake} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
