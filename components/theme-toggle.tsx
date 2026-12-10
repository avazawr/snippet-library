"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Field className="w-fit" orientation="horizontal">
      <Switch
        id="themeSwitch"
        onCheckedChange={() =>
          setTheme(resolvedTheme === "dark" ? "light" : "dark")
        }
      />
      <FieldLabel htmlFor="themeSwitch">Theme</FieldLabel>
    </Field>
  );
}
