import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, btn } from "@/components/SimplePage";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Hassan Mageye | The Silence We Flee" },
      { name: "description", content: "Films and projects by Hassan Mageye, including The Silence We Flee and Kimote." },
      { property: "og:title", content: "Projects — Hassan Mageye" },
      { property: "og:description", content: "Films and projects by Hassan Mageye, including The Silence We Flee and Kimote." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SimplePage title="Projects" intro="Stories of courage and justice, from Uganda to the world." sections={[
      { heading: "The Silence We Flee", body: <><p>A political thriller taking the viewer from Africa to California. Naomi's story reminds us that with courage we can find the allies we need to defend justice.</p><a className={btn} href="https://www.youtube.com/watch?v=Vtz6gk91SzQ" target="_blank" rel="noreferrer">Watch Trailer</a></> },
      { heading: "Kimote", body: <p>Winner of 7 Uganda Film Festival awards and Uganda's 2026 Academy Awards submission for Best International Feature Film.</p> },
    ]} />
  );
}
