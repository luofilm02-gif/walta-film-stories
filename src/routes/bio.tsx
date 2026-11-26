import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/SimplePage";

export const Route = createFileRoute("/bio")({
  head: () => ({
    meta: [
      { title: "Bio — The Silence We Flee" },
      { name: "description", content: "Bio page for The Silence We Flee." },
      { property: "og:title", content: "Bio — The Silence We Flee" },
      { property: "og:description", content: "Bio page for The Silence We Flee." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <SimplePage title="Bio" text="Content for this page is coming soon." />,
});
