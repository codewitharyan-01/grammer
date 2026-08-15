import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, Stethoscope, FileText } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 text-center sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="max-w-3xl space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
            Build clear, confident pharmacy English.
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground">
            Practice grammar for patient counselling, prescription communication, and professional pharmacy documentation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/dashboard" className={buttonVariants({ size: "lg", className: "rounded-full px-8 text-base" })}>
              Start Practice <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/dashboard" className={buttonVariants({ variant: "outline", size: "lg", className: "rounded-full px-8 text-base bg-transparent" })}>
              View My Progress
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-5xl text-left">
          <Card className="bg-card shadow-sm border-border">
            <CardHeader>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mb-4">
                <BookOpen className="h-5 w-5 text-foreground" />
              </div>
              <CardTitle>Part A: Foundation</CardTitle>
              <CardDescription>Master the basics.</CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Focus on fundamental verb forms, subject-verb agreement, and basic patient instructions for everyday pharmacy tasks.
            </CardContent>
          </Card>
          
          <Card className="bg-card shadow-sm border-border">
            <CardHeader>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Stethoscope className="h-5 w-5 text-foreground" />
              </div>
              <CardTitle>Part B: Professional</CardTitle>
              <CardDescription>Intermediate clinical communication.</CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Develop confidence with modal verbs, passive voice, and patient-friendly medication counselling language.
            </CardContent>
          </Card>

          <Card className="bg-card shadow-sm border-border sm:col-span-2 lg:col-span-1">
            <CardHeader>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mb-4">
                <FileText className="h-5 w-5 text-foreground" />
              </div>
              <CardTitle>Part C: Advanced</CardTitle>
              <CardDescription>Master complex structures.</CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Refine your formal referral writing, cohesive linking, hedging, and advanced clinical documentation.
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="py-6 text-center border-t border-border mt-auto">
        <p className="text-xs text-muted-foreground">
          Independent grammar-practice tool. Not affiliated with or endorsed by OET.
        </p>
      </footer>
    </div>
  );
}
