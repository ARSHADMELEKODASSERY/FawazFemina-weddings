import { createFileRoute } from "@tanstack/react-router";
import { Invitation } from "@/components/wedding/Invitation";
import { wedding } from "@/config/wedding";

const shareImageUrl = new URL(wedding.site.shareImage, wedding.site.url).href;
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: wedding.site.title },
      { name: "description", content: wedding.site.description },
      { property: "og:title", content: wedding.site.title },
      { property: "og:description", content: wedding.site.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: wedding.site.url },
      { property: "og:image", content: shareImageUrl },
      { property: "og:image:secure_url", content: shareImageUrl },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "768" },
      { property: "og:image:height", content: "1024" },
      { property: "og:image:alt", content: "Fawaz and Femina, together on their wedding day" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: wedding.site.title },
      { name: "twitter:description", content: wedding.site.description },
      { name: "twitter:image", content: shareImageUrl },
    ],
  }),
  component: Invitation,
});
