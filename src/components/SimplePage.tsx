export function SimplePage({ title, text }: { title: string; text: string }) {
  return (
    <main className="min-h-screen bg-background text-foreground px-6 py-24">
      <a href="/" className="text-primary underline">← Home</a>
      <h1 className="mt-8 text-5xl font-serif">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{text}</p>
    </main>
  );
}
