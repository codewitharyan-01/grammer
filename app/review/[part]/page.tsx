"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProgressStore } from "@/store/useProgressStore";
import { getQuestionsByPart } from "@/data";
import { Button } from "@/components/ui/button";
import { isValidPart } from "@/lib/parts";

export default function ReviewPage() {
  const params = useParams();
  const router = useRouter();
  const rawPart = params.part as string;
  const partId = isValidPart(rawPart) ? rawPart : null;

  const [mounted, setMounted] = useState(false);
  const { attempts } = useProgressStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="p-8 text-center animate-pulse">Loading...</div>;

  if (!partId) {
    return (
      <div className="p-8 text-center flex flex-col items-center gap-4 min-h-screen justify-center">
        <h1 className="text-xl font-bold">Part Not Found</h1>
        <Button onClick={() => router.push("/dashboard")}>Return to Dashboard</Button>
      </div>
    );
  }

  const attempt = attempts[partId];
  const questions = getQuestionsByPart(partId);

  if (!attempt || attempt.status !== "completed") {
    return (
      <div className="p-8 text-center flex flex-col items-center gap-4 min-h-screen justify-center">
        <h1 className="text-xl font-bold">Review Unavailable</h1>
        <p>You must complete this part before you can review your answers.</p>
        <Button onClick={() => router.push(`/test/${partId}`)}>Start Part</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-3xl mb-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Answer Review</h1>
        <Button variant="outline" onClick={() => router.push(`/results/${partId}`)}>
          Back to Results
        </Button>
      </div>
      
      <div className="w-full max-w-3xl space-y-8">
        {questions.map((q, idx) => {
          const userAnswer = attempt.answers.find(a => a.questionId === q.id);
          const isCorrect = userAnswer?.isCorrect;
          
          return (
            <div key={q.id} className="p-6 rounded-2xl border border-border bg-card shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-muted px-2 py-1 rounded text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Question {idx + 1}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {isCorrect ? 'Correct' : 'Incorrect'}
                </span>
              </div>
              <h3 className="text-lg font-medium mb-4">{q.question}</h3>
              
              <div className="space-y-2 mb-6">
                {q.options.map(opt => (
                  <div key={opt.id} className={`p-3 rounded border flex items-center gap-3
                    ${opt.id === q.correctOption ? 'border-green-300 bg-green-50 text-green-900' : ''}
                    ${userAnswer?.selectedOption === opt.id && !isCorrect ? 'border-red-300 bg-red-50 text-red-900' : ''}
                    ${opt.id !== q.correctOption && userAnswer?.selectedOption !== opt.id ? 'border-border opacity-60' : ''}
                  `}>
                    <div className="w-6 h-6 shrink-0 rounded-full border border-current flex items-center justify-center text-xs font-bold">
                      {opt.id}
                    </div>
                    <span>{opt.text}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-muted/30 border border-border">
                <h4 className="font-semibold mb-2">Explanation</h4>
                <p className="text-sm mb-4">{q.detailedExplanation}</p>
                <div className="text-sm space-y-2 opacity-90">
                  <p><strong>A:</strong> {q.optionExplanations.A}</p>
                  <p><strong>B:</strong> {q.optionExplanations.B}</p>
                  <p><strong>C:</strong> {q.optionExplanations.C}</p>
                  <p><strong>D:</strong> {q.optionExplanations.D}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm font-medium"><strong>Rule:</strong> {q.grammarRule}</p>
                  <p className="text-sm font-medium"><strong>Takeaway:</strong> {q.takeaway}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
