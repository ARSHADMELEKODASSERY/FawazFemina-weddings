import { createFileRoute } from "@tanstack/react-router";
import { Invitation } from "@/components/wedding/Invitation";
import { wedding } from "@/config/wedding";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: wedding.site.title },
      { name: "description", content: wedding.site.description },
      { property: "og:title", content: wedding.site.title },
      { property: "og:description", content: wedding.site.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: wedding.site.title },
      { name: "twitter:description", content: wedding.site.description },
    ],
  }),
  component: Invitation,
});
