type SectionSummary = {
  text: string;
  sources: string[];
  confidence: "low" | "medium" | "high";
};

export type ComparisonResult = {
  topic: string;
  us: SectionSummary;
  china: SectionSummary;
  similarities: SectionSummary;
  differences: SectionSummary;
   whyDifferent: SectionSummary;
  lessons: SectionSummary;
  // Optional debug field so we can see where the result came from.
  source?: "openai" | "fallback";
};

export function createFakeComparison(topic: string): ComparisonResult {
  const trimmedTopic = topic.trim() || "this topic";

  return {
    topic: trimmedTopic,
    us: {
      text: `In the United States, people talking about ${trimmedTopic} might focus on everyday impacts, public debate, and how national or local policy could respond.`,
      sources: ["General public information", "Typical media coverage"],
      confidence: "low",
    },
    china: {
      text: `In China, conversations about ${trimmedTopic} might pay attention to overall stability, long-term plans, and how local conditions fit into broader national goals.`,
      sources: ["General public information", "Typical media coverage"],
      confidence: "low",
    },
    similarities: {
      text: `In both the United States and China, people might share concerns about basic quality of life, fairness, and how ${trimmedTopic} affects everyday decisions.`,
      sources: ["General public information"],
      confidence: "low",
    },
    differences: {
      text: `The two countries might describe ${trimmedTopic} in different ways, for example by emphasizing different causes, responsibilities, or tradeoffs between short-term and long-term goals.`,
      sources: ["General public information"],
      confidence: "low",
    },
    whyDifferent: {
      text: `Views on ${trimmedTopic} might differ because of history, institutions, media, and everyday experiences that shape what people notice and which solutions feel realistic.`,
      sources: ["General public information"],
      confidence: "low",
    },
    lessons: {
      text: `The United States and China could each reflect on how the other talks about ${trimmedTopic}, and consider borrowing ideas that balance individual needs, community interests, and practical limits in different ways.`,
      sources: ["General public information"],
      confidence: "low",
    },
    source: "fallback",
  };
}


