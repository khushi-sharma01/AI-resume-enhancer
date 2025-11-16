"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Props {
  onFileSelect: (file: File | null) => void;
}

export const ResumeUploader: React.FC<Props> = ({ onFileSelect }) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="resume">Upload Resume (PDF or DOCX)</Label>
      <Input
        id="resume"
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => onFileSelect(e.target.files?.[0] || null)}
      />
    </div>
  );
};
