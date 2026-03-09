"use client";

type TopicInputProps = {
  topic: string;
  onTopicChange: (value: string) => void;
  onCompare: () => void;
  isLoading: boolean;
  error: string | null;
};

export function TopicInput({
  topic,
  onTopicChange,
  onCompare,
  isLoading,
  error,
}: TopicInputProps) {
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-6 text-center">
      <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
        US-China Topic Comparator
      </h1>
      <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Enter a topic to compare how it might be discussed in the United States and China.
      </p>
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Enter a topic"
          value={topic}
          onChange={(event) => onTopicChange(event.target.value)}
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-black shadow-sm outline-none focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
        />
        <button
          type="button"
          onClick={onCompare}
          disabled={isLoading}
          className="h-11 rounded-lg bg-black px-5 text-sm font-medium text-white shadow-sm hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 focus:ring-offset-white dark:bg-zinc-100 dark:text-black dark:hover:bg-white"
        >
          {isLoading ? "Comparing..." : "Compare"}
        </button>
      </div>
      {error && (
        <p className="w-full max-w-xl text-left text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

