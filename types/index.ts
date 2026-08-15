export type PartId = "partA" | "partB" | "partC";

export interface MCQQuestion {
  id: string;
  part: PartId;
  questionNumber: number;
  difficulty: "easy" | "intermediate" | "advanced";
  category: string;
  subcategory: string;
  pharmacyContext: string;
  taskType:
    | "complete_sentence"
    | "correct_sentence"
    | "identify_error"
    | "best_correction"
    | "formal_register"
    | "patient_friendly"
    | "sentence_combination"
    | "reported_speech"
    | "punctuation"
    | "word_order"
    | "passive_voice"
    | "linking"
    | "clarity"
    | "concision";
  question: string;
  options: {
    id: "A" | "B" | "C" | "D";
    text: string;
  }[];
  correctOption: "A" | "B" | "C" | "D";
  shortFeedback: string;
  detailedExplanation: string;
  grammarRule: string;
  optionExplanations: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctedExample: string;
  takeaway: string;
  estimatedSeconds: number;
}

export type AnswerRecord = {
  questionId: string;
  selectedOption: "A" | "B" | "C" | "D";
  isCorrect: boolean;
  submittedAt: string;
};

export type PartAttempt = {
  part: PartId;
  status: "not_started" | "in_progress" | "completed";
  currentQuestionIndex: number;
  answers: AnswerRecord[];
  startedAt: string | null;
  completedAt: string | null;
  elapsedSeconds: number;
  hintCount: number;
  attemptId: string;
};
