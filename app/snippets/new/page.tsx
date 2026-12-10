import { addSnippet } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function NewSnippetPage() {
  return (
    <main className="max-w-[1000px] mx-auto my-[55px] px-6">
      <section className="panel">
        <h1 className="text-[32px] leading-[1.2] mb-5">New snippet request</h1>

        <form className="grid gap-[0.85rem]" action={addSnippet}>
          <div className="grid gap-2">
            <Label htmlFor="title">title</Label>
            <Input id="title" name="title" required className="bg-white" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="language">language</Label>
            <Input
              id="language"
              name="language"
              required
              className="bg-white"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">description</Label>
            <Input
              id="description"
              name="description"
              required
              className="bg-white"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="code">code</Label>
            <Textarea
              name="code"
              id="code"
              required
              className="bg-white"
            ></Textarea>
          </div>
          <div>
            <Button type="submit">Create snippet</Button>
          </div>
        </form>
      </section>
    </main>
  );
}
