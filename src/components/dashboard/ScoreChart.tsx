"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { loadProgress } from "@/lib/progress";
import { chapters } from "@/data/curriculum";
import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface ChartData {
  name: string;
  score: number;
}

export default function ScoreChart() {
  const [data, setData] = useState<ChartData[]>([]);

  useEffect(() => {
    const progress = loadProgress();
    const chartData: ChartData[] = [];
    for (const chapter of chapters) {
      const result = progress.exerciseResults[chapter.id];
      if (result && result.total > 0) {
        chartData.push({
          name: `第${chapter.id}章`,
          score: Math.round((result.score / result.total) * 100),
        });
      }
    }
    setData(chartData);
  }, []);

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">成績推移</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground py-8 text-center">
            練習問題を解くと、ここにスコアの推移が表示されます。
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">成績推移</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" fontSize={12} />
            <YAxis domain={[0, 100]} fontSize={12} />
            <Tooltip formatter={(value) => [`${value}%`, "正答率"]} />
            <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
