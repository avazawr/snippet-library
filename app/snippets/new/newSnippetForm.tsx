"use client";

import { addSnippet } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { FormProvider, useForm } from "react-hook-form";
import SnippetInputField from "./snippetInputFeild";
import SnippetTextareaField from "./snippetTextareaFeild";

export type SnippetFormValues = {
  title: string;
  language: string;
  description: string;
  code: string;
};

export default function NewDeliveryForm() {
  async function onSubmit(data: SnippetFormValues) {
    await addSnippet(data);
    methods.reset();
  }

  const methods = useForm<SnippetFormValues>();

  return (
    <FormProvider {...methods}>
      <form
        className="grid gap-[0.85rem]"
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <SnippetInputField name="title" label="Title" />
        <SnippetInputField name="language" label="Language" />
        <SnippetInputField name="description" label="Description" />
        <SnippetTextareaField name="code" label="Code" />

        <div>
          <Button type="submit">Create snippet</Button>
        </div>
      </form>
    </FormProvider>
  );
}
