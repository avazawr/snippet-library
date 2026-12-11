"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSnippet } from "@/lib/services/snippetsService";
import { getSnippetsByIds } from "@/lib/services/snippetsService";

type SnippetInput = {
  title: string;
  language: string;
  description: string;
  code: string;
};

export async function addSnippet(input: SnippetInput) {
  const { title, language, description, code } = input;

  if (
    typeof title !== "string" ||
    typeof language !== "string" ||
    typeof description !== "string" ||
    typeof code !== "string"
  ) {
    throw new Error("Title, language, description and code are required");
  }

  const prittyCode: string = String(code ?? "")
    .replace(/\\n/g, "\n")
    .trim();

  await createSnippet({ title, language, description, code: prittyCode });
  revalidatePath("/snippets");
}

export async function fetchSnippetsByIds(ids: string[]) {
  return getSnippetsByIds(ids);
}
