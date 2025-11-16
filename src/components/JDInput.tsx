"use client";

import React from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface JDInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export const JDInput: React.FC<JDInputProps> = ({ value, onChange }) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="jd">Job Description</Label>
      <Textarea
        id="jd"
        placeholder="Paste the job description here..."
        value={value}
        onChange={onChange}
        rows={6}
      />
      <p className="text-sm text-gray-500 text-right">{value.length} characters</p>
    </div>
  );
};
