import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/SimplePage";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — The Silence We Flee" },
      { name: "description", content: "Projects page for The Silence We Flee." },
      { property: "og:title", content: "Projects — The Silence We Flee" },
      { property: "og:description", content: "Projects page for The Silence We Flee." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <SimplePage title="Projects" text="Content for this page is coming soon." />,
});
