"use client";

import StreakCounter from "@/components/dashboard/StreakCounter";
import ProgressOverview from "@/components/dashboard/ProgressOverview";
import HeatmapCalendar from "@/components/dashboard/HeatmapCalendar";
import ScoreChart from "@/components/dashboard/ScoreChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { getRecommendedChapter, loadProgress, getTodayStr, pullProgressFromServer } from "@/lib/progress";
import { chapters } from "@/data/curriculum";
import { useEffect, useState } from "react";
import Link from "next/link";
import SyncSettings from "@/components/sync/SyncSettings";

export default function Dashboard() {
  const [recommended, setRecommended] = useState<number>(1);
  const [todayChapters, setTodayChapters] = useState<number[]>([]);

  const refreshDashboard = () => {
    setRecommended(getRecommendedChapter());
    const progress = loadProgress();
    const today = getTodayStr();
    const log = progress.dailyLog[today];
    if (log) {
      setTodayChapters(log.chaptersStudied);
    }
  };

  useEffect(() => {
    refreshDashboard();
    pullProgressFromServer().then((merged) => {
      if (merged) refreshDashboard();
    });
  }, []);

  const recommendedChapter = chapters.find((c) => c.id === recommended);

  return (
    <div className="space-y-4 md:space-y-6 max-w-6xl">
      <h1 className="text-2xl font-bold">ダッシュボード</h1>

      <StreakCounter />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProgressOverview />

        <Card>
          <CardHeader>
            <CardTitle className="text-base">次に学ぶべき章</CardTitle>
          </CardHeader>
          <CardContent>
            {recommendedChapter && (
              <div className="space-y-3">
                <div>
                  <p className="font-semibold">第{recommendedChapter.id}章: {recommendedChapter.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{recommendedChapter.description}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {recommendedChapter.topics.map((t) => (
                      <span key={t} className="text-xs bg-muted px-2 py-0.5 rounded">{t}</span>
                    ))}
                  </div>
                </div>
                <Link href={`/lesson/${recommendedChapter.id}`}>
                  <Button className="w-full mt-2">
                    学習を始める <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HeatmapCalendar />
        <ScoreChart />
      </div>

      <SyncSettings onSynced={refreshDashboard} />

      {todayChapters.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">今日学習した章</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {todayChapters.map((chId) => {
                const ch = chapters.find((c) => c.id === chId);
                return ch ? (
                  <Link key={chId} href={`/lesson/${chId}`}>
                    <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                      第{ch.id}章: {ch.title}
                    </span>
                  </Link>
                ) : null;
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
