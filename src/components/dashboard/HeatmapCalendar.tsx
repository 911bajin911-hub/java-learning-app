"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { loadProgress } from "@/lib/progress";
import { useEffect, useState } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

function getIntensity(count: number): string {
  if (count === 0) return "bg-muted";
  if (count <= 2) return "bg-emerald-200 dark:bg-emerald-900";
  if (count <= 5) return "bg-emerald-400 dark:bg-emerald-700";
  if (count <= 10) return "bg-emerald-500 dark:bg-emerald-600";
  return "bg-emerald-700 dark:bg-emerald-500";
}

export default function HeatmapCalendar() {
  const [calendarData, setCalendarData] = useState<{ date: string; count: number }[]>([]);

  useEffect(() => {
    const progress = loadProgress();
    const today = new Date();
    const data: { date: string; count: number }[] = [];

    // Last 20 weeks (140 days)
    for (let i = 139; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const log = progress.dailyLog[dateStr];
      const count = log ? log.exercisesSolved + log.chaptersStudied.length : 0;
      data.push({ date: dateStr, count });
    }
    setCalendarData(data);
  }, []);

  // Group by weeks
  const weeks: { date: string; count: number }[][] = [];
  let currentWeek: { date: string; count: number }[] = [];

  calendarData.forEach((day, i) => {
    const dayOfWeek = new Date(day.date).getDay();
    if (i === 0) {
      // Pad beginning of first week
      for (let j = 0; j < dayOfWeek; j++) {
        currentWeek.push({ date: "", count: -1 });
      }
    }
    currentWeek.push(day);
    if (dayOfWeek === 6 || i === calendarData.length - 1) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">学習カレンダー</CardTitle>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="flex gap-0.5 overflow-x-auto">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-0.5">
                {week.map((day, di) => (
                  <Tooltip key={di}>
                    <TooltipTrigger asChild>
                      <div
                        className={`h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-sm ${day.count < 0 ? "bg-transparent" : getIntensity(day.count)}`}
                      />
                    </TooltipTrigger>
                    {day.count >= 0 && (
                      <TooltipContent>
                        <p className="text-xs">{day.date}: {day.count}件の活動</p>
                      </TooltipContent>
                    )}
                  </Tooltip>
                ))}
              </div>
            ))}
          </div>
        </TooltipProvider>
        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
          <span>少ない</span>
          <div className="h-3 w-3 rounded-sm bg-muted" />
          <div className="h-3 w-3 rounded-sm bg-emerald-200" />
          <div className="h-3 w-3 rounded-sm bg-emerald-400" />
          <div className="h-3 w-3 rounded-sm bg-emerald-500" />
          <div className="h-3 w-3 rounded-sm bg-emerald-700" />
          <span>多い</span>
        </div>
      </CardContent>
    </Card>
  );
}
