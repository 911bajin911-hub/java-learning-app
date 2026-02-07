"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Flame, Trophy, BookCheck } from "lucide-react";
import { loadProgress, getStreak, getTodayStr } from "@/lib/progress";
import { useEffect, useState } from "react";

export default function StreakCounter() {
  const [streak, setStreak] = useState(0);
  const [todayExercises, setTodayExercises] = useState(0);
  const [todayAccuracy, setTodayAccuracy] = useState(0);

  useEffect(() => {
    const progress = loadProgress();
    setStreak(getStreak());
    const today = getTodayStr();
    const log = progress.dailyLog[today];
    if (log) {
      setTodayExercises(log.exercisesSolved);
      setTodayAccuracy(log.exercisesSolved > 0 ? Math.round((log.correctAnswers / log.exercisesSolved) * 100) : 0);
    }
  }, []);

  const stats = [
    { icon: Flame, label: "連続学習", value: `${streak}日`, color: "text-orange-500" },
    { icon: BookCheck, label: "今日の問題数", value: `${todayExercises}問`, color: "text-blue-500" },
    { icon: Trophy, label: "今日の正答率", value: `${todayAccuracy}%`, color: "text-yellow-500" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="flex items-center gap-3 pt-6">
            <stat.icon className={`h-8 w-8 ${stat.color}`} />
            <div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
