export interface MultipleChoiceQuestion {
  type: "multiple_choice";
  id: string;
  question: string;
  code?: string;
  options: string[];
  correctIndexes: number[];
  explanation: string;
}

export interface FillInBlankQuestion {
  type: "fill_in_blank";
  id: string;
  description: string;
  code: string;
  blanks: {
    id: string;
    acceptedAnswers: string[];
    caseSensitive?: boolean;
  }[];
  explanation: string;
}

export interface CodeWritingQuestion {
  type: "code_writing";
  id: string;
  description: string;
  starterCode?: string;
  expectedOutput?: string;
  keywords?: string[];
  sampleAnswer: string;
  explanation: string;
}

export type Exercise = MultipleChoiceQuestion | FillInBlankQuestion | CodeWritingQuestion;
