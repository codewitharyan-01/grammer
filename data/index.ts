import { MCQQuestion, PartId } from "@/types";
import { partAQuestions } from "./partA";
import { partBQuestions } from "./partB";
import { partCQuestions } from "./partC";

export const getQuestionsByPart = (partId: PartId): MCQQuestion[] => {
  switch (partId) {
    case "partA": return partAQuestions;
    case "partB": return partBQuestions;
    case "partC": return partCQuestions;
    default: return [];
  }
};

export const getQuestionById = (questionId: string): MCQQuestion | undefined => {
  const allQuestions = [...partAQuestions, ...partBQuestions, ...partCQuestions];
  return allQuestions.find(q => q.id === questionId);
};
