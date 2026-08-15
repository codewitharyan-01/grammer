"use client";

import { useProgressStore } from "@/store/useProgressStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function SettingsPage() {
  const { resetAll } = useProgressStore();
  const router = useRouter();

  const handleReset = () => {
    if (confirm("Are you sure you want to completely reset all progress? This cannot be undone.")) {
      resetAll();
      alert("Progress reset successfully.");
      router.push("/dashboard");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="border-b border-border p-4 flex items-center">
        <Link href="/dashboard" className={buttonVariants({ variant: "ghost", size: "sm", className: "mr-4" })}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </Link>
        <h1 className="text-xl font-bold">Settings</h1>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full p-4 sm:p-6 lg:p-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Display Preferences</CardTitle>
              <CardDescription>Customize your test environment.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Dark Theme</h3>
                  <p className="text-sm text-muted-foreground">Switch to a dark UI (System default used if off).</p>
                </div>
                <input type="checkbox" className="w-5 h-5 rounded border-input" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Show Timer</h3>
                  <p className="text-sm text-muted-foreground">Display a timer during the test.</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-input" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Large Font</h3>
                  <p className="text-sm text-muted-foreground">Increase text size for readability.</p>
                </div>
                <input type="checkbox" className="w-5 h-5 rounded border-input" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="text-red-600">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Reset Progress</h3>
                  <p className="text-sm text-muted-foreground">Clear all completed tests and attempts.</p>
                </div>
                <Button variant="destructive" onClick={handleReset}>
                  Reset All
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
