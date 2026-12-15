import { createFileRoute } from "@tanstack/react-router";
import AppgPage from "@/pages/AppgPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/appg")({
  component: AppgPage,
  head: () => pageHead("/appg"),
});
