import { addSnippet } from "@/app/actions";

export default function NewSnippetPage() {
  return (
    <main className="max-w-[1000px] mx-auto my-[55px] px-6">
      <section className="panel">
        <h1 className="text-[32px] leading-[1.2] mb-5">New snippet request</h1>

        <form className="grid gap-[0.85rem]" action={addSnippet}>
          <label className="grid gap-[0.35rem] font-semibold">
            title
            <input
              name="title"
              required
              className="font-[inherit] border border--border rounded-lg px-3 py-[0.55rem] bg-white text-text"
            />
          </label>
          <label className="grid gap-[0.35rem] font-semibold">
            language
            <input
              name="language"
              required
              className="font-[inherit] border border-border rounded-lg px-3 py-[0.55rem] bg-white text-text"
            />
          </label>
          <label className="grid gap-[0.35rem] font-semibold">
            description
            <input
              name="description"
              required
              className="font-[inherit] border border-border rounded-lg px-3 py-[0.55rem] bg-white text-text"
            />
          </label>
          <label className="grid gap-[0.35rem] font-semibold">
            code
            <textarea
              name="code"
              required
              className="font-[inherit] border border-border rounded-lg px-3 py-[0.55rem] bg-white text-text"
            ></textarea>
          </label>
          <div>
            <button
              type="submit"
              className="inline-block bg-primary text-white px-[22px] py-[11px] rounded-lg mt-3 transition-colors duration-200 hover:bg-primary-hover"
            >
              Create snippet
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
