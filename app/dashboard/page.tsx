"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useProgressStore } from "@/store/useProgressStore";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, ArrowLeft } from "lucide-react";

export default function PartsSelection() {
  const [mounted, setMounted] = useState(false);
  const { attempts } = useProgressStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const parts = [
    {
      id: "partA",
      title: "Part A: Foundation",
      difficulty: "Easy",
      questions: 50,
      time: "25 minutes",
      skills: ["Verb forms", "Agreement", "Articles", "Prepositions", "Patient instructions"],
    },
    {
      id: "partB",
      title: "Part B: Professional",
      difficulty: "Intermediate",
      questions: 50,
      time: "35 minutes",
      skills: ["Perfect vs Past", "Modal verbs", "Passive voice", "Reported speech", "Counselling"],
    },
    {
      id: "partC",
      title: "Part C: Advanced",
      difficulty: "Advanced",
      questions: 50,
      time: "45 minutes",
      skills: ["Complex structures", "Concision", "Referral grammar", "Cohesion", "Hedging"],
    },
  ];

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="border-b border-border p-4 flex items-center">
        <Link href="/" className={buttonVariants({ variant: "ghost", size: "sm", className: "mr-4" })}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </Link>
        <h1 className="text-xl font-bold">Select a Part</h1>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Practice Modules</h2>
          <p className="text-muted-foreground">
            Complete the parts in any order. Each part focuses on different grammar skills essential for safe pharmacy communication.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {parts.map((part) => {
            const pData = attempts[part.id as keyof typeof attempts];
            const isInProgress = pData.status === "in_progress";
            const isComplete = pData.status === "completed";
            const score = pData.answers.filter(a => a.isCorrect).length;

            return (
              <Card key={part.id} className="flex flex-col bg-card border-border shadow-sm hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant={part.difficulty === 'Easy' ? 'secondary' : part.difficulty === 'Intermediate' ? 'default' : 'destructive'} className="font-medium">
                      {part.difficulty}
                    </Badge>
                    {isComplete && (
                      <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                        <CheckCircle2 className="h-3 w-3 mr-1" /> Completed
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl">{part.title}</CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-2">
                    <span className="flex items-center text-xs"><Clock className="h-3 w-3 mr-1" /> {part.time}</span>
                    <span className="text-xs">{part.questions} Questions</span>
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="flex-1">
                  <div className="text-sm text-muted-foreground mb-4">
                    <strong className="block text-foreground mb-1">Focus skills:</strong>
                    <ul className="list-disc pl-4 space-y-1">
                      {part.skills.map(skill => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>

                  {isComplete && (
                    <div className="mt-4 p-3 bg-secondary/50 rounded-lg">
                      <p className="text-sm font-medium">Best Score: {score} / {part.questions}</p>
                    </div>
                  )}
                  {isInProgress && (
                    <div className="mt-4 p-3 bg-secondary/50 rounded-lg">
                      <p className="text-sm font-medium">Progress: {pData.currentQuestionIndex} / {part.questions}</p>
                    </div>
                  )}
                </CardContent>
                
                <CardFooter className="flex gap-2">
                  {!isComplete && !isInProgress && (
                    <Link href={`/test/${part.id}`} className={buttonVariants({ className: "w-full" })}>
                      Begin {part.title.split(':')[0]}
                    </Link>
                  )}
                  {isInProgress && (
                    <Link href={`/test/${part.id}`} className={buttonVariants({ className: "w-full" })}>
                      Resume
                    </Link>
                  )}
                  {isComplete && (
                    <>
                      <Link href={`/test/${part.id}`} className={buttonVariants({ variant: "outline", className: "flex-1" })}>
                        Retake
                      </Link>
                      <Link href={`/review/${part.id}`} className={buttonVariants({ variant: "secondary", className: "flex-1" })}>
                        Review
                      </Link>
                    </>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
