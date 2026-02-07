"use client";

import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, Circle } from "lucide-react";

interface ExerciseNavProps {
  total: number;
  current: number;
  results: { [index: number]: boolean | null };
  onSelect: (index: number) => void;
}

export default function ExerciseNav({ total, current, results, onSelect }: ExerciseNavProps) {
  return (
    <div className="flex flex-wrap gap-1.5 sm:gap-2">
      {Array.from({ length: total }, (_, i) => {
        const result = results[i];
        return (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={cn(
              "flex items-center justify-center h-7 w-7 sm:h-9 sm:w-9 rounded-full text-xs sm:text-sm font-medium transition-colors border-2",
              i === current && "ring-2 ring-primary ring-offset-1 sm:ring-offset-2",
              result === true && "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
              result === false && "border-red-500 bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
              result === null && "border-muted-foreground/30 hover:border-primary/50"
            )}
          >
            {result === true ? (
              <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            ) : result === false ? (
              <XCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            ) : (
              i + 1
            )}
          </button>
        );
      })}
    </div>
  );
}
