import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, btn } from "@/components/SimplePage";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — Hassan Mageye | The Silence We Flee" },
      { name: "description", content: "Screenings, festivals and events for The Silence We Flee and Hassan Mageye." },
      { property: "og:title", content: "Events — Hassan Mageye" },
      { property: "og:description", content: "Screenings, festivals and events for The Silence We Flee and Hassan Mageye." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SimplePage title="Events" intro="Where to meet the film and the filmmaker." sections={[
      { heading: "Festivals & Screenings", body: <p>Hassan Mageye has presented his work at film events including CineSud, NL Film Fonds and Doc Days. New screening dates for The Silence We Flee will be announced here.</p> },
      { heading: "Host a Screening", body: <><p>Want to bring The Silence We Flee to your community, school or festival as a tool for social change?</p><a className={btn} href="/contact">Get in Touch</a></> },
    ]} />
  );
}
