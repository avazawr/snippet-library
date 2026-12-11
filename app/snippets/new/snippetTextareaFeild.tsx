"use client";

import { useFormContext } from "react-hook-form";
import { Label } from "@/components/ui/label";
import type { SnippetFormValues } from "./newSnippetForm";
import { Textarea } from "@/components/ui/textarea";

type SnippentFieldProps = {
  name: keyof SnippetFormValues;
  label: string;
};

export default function SnippetInputField({ name, label }: SnippentFieldProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<SnippetFormValues>();
  const error = errors[name];

  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Textarea
        id={name}
        className="bg-white"
        {...register(name, {
          required: `${label} is required`,
        })}
        aria-invalid={Boolean(error)}
      ></Textarea>
      {error ? (
        <p className="text-sm text-destructive">{error.message}</p>
      ) : null}
    </div>
  );
}
