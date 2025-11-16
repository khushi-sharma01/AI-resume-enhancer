"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Props {
  score: number;
  rewrittenText: string;
}

export const ResultsView: React.FC<Props> = ({ score, rewrittenText }) => {
  const getBadgeColor = () => {
    if (score >= 80) return "bg-green-500";
    if (score >= 50) return "bg-yellow-500";
    return "bg-red-500";
  };

  const handleDownload = () => {
    const blob = new Blob([rewrittenText], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "enhanced_resume.txt";
    link.click();
  };

  return (
    <div className="space-y-4 p-4 border rounded-lg bg-gray-50">
      <div className="flex justify-between items-center">
        <span className="font-semibold">Match Score:</span>
        <Badge className={`${getBadgeColor()} text-white`}>{score}%</Badge>
      </div>

      <div className="text-gray-800 whitespace-pre-wrap">{rewrittenText}</div>

      <Button onClick={handleDownload}>Download Enhanced Resume</Button>
    </div>
  );
};
