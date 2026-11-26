import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/SimplePage";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Hassan Mageye | The Silence We Flee" },
      { name: "description", content: "Filmography, awards and recognition of Ugandan filmmaker Hassan Mageye." },
      { property: "og:title", content: "Resume — Hassan Mageye" },
      { property: "og:description", content: "Filmography, awards and recognition of Ugandan filmmaker Hassan Mageye." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {

  return (
    <SimplePage title="Resume" intro="Selected films, awards and recognition." sections={[
      { heading: "Filmography", body: <ul className="list-disc pl-6"><li><b>The Silence We Flee</b> — Writer / Director (political thriller, in production)</li><li><b>Kimote</b> — Writer / Director (feature film)</li></ul> },
      { heading: "Awards", body: <ul className="list-disc pl-6"><li>Uganda Film Festival — 7 awards for Kimote: Best Actor, Best Feature Film, Best Supporting Actor, Best Director, Best Screenplay, Best Cinematography, Best Indigenous Film</li><li>Kimote — Uganda's submission, Best International Feature Film, 2026 Academy Awards</li></ul> },
      { heading: "Press", body: <p>Interviewed by reporter Tom Vacar about The Silence We Flee.</p> },
    ]} />
  );
}
