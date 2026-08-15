"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProgressStore } from "@/store/useProgressStore";
import { getQuestionsByPart } from "@/data";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { X, CheckCircle, XCircle, RotateCcw, Clock } from "lucide-react";
import Link from "next/link";
import { PartId } from "@/types";
import { isValidPart } from "@/lib/parts";

export default function TestEngine() {
  const params = useParams();
  const router = useRouter();
  const rawPart = params.part as string;
  const partId = isValidPart(rawPart) ? rawPart : null;
  
  const [mounted, setMounted] = useState(false);
  const { attempts, answerQuestion, nextQuestion, startPart, resumePart } = useProgressStore();
  
  const [selectedAnswer, setSelectedAnswer] = useState<"A" | "B" | "C" | "D" | null>(null);

  useEffect(() => {
    setMounted(true);
    if (partId) {
      resumePart(partId);
    }
  }, [partId, resumePart]);

  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const attempt = partId ? attempts[partId] : undefined;
    if (!attempt?.startedAt || attempt.status !== "in_progress") return;
    
    // Initial calculation
    const start = new Date(attempt.startedAt).getTime();
    setElapsed(Math.floor((Date.now() - start) / 1000));
    
    // Update every second
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [partId, attempts]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const questions = partId ? getQuestionsByPart(partId) : [];
  const attempt = partId ? attempts[partId] : undefined;
  
  const currentIndex = attempt?.currentQuestionIndex ?? 0;
  const currentQuestion = questions[currentIndex];

  const existingAnswer = currentQuestion && attempt ? attempt.answers.find(a => a.questionId === currentQuestion.id) : undefined;
  const hasSubmitted = !!existingAnswer;
  const lockedAnswer = existingAnswer?.selectedOption;
  const isCorrectAnswer = existingAnswer?.isCorrect;

  const handleSubmit = useCallback(() => {
    if (!selectedAnswer || hasSubmitted || !partId || !currentQuestion) return;
    const isCorrect = selectedAnswer === currentQuestion.correctOption;
    answerQuestion(partId, currentQuestion.id, selectedAnswer, isCorrect);
  }, [selectedAnswer, hasSubmitted, partId, currentQuestion, answerQuestion]);

  const handleContinue = useCallback(() => {
    if (!hasSubmitted || !partId) return;
    setSelectedAnswer(null);
    nextQuestion(partId);
  }, [hasSubmitted, partId, nextQuestion]);

  const handleRestart = useCallback(() => {
    if (confirm("Are you sure you want to restart this part? All current progress will be lost.")) {
      if (partId) startPart(partId);
    }
  }, [partId, startPart]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!hasSubmitted) {
        if (e.key === '1' || e.key.toLowerCase() === 'a') setSelectedAnswer('A');
        if (e.key === '2' || e.key.toLowerCase() === 'b') setSelectedAnswer('B');
        if (e.key === '3' || e.key.toLowerCase() === 'c') setSelectedAnswer('C');
        if (e.key === '4' || e.key.toLowerCase() === 'd') setSelectedAnswer('D');
        if (e.key === 'Enter' && selectedAnswer) handleSubmit();
      } else {
        if (e.key === 'Enter') handleContinue();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasSubmitted, selectedAnswer, handleSubmit, handleContinue]);

  // Route effect for completed tests
  useEffect(() => {
    if (mounted && attempt?.status === "completed" && partId) {
      router.push(`/results/${partId}`);
    }
  }, [mounted, attempt?.status, partId, router]);

  if (!mounted) {
    return <div className="p-8 text-center text-foreground animate-pulse">Loading...</div>;
  }

  if (!partId) {
    return (
      <div className="p-8 text-center text-foreground flex flex-col items-center gap-4 min-h-screen justify-center">
        <h1 className="text-xl font-bold">Part Not Found</h1>
        <p>The selected part is invalid.</p>
        <Button onClick={() => router.push("/dashboard")}>Return to Dashboard</Button>
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="p-8 text-center text-foreground flex flex-col items-center gap-4 min-h-screen justify-center">
        <h1 className="text-xl font-bold">Questions unavailable</h1>
        <p>This part does not currently contain any questions.</p>
        <Button onClick={() => router.push("/dashboard")}>Return to Dashboard</Button>
      </div>
    );
  }

  if (!attempt) {
    return <div className="p-8 text-center">Loading attempt...</div>;
  }

  if (attempt.status === "completed") {
    return <div className="p-8 text-center">Redirecting to results...</div>;
  }

  if (!currentQuestion) {
    return (
      <div className="p-8 text-center text-foreground flex flex-col items-center gap-4 min-h-screen justify-center">
        <h1 className="text-xl font-bold">Question unavailable</h1>
        <p>We could not load this question.</p>
        <Button onClick={() => startPart(partId)}>Restart Part</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center py-8 px-4 sm:px-6">
      <div className="w-full max-w-3xl flex flex-wrap justify-between items-center gap-4 mb-6">
        <h1 className="font-bold text-lg text-foreground tracking-tight hidden sm:block">Grammar Lab</h1>
        <div className="flex items-center gap-2">
          <div className="text-sm font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-full flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span className="tabular-nums font-mono">{formatTime(elapsed)}</span>
          </div>
          <div className="text-sm font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
            {currentIndex + 1} / 50
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={handleRestart} title="Restart Part">
            <RotateCcw className="h-5 w-5" />
          </Button>
          <Link href="/dashboard" className={buttonVariants({ variant: "ghost", size: "icon" })} title="Exit">
            <X className="h-5 w-5" />
          </Link>
        </div>
      </div>
      
      <div className="w-full max-w-3xl mb-8">
        <Progress value={((currentIndex) / 50) * 100} className="h-1.5" />
      </div>

      <Card className="w-full max-w-3xl shadow-sm border-border bg-card">
        <CardHeader className="pb-4">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            {currentQuestion.pharmacyContext}
          </div>
          <CardTitle className="text-2xl leading-relaxed font-medium">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-3 py-4">
          {currentQuestion.options.map((option) => {
            const isSelected = (!hasSubmitted && selectedAnswer === option.id) || (hasSubmitted && lockedAnswer === option.id);
            const isSubmittedCorrect = hasSubmitted && option.id === currentQuestion.correctOption;
            const isSubmittedIncorrect = hasSubmitted && isSelected && !isCorrectAnswer;
            
            let buttonClass = 'border-border hover:border-primary/50 bg-background text-foreground';
            if (isSelected && !hasSubmitted) {
              buttonClass = 'border-primary ring-1 ring-primary bg-foreground text-background font-medium';
            } else if (hasSubmitted) {
              if (isSubmittedCorrect) {
                buttonClass = 'border-green-500 bg-green-50 text-green-900 dark:bg-green-950 dark:text-green-100 dark:border-green-800';
              } else if (isSubmittedIncorrect) {
                buttonClass = 'border-red-300 bg-red-50 text-red-900 opacity-80 dark:bg-red-950 dark:text-red-200 dark:border-red-900';
              } else {
                buttonClass = 'border-border opacity-50 bg-background';
              }
            }

            return (
              <button
                key={option.id}
                disabled={hasSubmitted}
                onClick={() => setSelectedAnswer(option.id as "A" | "B" | "C" | "D")}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring flex items-center group ${buttonClass} ${hasSubmitted ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center mr-3 sm:mr-4 shrink-0 font-medium text-sm transition-colors
                  ${isSelected && !hasSubmitted ? 'border-background text-background' : 'border-border text-muted-foreground'}
                  ${hasSubmitted && isSubmittedCorrect ? 'border-green-500 text-green-700 bg-green-100 dark:bg-green-900 dark:text-green-300' : ''}
                  ${hasSubmitted && isSubmittedIncorrect ? 'border-red-300 text-red-700 bg-red-100 dark:bg-red-900 dark:text-red-300' : ''}
                `}>
                  {hasSubmitted && isSubmittedCorrect ? <CheckCircle className="h-4 w-4" /> : hasSubmitted && isSubmittedIncorrect ? <XCircle className="h-4 w-4" /> : option.id}
                </div>
                <span className="text-base">{option.text}</span>
              </button>
            );
          })}

          {hasSubmitted && (
            <div className={`mt-6 p-5 rounded-2xl flex items-start gap-3 ${isCorrectAnswer ? 'bg-green-50/50 text-green-900 border border-green-100 dark:bg-green-950/30 dark:text-green-200 dark:border-green-900/50' : 'bg-red-50/50 text-red-900 border border-red-100 dark:bg-red-950/30 dark:text-red-200 dark:border-red-900/50'}`}>
              <div>
                <p className="font-semibold mb-1 flex items-center gap-2">
                  {isCorrectAnswer ? "Correct" : "Not quite"}
                </p>
                <p className="text-sm opacity-90 leading-relaxed">
                  {currentQuestion.shortFeedback}
                </p>
              </div>
            </div>
          )}
        </CardContent>
        
        <CardFooter className="flex justify-between border-t border-border pt-5 pb-5 bg-muted/20 rounded-b-xl">
          <div className="text-xs text-muted-foreground flex items-center">
            <span className="hidden sm:inline">Keyboard: A B C D and Enter</span>
          </div>
          {!hasSubmitted ? (
            <Button 
              onClick={handleSubmit} 
              disabled={!selectedAnswer}
              className="rounded-full px-8 font-medium"
            >
              Submit Answer
            </Button>
          ) : (
            <Button 
              onClick={handleContinue}
              className="rounded-full px-8 font-medium bg-foreground text-background hover:bg-foreground/90"
            >
              Continue
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
