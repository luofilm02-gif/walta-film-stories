import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/SimplePage";

export const Route = createFileRoute("/bio")({
  head: () => ({
    meta: [
      { title: "Bio — Hassan Mageye | The Silence We Flee" },
      { name: "description", content: "Meet Hassan Mageye, award-winning Ugandan filmmaker behind Kimote and The Silence We Flee." },
      { property: "og:title", content: "Bio — Hassan Mageye" },
      { property: "og:description", content: "Meet Hassan Mageye, award-winning Ugandan filmmaker behind Kimote and The Silence We Flee." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {

  return (
    <SimplePage title="Bio" intro="Hassan Mageye is an award-winning Ugandan filmmaker telling stories that move from Africa to the world." sections={[
      { heading: "The Filmmaker", body: <p>Hassan Mageye writes and directs films about courage, justice and the people who stand up against injustice. His work carries Ugandan stories to international audiences.</p> },
      { heading: "Kimote", body: <p>His feature Kimote won 7 awards at the Uganda Film Festival — including Best Feature Film, Best Director and Best Screenplay — and was selected as Uganda's submission for Best International Feature Film at the 2026 Academy Awards.</p> },
      { heading: "The Silence We Flee", body: <p>His new film is a high-stakes political thriller from Africa to California, following Naomi, a young woman drawn into fighting systemic corruption as her father's last request.</p> },
    ]} />
  );
}
