"use client";

import { useState } from "react";
import { MultipleChoiceQuestion } from "@/types/exercise";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MultipleChoiceProps {
  question: MultipleChoiceQuestion;
  onAnswer: (correct: boolean, userAnswer: number[]) => void;
}

export default function MultipleChoice({ question, onAnswer }: MultipleChoiceProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);

  const isMultiSelect = question.correctIndexes.length > 1;

  const handleSelect = (index: number) => {
    if (submitted) return;
    if (isMultiSelect) {
      setSelected((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      );
    } else {
      setSelected([index]);
    }
  };

  const handleSubmit = () => {
    const sorted1 = [...selected].sort();
    const sorted2 = [...question.correctIndexes].sort();
    const isCorrect =
      sorted1.length === sorted2.length &&
      sorted1.every((v, i) => v === sorted2[i]);
    setCorrect(isCorrect);
    setSubmitted(true);
    onAnswer(isCorrect, selected);
  };

  return (
    <div className="space-y-4">
      <div className="prose prose-zinc max-w-none dark:prose-invert">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{question.question}</ReactMarkdown>
      </div>

      {isMultiSelect && (
        <p className="text-sm text-muted-foreground">※ 複数選択可能です</p>
      )}

      <div className="space-y-2">
        {question.options.map((option, index) => {
          const isSelected = selected.includes(index);
          const isCorrectOption = question.correctIndexes.includes(index);

          let borderClass = "border-border";
          if (submitted) {
            if (isCorrectOption) borderClass = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950";
            else if (isSelected && !isCorrectOption) borderClass = "border-red-500 bg-red-50 dark:bg-red-950";
          } else if (isSelected) {
            borderClass = "border-primary bg-primary/5";
          }

          return (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={submitted}
              className={`w-full text-left p-3 sm:p-4 rounded-lg border-2 transition-colors ${borderClass} ${
                !submitted ? "hover:border-primary/50 active:border-primary/50 cursor-pointer" : ""
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center h-6 w-6 rounded-full border text-sm font-medium shrink-0">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">{option}</span>
                {submitted && isCorrectOption && (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                )}
                {submitted && isSelected && !isCorrectOption && (
                  <XCircle className="h-5 w-5 text-red-500 shrink-0" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {!submitted && (
        <Button onClick={handleSubmit} disabled={selected.length === 0}>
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
            <p className="text-sm text-muted-foreground">{question.explanation}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
