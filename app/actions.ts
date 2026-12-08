"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSnippet } from "@/lib/services/snippetsService";

export async function addSnippet(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const language = String(formData.get("language") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const code = String(formData.get("code") ?? "")
    .replace(/\\n/g, "\n")
    .trim();

  if (!title || !language || !description || !code) {
    throw new Error("title, language, description and code are required.");
  }

  await createSnippet({ title, language, description, code });
  revalidatePath("/snippets");
  redirect("/snippets");
}
