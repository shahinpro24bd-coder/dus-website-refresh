import { createFileRoute } from "@tanstack/react-router";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Website Administration | DUS Dhaka" },
      { name: "description", content: "Secure DUS website content, images and visitor-message administration." },
      { property: "og:title", content: "DUS Website Administration" },
      { property: "og:description", content: "Authorised administrators only." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboard,
});
