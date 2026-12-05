import { createFileRoute } from "@tanstack/react-router";
import { RegionHubPage, regionHead } from "@/components/site/RegionHub";

export const Route = createFileRoute("/destinations/asia")({
  head: () => regionHead("asia"),
  component: () => <RegionHubPage slug="asia" />,
});
