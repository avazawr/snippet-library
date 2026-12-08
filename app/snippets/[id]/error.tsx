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
    <div>
      <h2>Could not load this delivery.</h2>
      <p>{message}</p>
      <button onClick={() => retry()}>Try again</button>
    </div>
  );
}
