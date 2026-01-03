"use client";

import { useState } from "react";
import { EligibilityForm } from "./EligibilityForm";
import { ResultCard } from "./ResultCard";
import { Category, EligibilityResult, Exam } from "@/lib/types";

interface EligibilityCalculatorProps {
  exam: Exam;
  prefillDateOfBirth?: string;
  prefillCategory?: Category;
  autoCheck?: boolean;
}

export function EligibilityCalculator({
  exam,
  prefillCategory,
  prefillDateOfBirth,
  autoCheck
}: EligibilityCalculatorProps) {
  const [result, setResult] = useState<EligibilityResult | null>(null);
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResult = (newResult: EligibilityResult, aiExplanation: string) => {
    setResult(newResult);
    setExplanation(aiExplanation);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <EligibilityForm
        exam={exam}
        initialCategory={prefillCategory}
        initialDateOfBirth={prefillDateOfBirth}
        autoCheckOnMount={autoCheck}
        onResult={(eligibility, aiText) => {
          handleResult(eligibility, aiText);
        }}
        onLoadingChange={setLoading}
      />
      <ResultCard result={result} explanation={explanation} loading={loading} />
    </div>
  );
}
