"use client";

import { Flame, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { getStreak } from "@/lib/progress";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [streak, setStreak] = useState(0);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setStreak(getStreak());
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/95 px-4 md:px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-10 md:w-0" />
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-sm">
          <Flame className={streak > 0 ? "h-5 w-5 text-orange-500" : "h-5 w-5 text-muted-foreground"} />
          <span className="font-semibold">{streak}日連続</span>
        </div>
        {mounted && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        )}
      </div>
    </header>
  );
}
