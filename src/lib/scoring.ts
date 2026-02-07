import { Exercise, MultipleChoiceQuestion, FillInBlankQuestion, CodeWritingQuestion } from "@/types/exercise";

export interface ScoringResult {
  correct: boolean;
  feedback: string;
}

function normalizeAnswer(answer: string): string {
  return answer.trim().replace(/;$/, "").trim();
}

export function scoreMultipleChoice(
  question: MultipleChoiceQuestion,
  selectedIndexes: number[]
): ScoringResult {
  const sorted1 = [...selectedIndexes].sort();
  const sorted2 = [...question.correctIndexes].sort();
  const correct =
    sorted1.length === sorted2.length &&
    sorted1.every((v, i) => v === sorted2[i]);

  return {
    correct,
    feedback: correct ? "正解です！" : "不正解です。",
  };
}

export function scoreFillInBlank(
  question: FillInBlankQuestion,
  answers: { [blankId: string]: string }
): ScoringResult {
  let allCorrect = true;

  for (const blank of question.blanks) {
    const userAnswer = answers[blank.id] || "";
    const normalized = normalizeAnswer(userAnswer);
    const caseSensitive = blank.caseSensitive !== false;

    const isCorrect = blank.acceptedAnswers.some((accepted) => {
      const normalizedAccepted = normalizeAnswer(accepted);
      if (caseSensitive) {
        return normalized === normalizedAccepted;
      }
      return normalized.toLowerCase() === normalizedAccepted.toLowerCase();
    });

    if (!isCorrect) {
      allCorrect = false;
      break;
    }
  }

  return {
    correct: allCorrect,
    feedback: allCorrect ? "正解です！" : "不正解です。",
  };
}

export function scoreCodeWriting(
  question: CodeWritingQuestion,
  userCode: string,
  selfEvaluation?: "understood" | "mostly" | "not_understood"
): ScoringResult {
  let score = 0;
  let maxScore = 0;
  const issues: string[] = [];

  // Check keywords
  if (question.keywords && question.keywords.length > 0) {
    maxScore += question.keywords.length;
    for (const keyword of question.keywords) {
      if (userCode.includes(keyword)) {
        score++;
      } else {
        issues.push(`キーワード「${keyword}」が見つかりません`);
      }
    }
  }

  // Check expected output (if user provides output)
  if (question.expectedOutput) {
    maxScore += 1;
    // This is a simplified check - in production, you'd run the code
  }

  const keywordPass = maxScore === 0 || score === maxScore;
  const correct = selfEvaluation === "understood" && keywordPass;

  let feedback = "";
  if (issues.length > 0) {
    feedback = issues.join("\n");
  } else if (selfEvaluation === "not_understood") {
    feedback = "模範解答を確認して、もう一度挑戦しましょう。";
  } else {
    feedback = "よくできました！";
  }

  return { correct, feedback };
}

export function scoreExercise(
  question: Exercise,
  answer: string | number[] | { [blankId: string]: string },
  selfEvaluation?: "understood" | "mostly" | "not_understood"
): ScoringResult {
  switch (question.type) {
    case "multiple_choice":
      return scoreMultipleChoice(question, answer as number[]);
    case "fill_in_blank":
      return scoreFillInBlank(question, answer as { [blankId: string]: string });
    case "code_writing":
      return scoreCodeWriting(question, answer as string, selfEvaluation);
  }
}
