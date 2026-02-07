"use client";

import { useState } from "react";
import { CodeWritingQuestion } from "@/types/exercise";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, XCircle, Eye, EyeOff } from "lucide-react";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

interface CodeWritingProps {
  question: CodeWritingQuestion;
  onAnswer: (correct: boolean, userAnswer: string) => void;
}

type SelfEval = "understood" | "mostly" | "not_understood";

export default function CodeWriting({ question, onAnswer }: CodeWritingProps) {
  const [code, setCode] = useState(question.starterCode || "");
  const [showAnswer, setShowAnswer] = useState(false);
  const [selfEval, setSelfEval] = useState<SelfEval | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (evaluation: SelfEval) => {
    setSelfEval(evaluation);
    setSubmitted(true);

    // Check keywords
    let keywordPass = true;
    if (question.keywords) {
      keywordPass = question.keywords.every((kw) => code.includes(kw));
    }

    const correct = evaluation === "understood" && keywordPass;
    onAnswer(correct, code);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm">{question.description}</p>

      {question.expectedOutput && (
        <div className="bg-muted p-3 rounded-md text-sm">
          <span className="font-medium">期待される出力: </span>
          <code>{question.expectedOutput}</code>
        </div>
      )}

      <div className="border rounded-md overflow-hidden">
        <MonacoEditor
          height="250px"
          language="java"
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || "")}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            readOnly: submitted,
          }}
        />
      </div>

      <div className="flex gap-2">
        <Button
          variant="outline"
          onClick={() => setShowAnswer(!showAnswer)}
          size="sm"
        >
          {showAnswer ? (
            <><EyeOff className="h-4 w-4 mr-1" /> 模範解答を隠す</>
          ) : (
            <><Eye className="h-4 w-4 mr-1" /> 模範解答を見る</>
          )}
        </Button>
      </div>

      {showAnswer && (
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm font-medium mb-2">模範解答:</p>
            <pre className="bg-zinc-900 text-zinc-100 p-4 rounded-md overflow-x-auto text-sm leading-relaxed">
              <code>{question.sampleAnswer}</code>
            </pre>
          </CardContent>
        </Card>
      )}

      {!submitted && (
        <div className="space-y-2">
          <p className="text-sm font-medium">理解度を自己評価してください：</p>
          <div className="flex gap-2">
            <Button
              variant="default"
              onClick={() => handleSubmit("understood")}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4 mr-1" /> 理解した
            </Button>
            <Button
              variant="outline"
              onClick={() => handleSubmit("mostly")}
            >
              だいたい理解
            </Button>
            <Button
              variant="outline"
              onClick={() => handleSubmit("not_understood")}
              className="text-red-600 border-red-300 hover:bg-red-50 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-950"
            >
              <XCircle className="h-4 w-4 mr-1" /> わからない
            </Button>
          </div>
        </div>
      )}

      {submitted && selfEval && (
        <Card className={selfEval === "understood" ? "border-emerald-500" : selfEval === "mostly" ? "border-yellow-500" : "border-red-500"}>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 mb-2">
              {selfEval === "understood" ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              ) : selfEval === "mostly" ? (
                <CheckCircle2 className="h-5 w-5 text-yellow-500" />
              ) : (
                <XCircle className="h-5 w-5 text-red-500" />
              )}
              <span className="font-semibold">
                {selfEval === "understood" ? "素晴らしい！" : selfEval === "mostly" ? "もう少し！" : "復習しましょう"}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{question.explanation}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
