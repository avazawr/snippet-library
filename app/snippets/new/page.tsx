import { addSnippet } from "@/app/actions";

export default function NewSnippetPage() {
  return (
    <main>
      <section className="panel">
        <h1>New snippet request</h1>

        <form className="stack-form" action={addSnippet}>
          <label>
            title
            <input name="title" required />
          </label>
          <label>
            language
            <input name="language" required />
          </label>
          <label>
            description
            <input name="description" required />
          </label>
          <label>
            code
            <textarea name="code" required></textarea>
          </label>
          <div className="actions">
            <button type="submit">Create snippet</button>
          </div>
        </form>
      </section>
    </main>
  );
}
