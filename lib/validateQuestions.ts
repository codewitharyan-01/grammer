import { MCQQuestion, PartId } from "@/types";

export function validateQuestions(questions: MCQQuestion[], expectedPart: PartId) {
  if (questions.length !== 50) {
    throw new Error(`[Validation Error] ${expectedPart} must have exactly 50 questions. Found ${questions.length}.`);
  }

  const ids = new Set<string>();

  questions.forEach((q, index) => {
    // 1. Question Number
    if (q.questionNumber !== index + 1) {
      throw new Error(`[Validation Error] ${expectedPart} - Question ID ${q.id}: Expected questionNumber ${index + 1}, but got ${q.questionNumber}.`);
    }

    // 2. Part Match
    if (q.part !== expectedPart) {
      throw new Error(`[Validation Error] ${expectedPart} - Question ID ${q.id}: Expected part ${expectedPart}, but got ${q.part}.`);
    }

    // 3. Unique IDs
    if (ids.has(q.id)) {
      throw new Error(`[Validation Error] ${expectedPart} - Duplicate Question ID found: ${q.id}.`);
    }
    ids.add(q.id);

    // 4. Exact Options
    if (q.options.length !== 4) {
      throw new Error(`[Validation Error] ${expectedPart} - Question ID ${q.id}: Must have exactly 4 options. Found ${q.options.length}.`);
    }

    const optionIds = q.options.map(o => o.id);
    if (optionIds.join(",") !== "A,B,C,D") {
      throw new Error(`[Validation Error] ${expectedPart} - Question ID ${q.id}: Options must be exactly A, B, C, D in order. Got ${optionIds.join(",")}.`);
    }

    // 5. Valid Correct Option
    if (!["A", "B", "C", "D"].includes(q.correctOption)) {
      throw new Error(`[Validation Error] ${expectedPart} - Question ID ${q.id}: correctOption must be A, B, C, or D. Got ${q.correctOption}.`);
    }

    // 6. Option Explanations
    if (!q.optionExplanations.A || !q.optionExplanations.B || !q.optionExplanations.C || !q.optionExplanations.D) {
      throw new Error(`[Validation Error] ${expectedPart} - Question ID ${q.id}: Missing one or more option explanations.`);
    }

    // 7. Non-empty fields
    if (!q.question.trim()) throw new Error(`[Validation Error] ${expectedPart} - Question ID ${q.id}: Question text is empty.`);
    if (!q.shortFeedback.trim()) throw new Error(`[Validation Error] ${expectedPart} - Question ID ${q.id}: shortFeedback is empty.`);
    if (!q.detailedExplanation.trim()) throw new Error(`[Validation Error] ${expectedPart} - Question ID ${q.id}: detailedExplanation is empty.`);
  });

  return true;
}
