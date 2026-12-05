import { createFileRoute } from "@tanstack/react-router";
import { RegionHubPage, regionHead } from "@/components/site/RegionHub";

export const Route = createFileRoute("/destinations/americas")({
  head: () => regionHead("americas"),
  component: () => <RegionHubPage slug="americas" />,
});
