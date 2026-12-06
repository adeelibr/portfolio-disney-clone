"use client";

import useSWR from "swr";

type Suggestion = { success: boolean; message: string };

async function fetchSuggestion(term: string): Promise<Suggestion> {
  const response = await fetch(
    `/api/suggestions?term=${encodeURIComponent(term)}`
  );
  const data: Suggestion = await response.json();

  if (!response.ok || !data.success) throw new Error(data.message);
  return data;
}

type SuggestionsAIProps = {
  term: string;
};

function SuggestionsAI({ term }: SuggestionsAIProps) {
  // Key by term: a fixed key showed the previous search's suggestion.
  const { data, error, isLoading } = useSWR(
    term ? ["suggestions", term] : null,
    ([, value]) => fetchSuggestion(value),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      shouldRetryOnError: false,
    }
  );

  // The assistant is optional: hide it rather than show an error.
  if (!term || error) return null;

  return (
    <div className="flex space-x-5 items-center px-10" aria-live="polite">
      {isLoading || !data ? (
        <>
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900 dark:border-white" />
          <p className="text-sm text-gray-400">AI Assistant is thinking...</p>
        </>
      ) : (
        <>
          <div className="animate-pulse rounded-full bg-gradient-to-t from-white h-10 w-10 border-2 flex-shrink-0 border-white" />
          <div>
            <p className="text-sm text-gray-400">AI Assistant Suggests:</p>
            <p className="italic text-xl whitespace-pre-line">{data.message}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default SuggestionsAI;
