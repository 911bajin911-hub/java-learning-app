"use client";

import { useState } from "react";
import { FillInBlankQuestion } from "@/types/exercise";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";

interface FillInBlankProps {
  question: FillInBlankQuestion;
  onAnswer: (correct: boolean, userAnswer: string) => void;
}

function normalizeAnswer(answer: string): string {
  return answer.trim().replace(/;$/, "").trim();
}

export default function FillInBlank({ question, onAnswer }: FillInBlankProps) {
  const [answers, setAnswers] = useState<{ [blankId: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [blankResults, setBlankResults] = useState<{ [blankId: string]: boolean }>({});

  const handleSubmit = () => {
    const results: { [blankId: string]: boolean } = {};
    let allCorrect = true;

    for (const blank of question.blanks) {
      const userAnswer = normalizeAnswer(answers[blank.id] || "");
      const caseSensitive = blank.caseSensitive !== false;
      const isCorrect = blank.acceptedAnswers.some((accepted) => {
        const normalizedAccepted = normalizeAnswer(accepted);
        return caseSensitive
          ? userAnswer === normalizedAccepted
          : userAnswer.toLowerCase() === normalizedAccepted.toLowerCase();
      });
      results[blank.id] = isCorrect;
      if (!isCorrect) allCorrect = false;
    }

    setBlankResults(results);
    setCorrect(allCorrect);
    setSubmitted(true);
    onAnswer(allCorrect, JSON.stringify(answers));
  };

  // Parse code and replace ____ with input fields
  const renderCode = () => {
    const parts = question.code.split("____");
    return (
      <pre className="bg-zinc-900 text-zinc-100 p-3 sm:p-4 rounded-md overflow-x-auto text-xs sm:text-sm leading-relaxed">
        <code>
          {parts.map((part, index) => (
            <span key={index}>
              {part}
              {index < parts.length - 1 && (
                <span className="inline-block align-middle">
                  <input
                    type="text"
                    value={answers[question.blanks[index]?.id] || ""}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [question.blanks[index].id]: e.target.value,
                      }))
                    }
                    disabled={submitted}
                    className={`inline-block w-24 sm:w-32 px-1.5 sm:px-2 py-0.5 mx-1 rounded text-xs sm:text-sm font-mono border ${
                      submitted
                        ? blankResults[question.blanks[index]?.id]
                          ? "border-emerald-500 bg-emerald-900/30 text-emerald-300"
                          : "border-red-500 bg-red-900/30 text-red-300"
                        : "border-zinc-600 bg-zinc-800 text-white focus:border-blue-500 focus:outline-none"
                    }`}
                    placeholder="回答を入力"
                  />
                </span>
              )}
            </span>
          ))}
        </code>
      </pre>
    );
  };

  return (
    <div className="space-y-4">
      <p className="text-sm">{question.description}</p>

      <div className="my-4">{renderCode()}</div>

      {!submitted && (
        <Button
          onClick={handleSubmit}
          disabled={question.blanks.some((b) => !answers[b.id]?.trim())}
        >
          回答する
        </Button>
      )}

      {submitted && (
        <Card className={correct ? "border-emerald-500" : "border-red-500"}>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 mb-2">
              {correct ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              ) : (
                <XCircle className="h-5 w-5 text-red-500" />
              )}
              <span className="font-semibold">{correct ? "正解！" : "不正解"}</span>
            </div>
            {!correct && (
              <div className="mb-2 text-sm">
                <span className="font-medium">正解: </span>
                {question.blanks.map((blank, i) => (
                  <span key={blank.id}>
                    {i > 0 && ", "}
                    <code className="bg-muted px-1 py-0.5 rounded">
                      {blank.acceptedAnswers[0]}
                    </code>
                  </span>
                ))}
              </div>
            )}
            <p className="text-sm text-muted-foreground">{question.explanation}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
