import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, btn } from "@/components/SimplePage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Hassan Mageye | The Silence We Flee" },
      { name: "description", content: "Contact Hassan Mageye about The Silence We Flee — press, screenings and partnerships." },
      { property: "og:title", content: "Contact — Hassan Mageye" },
      { property: "og:description", content: "Contact Hassan Mageye about The Silence We Flee — press, screenings and partnerships." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SimplePage title="Contact" intro="For press, screenings, partnerships or investment in The Silence We Flee." sections={[
      { heading: "Get in Touch", body: <><p>Interested in joining our efforts to bring The Silence We Flee to audiences? We welcome your participation.</p><a className={btn} href="/#comp-msdlew5j">Contribute or Invest</a></> },
      { heading: "Follow the Film", body: <p>Watch the trailer on <a className="text-accent underline" href="https://www.youtube.com/watch?v=Vtz6gk91SzQ" target="_blank" rel="noreferrer">YouTube</a> and see behind the scenes in the <a className="text-accent underline" href="/blank-2">Gallery</a>.</p> },
    ]} />
  );
}
