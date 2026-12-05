import { createFileRoute } from "@tanstack/react-router";
import { RegionHubPage, regionHead } from "@/components/site/RegionHub";

export const Route = createFileRoute("/destinations/africa")({
  head: () => regionHead("africa"),
  component: () => <RegionHubPage slug="africa" />,
});
