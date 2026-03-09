import { NextResponse } from "next/server";
import {
  createFakeComparison,
  type ComparisonResult,
} from "../../lib/comparison";
import { getSupabase } from "../../lib/supabase";

function resultToRow(topic: string, result: ComparisonResult) {
  return {
    topic,
    us_text: result.us.text,
    us_sources: result.us.sources,
    us_confidence: result.us.confidence,
    china_text: result.china.text,
    china_sources: result.china.sources,
    china_confidence: result.china.confidence,
    similarities_text: result.similarities.text,
    similarities_sources: result.similarities.sources,
    similarities_confidence: result.similarities.confidence,
    differences_text: result.differences.text,
    differences_sources: result.differences.sources,
    differences_confidence: result.differences.confidence,
    why_different_text: result.whyDifferent.text,
    why_different_sources: result.whyDifferent.sources,
    why_different_confidence: result.whyDifferent.confidence,
    lessons_text: result.lessons.text,
    lessons_sources: result.lessons.sources,
    lessons_confidence: result.lessons.confidence,
  };
}

async function saveResult(topic: string, result: ComparisonResult) {
  const supabase = getSupabase();
  if (!supabase) {
    console.log("Supabase: skipped (no SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY)");
    return;
  }
  const row = resultToRow(topic, result);
  const { error } = await supabase.from("comparisons").insert(row);
  if (error) {
    console.error("Supabase save error:", error.message, error.details);
  } else {
    console.log("Supabase: saved comparison for topic:", topic);
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const topic =
    typeof body.topic === "string"
      ? (body.topic as string)
      : "";

  const apiKey = process.env.OPENAI_API_KEY;
  console.log("Has OPENAI_API_KEY:", !!apiKey);

  if (!apiKey) {
    const fallback = createFakeComparison(topic);
    await saveResult(topic || "this topic", fallback);
    return NextResponse.json(fallback);
  }

  try {
    const completionResponse = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content: `
You help compare how a topic might be discussed in the United States and China.

Always respond with a single JSON object that matches this TypeScript type exactly:

type SectionSummary = {
  text: string;
  sources: string[];
  confidence: "low" | "medium" | "high";
};

type ComparisonResult = {
  topic: string;
  us: SectionSummary;
  china: SectionSummary;
  similarities: SectionSummary;
  differences: SectionSummary;
  whyDifferent: SectionSummary;
  lessons: SectionSummary;
};

Writing requirements:
- Use a neutral, balanced tone.
- Avoid extreme claims or strong language.
- Keep each field concise.
- Use a consistent structure across fields.
- For each section, list general sources (e.g. public information, news coverage) and give a simple confidence level.
`.trim(),
            },
            {
              role: "user",
              content: `Create a comparison for the topic: "${topic || "this topic"}". Keep the language neutral, simple, and high-level. Do not include real statistics or specific dates.`,
            },
          ],
        }),
      },
    );

    if (!completionResponse.ok) {
      console.error(
        "OpenAI HTTP error:",
        completionResponse.status,
        await completionResponse.text(),
      );
      const fallback = createFakeComparison(topic);
      await saveResult(topic || "this topic", fallback);
      return NextResponse.json(fallback);
    }

    const data = await completionResponse.json();
    const messageContent = data?.choices?.[0]?.message?.content;

    // Handle both string and array-of-parts formats
    let contentText = "";

    if (typeof messageContent === "string") {
      contentText = messageContent;
    } else if (Array.isArray(messageContent)) {
      const firstTextPart = messageContent.find(
        (part: any) => part?.type === "text" && typeof part.text === "string",
      );
      if (firstTextPart) {
        contentText = firstTextPart.text;
      }
    }

    let parsed: ComparisonResult | null = null;

    if (contentText) {
      try {
        parsed = JSON.parse(contentText) as ComparisonResult;
      } catch {
        parsed = null;
      }
    }

    const isSection = (section: any) =>
      section &&
      typeof section.text === "string" &&
      Array.isArray(section.sources) &&
      ["low", "medium", "high"].includes(section.confidence);

    if (
      !parsed ||
      typeof parsed.topic !== "string" ||
      !isSection(parsed.us) ||
      !isSection(parsed.china) ||
      !isSection(parsed.similarities) ||
      !isSection(parsed.differences) ||
      !isSection(parsed.whyDifferent) ||
      !isSection(parsed.lessons)
    ) {
      console.error("OpenAI JSON validation failed, falling back.");
      const fallback = createFakeComparison(topic);
      await saveResult(topic || "this topic", fallback);
      return NextResponse.json(fallback);
    }

    const result = { ...parsed, source: "openai" as const };
    await saveResult(topic || "this topic", result);
    return NextResponse.json(result);
  } catch (err) {
    console.error("OpenAI error (exception):", err);
    const fallback = createFakeComparison(topic);
    await saveResult(topic || "this topic", fallback);
    return NextResponse.json(fallback);
  }
}

