import type { ComparisonResult } from "../lib/comparison";

type ComparisonResultsProps = {
  result: ComparisonResult;
};

export function ComparisonResults({ result }: ComparisonResultsProps) {
  return (
    <section className="mt-6 w-full max-w-xl space-y-4 text-left">
      <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500">
        Results (placeholder)
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            US
          </h3>
          <p className="text-xs text-zinc-500">{result.us.text}</p>
          <p className="mt-1 text-[10px] text-zinc-400">
            Sources: {result.us.sources.join(", ") || "Not specified"} • Confidence:{" "}
            {result.us.confidence}
          </p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            China
          </h3>
          <p className="text-xs text-zinc-500">{result.china.text}</p>
          <p className="mt-1 text-[10px] text-zinc-400">
            Sources: {result.china.sources.join(", ") || "Not specified"} • Confidence:{" "}
            {result.china.confidence}
          </p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Similarities
          </h3>
          <p className="text-xs text-zinc-500">{result.similarities.text}</p>
          <p className="mt-1 text-[10px] text-zinc-400">
            Sources: {result.similarities.sources.join(", ") || "Not specified"} • Confidence:{" "}
            {result.similarities.confidence}
          </p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Differences
          </h3>
          <p className="text-xs text-zinc-500">{result.differences.text}</p>
          <p className="mt-1 text-[10px] text-zinc-400">
            Sources: {result.differences.sources.join(", ") || "Not specified"} • Confidence:{" "}
            {result.differences.confidence}
          </p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 md:col-span-2">
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Why are they different?
          </h3>
          <p className="text-xs text-zinc-500">{result.whyDifferent.text}</p>
          <p className="mt-1 text-[10px] text-zinc-400">
            Sources: {result.whyDifferent.sources.join(", ") || "Not specified"} • Confidence:{" "}
            {result.whyDifferent.confidence}
          </p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 md:col-span-2">
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            What each can learn
          </h3>
          <p className="text-xs text-zinc-500">{result.lessons.text}</p>
          <p className="mt-1 text-[10px] text-zinc-400">
            Sources: {result.lessons.sources.join(", ") || "Not specified"} • Confidence:{" "}
            {result.lessons.confidence}
          </p>
        </div>
      </div>
    </section>
  );
}

