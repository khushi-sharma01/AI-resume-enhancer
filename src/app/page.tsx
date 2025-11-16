"use client";

import React, { useState } from "react";
import { ResumeUploader } from "@/components/ResumeUploader";
import { JDInput } from "@/components/JDInput";
import { ResultsView } from "@/components/ResultsView";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ score: number; rewrittenText: string } | null>(null);

  // 🔗 API call to /api/analyze
  const handleAnalyze = async () => {
    if (!file || !jd.trim()) {
      alert("Please upload a resume and enter a job description.");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("jd", jd);

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to analyze resume");

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Error analyzing resume:", err);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50">
      <Card className="w-full max-w-2xl shadow-md border rounded-xl bg-white">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-center">
            AI Resume Enhancer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Resume Upload */}
          <ResumeUploader onFileSelect={setFile} />

          {/* Job Description Input */}
          <JDInput value={jd} onChange={(e) => setJd(e.target.value)} />

          {/* Analyze Button */}
          <Button onClick={handleAnalyze} disabled={loading} className="w-full">
            {loading ? "Analyzing..." : "Analyze Resume"}
          </Button>

          {/* Results */}
          {result && <ResultsView score={result.score} rewrittenText={result.rewrittenText} />}
        </CardContent>
      </Card>
    </main>
  );
}
