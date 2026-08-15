"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProgressStore } from "@/store/useProgressStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isValidPart } from "@/lib/parts";

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const rawPart = params.part as string;
  const partId = isValidPart(rawPart) ? rawPart : null;

  const [mounted, setMounted] = useState(false);
  const { attempts, startPart } = useProgressStore();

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

  if (!attempt || attempt.status !== "completed") {
    return (
      <div className="p-8 text-center flex flex-col items-center gap-4 min-h-screen justify-center">
        <h1 className="text-xl font-bold">Results Unavailable</h1>
        <p>You have not completed this part yet.</p>
        <Button onClick={() => router.push(`/test/${partId}`)}>
          {attempt?.status === "in_progress" ? "Resume Part" : "Start Part"}
        </Button>
      </div>
    );
  }

  const correctAnswers = attempt.answers.filter(a => a.isCorrect).length;
  const totalQuestions = attempt.answers.length;
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  const handleRetake = () => {
    if (confirm("Are you sure you want to retake this part? Your current score will be overwritten.")) {
      startPart(partId);
      router.push(`/test/${partId}`);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center py-12 px-4 sm:px-6">
      <Card className="w-full max-w-2xl shadow-sm border-border bg-card">
        <CardHeader className="text-center pb-8 border-b border-border">
          <CardTitle className="text-3xl font-bold">Test Completed</CardTitle>
          <p className="text-muted-foreground mt-2">You have successfully completed {partId}.</p>
        </CardHeader>
        <CardContent className="py-8 text-center">
          <div className="text-6xl font-bold mb-4">{percentage}%</div>
          <p className="text-xl text-muted-foreground mb-8">
            You scored {correctAnswers} out of {totalQuestions}.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button size="lg" onClick={() => router.push(`/review/${partId}`)}>
              Review Answers
            </Button>
            {correctAnswers < totalQuestions && (
              <Button size="lg" variant="secondary" onClick={() => router.push(`/retry/${partId}`)}>
                Retry Incorrect
              </Button>
            )}
            <Button size="lg" variant="outline" onClick={handleRetake}>
              Retake Exam
            </Button>
            <Button size="lg" variant="ghost" onClick={() => router.push("/dashboard")}>
              Back to Dashboard
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
