import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/SimplePage";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — The Silence We Flee" },
      { name: "description", content: "Events page for The Silence We Flee." },
      { property: "og:title", content: "Events — The Silence We Flee" },
      { property: "og:description", content: "Events page for The Silence We Flee." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <SimplePage title="Events" text="Content for this page is coming soon." />,
});
