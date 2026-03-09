"use client";

import { useState } from "react";
import { TopicInput } from "./components/TopicInput";
import { ComparisonResults } from "./components/ComparisonResults";
import { createFakeComparison, type ComparisonResult } from "./lib/comparison";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState<ComparisonResult>(() =>
    createFakeComparison("this topic"),
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCompare = async () => {
    const trimmed = topic.trim();
    if (!trimmed) {
      setError("Please enter a topic before comparing.");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/compare", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic: trimmed }),
      });

      if (!response.ok) {
        setError("Something went wrong. Please try again.");
        return;
      }

      const data: ComparisonResult = await response.json();
      setResult(data);
    } catch (err) {
      setError("Could not reach the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-6 py-16 bg-white dark:bg-black">
        <TopicInput
          topic={topic}
          onTopicChange={setTopic}
          onCompare={handleCompare}
          isLoading={isLoading}
          error={error}
        />
        <ComparisonResults result={result} />
      </main>
    </div>
  );
}
