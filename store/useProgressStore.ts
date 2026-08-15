import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PartId, PartAttempt, AnswerRecord } from '@/types';


interface StoreState {
  attempts: Record<PartId, PartAttempt>;
  startPart: (part: PartId) => void;
  resumePart: (part: PartId) => void;
  answerQuestion: (part: PartId, questionId: string, answer: "A"|"B"|"C"|"D", isCorrect: boolean) => void;
  nextQuestion: (part: PartId) => void;
  retakePart: (part: PartId) => void;
  resetAll: () => void;
}

const createInitialAttempt = (part: PartId): PartAttempt => ({
  part,
  status: "not_started",
  currentQuestionIndex: 0,
  answers: [],
  startedAt: null,
  completedAt: null,
  elapsedSeconds: 0,
  hintCount: 0,
  attemptId: crypto.randomUUID(),
});

export const useProgressStore = create<StoreState>()(
  persist(
    (set, get) => ({
      attempts: {
        partA: createInitialAttempt("partA"),
        partB: createInitialAttempt("partB"),
        partC: createInitialAttempt("partC"),
      },
      
      startPart: (part: PartId) => set((state) => ({
        attempts: {
          ...state.attempts,
          [part]: {
            ...createInitialAttempt(part),
            status: "in_progress",
            startedAt: new Date().toISOString()
          }
        }
      })),

      resumePart: (part: PartId) => {
        const attempt = get().attempts[part];
        if (attempt.status !== "in_progress") {
          get().startPart(part);
        }
      },

      answerQuestion: (part: PartId, questionId: string, answer: "A"|"B"|"C"|"D", isCorrect: boolean) => set((state) => {
        const attempt = state.attempts[part];
        if (attempt.status !== "in_progress") return state;
        
        // Prevent duplicate answers
        if (attempt.answers.some(a => a.questionId === questionId)) return state;

        const newAnswer: AnswerRecord = {
          questionId,
          selectedOption: answer,
          isCorrect,
          submittedAt: new Date().toISOString()
        };

        return {
          attempts: {
            ...state.attempts,
            [part]: {
              ...attempt,
              answers: [...attempt.answers, newAnswer]
            }
          }
        };
      }),

      nextQuestion: (part: PartId) => set((state) => {
        const attempt = state.attempts[part];
        if (attempt.status !== "in_progress") return state;

        // If at the end, complete it
        if (attempt.currentQuestionIndex >= 49) {
          return {
            attempts: {
              ...state.attempts,
              [part]: {
                ...attempt,
                status: "completed",
                completedAt: new Date().toISOString()
              }
            }
          };
        }

        // Otherwise move next
        return {
          attempts: {
            ...state.attempts,
            [part]: {
              ...attempt,
              currentQuestionIndex: attempt.currentQuestionIndex + 1
            }
          }
        };
      }),

      retakePart: (part: PartId) => set((state) => ({
        attempts: {
          ...state.attempts,
          [part]: createInitialAttempt(part)
        }
      })),

      resetAll: () => set(() => ({
        attempts: {
          partA: createInitialAttempt("partA"),
          partB: createInitialAttempt("partB"),
          partC: createInitialAttempt("partC"),
        }
      }))
    }),
    {
      name: 'oet-grammar-lab:v2:exam-state',
      // version: 2, 
      // can add custom migrate function if needed
    }
  )
);
