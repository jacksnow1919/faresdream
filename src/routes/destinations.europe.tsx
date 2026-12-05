import { createFileRoute } from "@tanstack/react-router";
import { RegionHubPage, regionHead } from "@/components/site/RegionHub";

export const Route = createFileRoute("/destinations/europe")({
  head: () => regionHead("europe"),
  component: () => <RegionHubPage slug="europe" />,
});
