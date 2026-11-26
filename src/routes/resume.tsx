import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/SimplePage";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — The Silence We Flee" },
      { name: "description", content: "Resume page for The Silence We Flee." },
      { property: "og:title", content: "Resume — The Silence We Flee" },
      { property: "og:description", content: "Resume page for The Silence We Flee." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <SimplePage title="Resume" text="Content for this page is coming soon." />,
});
