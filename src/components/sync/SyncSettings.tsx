"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Copy, Check, Smartphone } from "lucide-react";
import { getSyncCode, setSyncCode, generateSyncCode } from "@/lib/sync";
import { pullProgressFromServer, loadProgress, saveProgress } from "@/lib/progress";

interface SyncSettingsProps {
  onSynced?: () => void;
}

export default function SyncSettings({ onSynced }: SyncSettingsProps) {
  const [code, setCode] = useState<string | null>(null);
  const [inputCode, setInputCode] = useState("");
  const [status, setStatus] = useState<"idle" | "syncing" | "success" | "error">("idle");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCode(getSyncCode());
  }, []);

  const handleGenerate = () => {
    const newCode = generateSyncCode();
    setSyncCode(newCode);
    setCode(newCode);
    // Push current local data to server with new code
    const progress = loadProgress();
    saveProgress(progress);
  };

  const handleConnect = () => {
    const trimmed = inputCode.trim().toUpperCase();
    if (trimmed.length !== 6) return;
    setSyncCode(trimmed);
    setCode(trimmed);
    setInputCode("");
    handleSync();
  };

  const handleSync = async () => {
    setStatus("syncing");
    try {
      const merged = await pullProgressFromServer();
      if (merged) {
        saveProgress(merged);
      }
      setStatus("success");
      onSynced?.();
      setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  const handleCopy = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Smartphone className="h-4 w-4" />
          デバイス同期
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {!code ? (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              同期コードを作成すると、PCと携帯で学習進捗を共有できます。
            </p>
            <Button onClick={handleGenerate} size="sm" className="w-full">
              同期コードを作成
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">または</span>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="コードを入力"
                maxLength={6}
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                className="flex-1 rounded-md border bg-background px-3 py-2 text-sm font-mono tracking-widest text-center uppercase"
              />
              <Button
                onClick={handleConnect}
                size="sm"
                variant="outline"
                disabled={inputCode.trim().length !== 6}
              >
                接続
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">同期コード:</span>
              <div className="flex items-center gap-2">
                <code className="rounded bg-muted px-3 py-1 font-mono text-lg tracking-widest">
                  {code}
                </code>
                <Button variant="ghost" size="sm" onClick={handleCopy} className="h-8 w-8 p-0">
                  {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              別のデバイスでこのコードを入力すると進捗が同期されます。
            </p>
            <Button
              onClick={handleSync}
              size="sm"
              variant="outline"
              className="w-full"
              disabled={status === "syncing"}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${status === "syncing" ? "animate-spin" : ""}`} />
              {status === "syncing" ? "同期中..." : status === "success" ? "同期完了!" : status === "error" ? "同期失敗" : "今すぐ同期"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
