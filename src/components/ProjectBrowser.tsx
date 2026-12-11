import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { ProjectMediaCarousel } from "@/components/ProjectMediaCarousel";
import { ProjectBlog } from "@/components/ProjectBlog";
import { isHiddenProject, projects, publicProjects, type Project } from "@/data/projects";
import { useProjectsRevealed } from "@/components/ProjectReveal";

export function ProjectBrowser({ project }: { project?: Project }) {
  const revealed = useProjectsRevealed();
  const [revealedOnMount] = useState(revealed);
  const visibleProjects = revealed ? projects : publicProjects;
  const engineeringProjects = visibleProjects.filter((item) => !item.personal);
  const personalProjects = visibleProjects.filter((item) => item.personal);
  const animateReveal = revealed && !revealedOnMount;
  const index = useRef<HTMLDivElement>(null);
  const blogToggle = useRef<HTMLElement>(null);
  const blogEdge = useRef<SVGPathElement>(null);
  const blogEdgeId = useId();

  useEffect(() => {
    const list = index.current;
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!list || !active) return;

    const showActiveProject = () => {
      if (!list.clientHeight) return;
      const listBounds = list.getBoundingClientRect();
      const itemBounds = active.getBoundingClientRect();
      if (itemBounds.bottom > listBounds.bottom) list.scrollTop += itemBounds.bottom - listBounds.bottom;
      if (itemBounds.top < listBounds.top) list.scrollTop -= listBounds.top - itemBounds.top;
    };

    showActiveProject();
    const resize = new ResizeObserver(showActiveProject);
    resize.observe(list);
    return () => resize.disconnect();
  }, [project?.slug, revealed]);

  useEffect(() => {
    const toggle = blogToggle.current;
    const edge = blogEdge.current;
    if (!toggle || !edge || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const resetGlow = () => {
      toggle.style.removeProperty("--blog-glow-strength");
      edge.setAttribute("d", "M0 12 H10000");
    };
    const moveGlow = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const bounds = toggle.getBoundingClientRect();
      const edgeX = Math.max(bounds.left, Math.min(bounds.right, event.clientX));
      const heightAbove = bounds.top - event.clientY;
      const distance = Math.hypot(event.clientX - edgeX, heightAbove);
      const strength = Math.max(0, 1 - distance / 52);
      const lift = Math.max(0, heightAbove) * strength * .8;
      const x = edgeX - bounds.left;
      const peak = 12 - lift;
      toggle.style.setProperty("--blog-glow-x", `${x}px`);
      toggle.style.setProperty("--blog-glow-strength", String(strength * .75));
      edge.setAttribute("d",
        `M0 12 H${x - 86} C${x - 41} 12 ${x - 32} ${peak} ${x} ${peak} S${x + 41} 12 ${x + 86} 12 H${bounds.width}`);
    };
    const leaveWindow = (event: PointerEvent) => {
      if (event.relatedTarget === null) resetGlow();
    };

    window.addEventListener("pointermove", moveGlow, { passive: true });
    window.addEventListener("pointerout", leaveWindow);
    window.addEventListener("scroll", resetGlow, { passive: true });
    window.addEventListener("blur", resetGlow);
    return () => {
      window.removeEventListener("pointermove", moveGlow);
      window.removeEventListener("pointerout", leaveWindow);
      window.removeEventListener("scroll", resetGlow);
      window.removeEventListener("blur", resetGlow);
    };
  }, [project?.slug]);

  function renderProject(item: Project) {
    return (
      <li key={item.slug} className={animateReveal && isHiddenProject(item.slug) ? "project-reveal" : undefined}>
        <Link
          to="/projects/$slug"
          params={{ slug: item.slug }}
          className="project-browser-item"
          aria-current={project?.slug === item.slug ? "page" : undefined}
        >
          <div className="min-w-0">
            <p className="project-pane-label text-primary">{item.category} · {item.year}</p>
            <p className="project-browser-item-title">{item.title}</p>
            <p className="project-browser-item-sub">{item.tagline}</p>
          </div>
          <ArrowRight className="project-browser-item-arrow" size={15} aria-hidden="true" />
        </Link>
      </li>
    );
  }

  return (
    <div className={`project-browser${project ? " has-project" : ""}`}>
      <header className="project-browser-heading project-pane-label">
        <Link to="/projects" className="project-mobile-back"><ArrowLeft size={15} /> Projects</Link>
        {project
          ? <span className="project-browser-title">Engineering Projects</span>
          : <h1 className="project-browser-title">Engineering Projects</h1>}
        <span>{visibleProjects.length} projects</span>
      </header>

      <div className="project-browser-grid">
        <nav className="project-browser-index" aria-label="Project index">
          <div className="project-pane-bar project-pane-label">Index</div>
          <div ref={index} className="project-browser-list">
            <ul aria-label="Engineering projects">{engineeringProjects.map(renderProject)}</ul>
            {personalProjects.length > 0 && (
              <>
                <h2 className="project-browser-divider project-pane-label">Personal Projects</h2>
                <ul aria-label="Personal projects">{personalProjects.map(renderProject)}</ul>
              </>
            )}
          </div>
        </nav>

        {project ? (
          <>
            <section className="project-browser-summary" aria-labelledby="project-title">
              <div className="project-pane-bar project-pane-label">
                <span>Summary</span>
                <Link to="/projects" className="project-summary-close" aria-label="Close project">
                  <X size={15} aria-hidden="true" />
                </Link>
              </div>
              <div className="project-summary-copy" key={project.slug}>
                <h1 id="project-title" className="project-summary-title font-display">{project.title}</h1>
                <p className="project-pane-label project-summary-category">{project.category} · {project.tagline}</p>
                <p className="project-summary-intro">{project.summary}</p>
                {project.highlights.length > 0 && (
                  <ul className="project-summary-highlights" aria-label="Highlights">
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                )}
                <dl className="project-summary-facts">
                  <div><dt className="project-pane-label">Role</dt><dd>{project.role}</dd></div>
                  <div><dt className="project-pane-label">Year</dt><dd>{project.year}</dd></div>
                </dl>
                {project.skills.length > 0 && (
                  <>
                    <h2 className="project-pane-label project-summary-subhead">Skills</h2>
                    <ul className="project-summary-skills">
                      {project.skills.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                  </>
                )}
                {project.links && project.links.length > 0 && (
                  <>
                    <h2 className="project-pane-label project-summary-subhead">Useful links</h2>
                    <ul className="project-summary-links">
                      {project.links.map((link) => (
                        <li key={link.href}>
                          <a href={link.href} target="_blank" rel="noopener noreferrer">
                            {link.label}<ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </section>
            <ProjectMediaCarousel key={project.slug} project={project} />
          </>
        ) : (
          <p className="project-browser-idle project-pane-label">Select a project</p>
        )}
      </div>

      {project && (
        <details key={project.slug} className="project-blog" open>
          <summary ref={blogToggle} className="project-blog-toggle">
            <svg className="project-blog-edge" width="100%" height="24" aria-hidden="true">
              <path ref={blogEdge} id={blogEdgeId} d="M0 12 H10000" />
            </svg>
            <svg className="project-blog-edge project-blog-edge-glow" width="100%" height="24" aria-hidden="true">
              <use href={`#${blogEdgeId}`} />
            </svg>
            Project blog <ChevronDown size={20} aria-hidden="true" />
          </summary>
          <ProjectBlog project={project} />
        </details>
      )}
    </div>
  );
}
