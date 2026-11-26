import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/SimplePage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — The Silence We Flee" },
      { name: "description", content: "Contact page for The Silence We Flee." },
      { property: "og:title", content: "Contact — The Silence We Flee" },
      { property: "og:description", content: "Contact page for The Silence We Flee." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <SimplePage title="Contact" text="Content for this page is coming soon." />,
});
