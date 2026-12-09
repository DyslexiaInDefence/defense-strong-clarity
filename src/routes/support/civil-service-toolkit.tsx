import { createFileRoute } from "@tanstack/react-router";
import CivilServiceToolkitPage from "@/pages/support/CivilServiceToolkitPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/support/civil-service-toolkit")({
  component: CivilServiceToolkitPage,
  head: () => pageHead("/support/civil-service-toolkit"),
});
