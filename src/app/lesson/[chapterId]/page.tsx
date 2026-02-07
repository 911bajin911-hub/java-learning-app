"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { chapters } from "@/data/curriculum";
import { Chapter } from "@/types/lesson";
import { loadProgress, markSectionRead, markChapterCompleted } from "@/lib/progress";
import LessonContent from "@/components/lesson/LessonContent";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";

async function loadLessonModule(id: number): Promise<Chapter | null> {
  try {
    const mod = await import(`@/data/lessons/chapter${id}`);
    const key = Object.keys(mod).find((k) => k.startsWith("chapter"));
    return key ? (mod[key] as Chapter) : null;
  } catch {
    return null;
  }
}

export default function LessonPage() {
  const params = useParams();
  const chapterId = Number(params.chapterId);
  const [lesson, setLesson] = useState<Chapter | null>(null);
  const [readSections, setReadSections] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const chapterInfo = chapters.find((c) => c.id === chapterId);

  useEffect(() => {
    const loadLesson = async () => {
      setLoading(true);
      const loaded = await loadLessonModule(chapterId);
      setLesson(loaded);

      const progress = loadProgress();
      const chProgress = progress.chapters[chapterId];
      if (chProgress) {
        setReadSections(chProgress.sectionsRead);
      }
      setLoading(false);
    };
    loadLesson();
  }, [chapterId]);

  const handleMarkRead = (sectionId: string) => {
    markSectionRead(chapterId, sectionId);
    setReadSections((prev) => {
      if (prev.includes(sectionId)) return prev;
      const next = [...prev, sectionId];
      // Check if all sections are read
      if (lesson && next.length >= lesson.sections.length) {
        markChapterCompleted(chapterId);
      }
      return next;
    });
  };

  if (loading) {
    return (
      <div className="max-w-4xl">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/3" />
          <div className="h-4 bg-muted rounded w-2/3" />
          <div className="h-64 bg-muted rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-2 mb-4 md:mb-6">
        <Link href="/curriculum">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-1" /> <span className="hidden sm:inline">カリキュラム</span><span className="sm:hidden">戻る</span>
          </Button>
        </Link>
      </div>

      <div className="mb-6 md:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
          <h1 className="text-xl md:text-2xl font-bold">第{chapterId}章: {chapterInfo?.title}</h1>
          {chapterInfo && (
            <Badge variant="outline" className="w-fit">{chapterInfo.phaseLabel}</Badge>
          )}
        </div>
        <p className="text-muted-foreground">{chapterInfo?.description}</p>

        {lesson && (
          <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            <span>{readSections.length}/{lesson.sections.length} セクション読了</span>
          </div>
        )}
      </div>

      {/* Section navigation */}
      {lesson && (
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 md:mb-8 p-3 sm:p-4 bg-muted/50 rounded-lg">
          {lesson.sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-full transition-colors ${
                readSections.includes(s.id)
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
                  : "bg-background hover:bg-accent"
              }`}
            >
              {s.title}
            </a>
          ))}
        </div>
      )}

      {lesson ? (
        <LessonContent
          sections={lesson.sections}
          readSections={readSections}
          onMarkRead={handleMarkRead}
        />
      ) : (
        <div className="text-center py-16">
          <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">この章の教材は準備中です</h2>
          <p className="text-muted-foreground">まもなく公開予定です。他の章から学習を始めましょう。</p>
          <Link href="/curriculum">
            <Button className="mt-4">カリキュラムに戻る</Button>
          </Link>
        </div>
      )}

      {/* Bottom navigation */}
      <div className="flex justify-between items-center mt-8 md:mt-12 pt-4 md:pt-6 border-t">
        {chapterId > 1 ? (
          <Link href={`/lesson/${chapterId - 1}`}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" /> <span className="hidden sm:inline">前の章</span><span className="sm:hidden">前</span>
            </Button>
          </Link>
        ) : <div />}
        <Link href={`/exercise/${chapterId}`}>
          <Button size="sm">
            <span className="hidden sm:inline">練習問題に挑戦</span><span className="sm:hidden">練習問題</span> <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
