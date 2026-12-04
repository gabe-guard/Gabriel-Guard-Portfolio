import { createFileRoute } from "@tanstack/react-router";
import { ProjectBrowserLayout } from "@/components/ProjectBrowser";

export const Route = createFileRoute("/projects")({
  component: ProjectBrowserLayout,
});
