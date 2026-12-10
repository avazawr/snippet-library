"use client";

import Link from "next/link";
import { useState } from "react";
import type { Snippet } from "@/lib/services/snippetsService";

export default function SnippetsFilter({
  snippets,
  languages,
}: {
  snippets: Snippet[];
  languages: string[];
}) {
  const [language, setLanguage] = useState<(typeof languages)[number]>("all");

  const visible =
    language === "all"
      ? snippets
      : snippets.filter((snippet) => snippet.language === language);

  return (
    <div>
      <div className="flex flex-wrap gap-3 items-center justify-between mb-5">
        <div className="flex gap-2 items-center">
          <label
            className="text-[var(--muted)] text-[0.95rem]"
            htmlFor="language-filter"
          >
            Language
          </label>
          <select
            className="font-[inherit] border border-border rounded-lg px-3 py-[0.55rem] bg-white text-text"
            id="language-filter"
            value={language}
            onChange={(event) =>
              setLanguage(event.target.value as (typeof languages)[number])
            }
          >
            {languages.map((value) => (
              <option key={value} value={value}>
                {value === "all" ? "All" : value}
              </option>
            ))}
          </select>
        </div>
        {
          <Link
            className="inline-block bg-primary text-white px-[22px] py-[11px] rounded-lg mt-3 transition-colors duration-200 hover:bg-primary-hover"
            href="/snippets/new"
          >
            New snippet
          </Link>
        }
      </div>

      {visible.length === 0 ? (
        <p className="state-message">No snippets match this filter.</p>
      ) : (
        <ul className="list-none m-0 p-0 grid gap-3">
          {visible.map((snippet) => (
            <li
              className="border border-border rounded-[calc(var(--radius)-2px)] px-4 py-[0.9rem] bg-white"
              key={snippet.id}
            >
              <Link
                className="font-semibold no-underline block"
                href={`/snippets/${snippet.id}`}
              >
                {snippet.title} ({snippet.language})
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
