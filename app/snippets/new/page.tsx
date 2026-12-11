import NewDeliveryForm from "./newSnippetForm";

export default function NewSnippetPage() {
  return (
    <main className="max-w-[1000px] mx-auto my-[55px] px-6">
      <section className="panel">
        <h1 className="text-[32px] leading-[1.2] mb-5">New snippet request</h1>
        <NewDeliveryForm />
      </section>
    </main>
  );
}
