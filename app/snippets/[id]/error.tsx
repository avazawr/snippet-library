"use client";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const message =
    error instanceof Error ? error.message : "Something went wrong.";

  return (
    <main className="max-w-[1000px] mx-auto my-[55px] px-6">
      <h2 className="text-2xl mb-3">Could not load this delivery.</h2>
      <p className="text-base my-3 text-foreground">{message}</p>
      <button onClick={() => retry()}>Try again</button>
    </main>
  );
}
