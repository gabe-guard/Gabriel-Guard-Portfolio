import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { useProjectsRevealed } from "@/components/ProjectReveal";
import { getProject, isHiddenProject } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const slug = loaderData?.slug;
    if (slug && isHiddenProject(slug)) {
      return { meta: [{ title: "Projects — Gabriel Guard" }, { name: "robots", content: "noindex" }] };
    }
    const project = slug ? getProject(slug) : undefined;
    return { meta: [
      { title: `${project?.title ?? "Project"} — Gabriel Guard` },
      { name: "description", content: project?.tagline ?? "" },
      { property: "og:title", content: `${project?.title ?? "Project"} — Gabriel Guard` },
      { property: "og:description", content: project?.tagline ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { slug } = Route.useLoaderData();
  const revealed = useProjectsRevealed();
  return <ProjectBrowser project={revealed || !isHiddenProject(slug) ? getProject(slug) : undefined} />;
}
