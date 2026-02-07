"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { chapters } from "@/data/curriculum";
import { Exercise } from "@/types/exercise";
import { saveExerciseAnswer } from "@/lib/progress";
import MultipleChoice from "@/components/exercise/MultipleChoice";
import FillInBlank from "@/components/exercise/FillInBlank";
import CodeWriting from "@/components/exercise/CodeWriting";
import ExerciseNav from "@/components/exercise/ExerciseNav";
import ResultSummary from "@/components/exercise/ResultSummary";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, ListChecks, Smartphone } from "lucide-react";
import Link from "next/link";

async function loadExercises(id: number): Promise<Exercise[]> {
  try {
    const mod = await import(`@/data/exercises/chapter${id}`);
    const key = Object.keys(mod).find((k) => k.includes("Exercises"));
    return key ? (mod[key] as Exercise[]) : [];
  } catch {
    return [];
  }
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

export default function ExercisePage() {
  const params = useParams();
  const chapterId = Number(params.chapterId);
  const chapterInfo = chapters.find((c) => c.id === chapterId);
  const isMobile = useIsMobile();

  const [allExercises, setAllExercises] = useState<Exercise[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<{ [index: number]: boolean | null }>({});
  const [showSummary, setShowSummary] = useState(false);
  const [loading, setLoading] = useState(true);
  const [key, setKey] = useState(0);
  const [mobileMode, setMobileMode] = useState(false);

  useEffect(() => {
    loadExercises(chapterId).then((ex) => {
      setAllExercises(ex);
      setLoading(false);
    });
  }, [chapterId, key]);

  // Filter exercises based on mode
  useEffect(() => {
    const filtered = mobileMode
      ? allExercises.filter((e) => e.type !== "code_writing")
      : allExercises;
    setExercises(filtered);
    const init: { [i: number]: boolean | null } = {};
    filtered.forEach((_, i) => { init[i] = null; });
    setResults(init);
    setCurrentIndex(0);
    setShowSummary(false);
  }, [allExercises, mobileMode]);

  // Auto-enable mobile mode on mobile devices
  useEffect(() => {
    if (isMobile) setMobileMode(true);
  }, [isMobile]);

  const handleAnswer = useCallback(
    (correct: boolean, userAnswer: string | number[]) => {
      const exercise = exercises[currentIndex];
      setResults((prev) => ({ ...prev, [currentIndex]: correct }));
      saveExerciseAnswer(chapterId, exercise.id, correct, userAnswer, exercises.length);
    },
    [chapterId, currentIndex, exercises]
  );

  const handleNext = () => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setShowSummary(false);
    setKey((k) => k + 1);
    setLoading(true);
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

  if (exercises.length === 0) {
    return (
      <div className="max-w-4xl">
        <div className="flex items-center gap-2 mb-6">
          <Link href={`/lesson/${chapterId}`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" /> レッスンに戻る
            </Button>
          </Link>
        </div>
        <div className="text-center py-16">
          <ListChecks className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">
            第{chapterId}章: {chapterInfo?.title} - 練習問題
          </h1>
          <p className="text-muted-foreground">この章の練習問題は準備中です。</p>
          <Link href="/curriculum">
            <Button className="mt-4">カリキュラムに戻る</Button>
          </Link>
        </div>
      </div>
    );
  }

  const score = Object.values(results).filter((r) => r === true).length;

  if (showSummary) {
    return (
      <div className="max-w-4xl py-4 md:py-8">
        <ResultSummary
          chapterId={chapterId}
          score={score}
          total={exercises.length}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  const currentExercise = exercises[currentIndex];

  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-2 mb-4 md:mb-6">
        <Link href={`/lesson/${chapterId}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-1" /> <span className="hidden sm:inline">レッスンに戻る</span><span className="sm:hidden">戻る</span>
          </Button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 md:mb-6">
        <div>
          <h1 className="text-lg md:text-xl font-bold">
            第{chapterId}章: {chapterInfo?.title}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            問題 {currentIndex + 1} / {exercises.length}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={mobileMode ? "default" : "outline"}
            size="sm"
            onClick={() => setMobileMode(!mobileMode)}
            className="text-xs"
          >
            <Smartphone className="h-3.5 w-3.5 mr-1" />
            {mobileMode ? "携帯モード" : "全問題"}
          </Button>
          <Badge variant="outline" className="text-xs shrink-0">
            {currentExercise.type === "multiple_choice" && "選択式"}
            {currentExercise.type === "fill_in_blank" && "穴埋め"}
            {currentExercise.type === "code_writing" && "コード記述"}
          </Badge>
        </div>
      </div>

      <ExerciseNav
        total={exercises.length}
        current={currentIndex}
        results={results}
        onSelect={setCurrentIndex}
      />

      <div className="mt-4 md:mt-6 mb-6 md:mb-8">
        {currentExercise.type === "multiple_choice" && (
          <MultipleChoice
            key={`mc-${currentIndex}-${key}`}
            question={currentExercise}
            onAnswer={handleAnswer}
          />
        )}
        {currentExercise.type === "fill_in_blank" && (
          <FillInBlank
            key={`fb-${currentIndex}-${key}`}
            question={currentExercise}
            onAnswer={handleAnswer}
          />
        )}
        {currentExercise.type === "code_writing" && (
          <CodeWriting
            key={`cw-${currentIndex}-${key}`}
            question={currentExercise}
            onAnswer={handleAnswer}
          />
        )}
      </div>

      <div className="flex justify-between pt-4 border-t">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
        >
          <ArrowLeft className="h-4 w-4 mr-1" /> <span className="hidden sm:inline">前の問題</span><span className="sm:hidden">前</span>
        </Button>
        <Button size="sm" onClick={handleNext}>
          <span className="hidden sm:inline">{currentIndex === exercises.length - 1 ? "結果を見る" : "次の問題"}</span>
          <span className="sm:hidden">{currentIndex === exercises.length - 1 ? "結果" : "次"}</span>
          <ArrowRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
