import { createFileRoute } from "@tanstack/react-router";
import { RegionHubPage, regionHead } from "@/components/site/RegionHub";

export const Route = createFileRoute("/destinations/middle-east")({
  head: () => regionHead("middle-east"),
  component: () => <RegionHubPage slug="middle-east" />,
});
