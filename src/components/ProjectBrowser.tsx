import { Link, Outlet } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { ProjectMediaCarousel } from "@/components/ProjectMediaCarousel";
import { ProjectBlog } from "@/components/ProjectBlog";
import { projects, type Project } from "@/data/projects";

const hiddenProjectSlugs = new Set(["longhorn-racing-pedal-box", "uro-flow-rig"]);
const defaultProjects = projects.filter((project) => !hiddenProjectSlugs.has(project.slug));
const revealKeys = [
  "arrowup", "arrowup", "arrowdown", "arrowdown",
  "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a",
];
const ProjectRevealContext = createContext<[boolean, (revealed: boolean) => void]>([false, () => {}]);

export function ProjectBrowserLayout() {
  const revealState = useState(false);

  return (
    <ProjectRevealContext.Provider value={revealState}>
      <Outlet />
    </ProjectRevealContext.Provider>
  );
}

export function ProjectBrowser({ project }: { project?: Project }) {
  const [revealed, setRevealed] = useContext(ProjectRevealContext);
  const [revealedOnMount] = useState(revealed);
  const visibleProjects = revealed ? projects : defaultProjects;
  const animateReveal = revealed && !revealedOnMount;
  const index = useRef<HTMLUListElement>(null);
  const blogToggle = useRef<HTMLElement>(null);
  const blogEdge = useRef<SVGPathElement>(null);
  const blogEdgeId = useId();

  useEffect(() => {
    if (project || revealed) return;

    const recentKeys: string[] = [];
    const checkSequence = (event: KeyboardEvent) => {
      if (event.repeat || event.key === "Shift" || event.key === "CapsLock") return;
      const target = event.target;
      if (
        event.defaultPrevented || event.isComposing || event.ctrlKey || event.altKey || event.metaKey ||
        (target instanceof HTMLElement && (target.isContentEditable || target.matches("input, textarea, select")))
      ) {
        recentKeys.length = 0;
        return;
      }

      recentKeys.push(event.key.toLowerCase());
      if (recentKeys.length > revealKeys.length) recentKeys.shift();
      if (revealKeys.every((key, i) => key === recentKeys[i])) setRevealed(true);
    };

    window.addEventListener("keydown", checkSequence);
    return () => window.removeEventListener("keydown", checkSequence);
  }, [project, revealed, setRevealed]);

  useEffect(() => {
    const list = index.current;
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!list || !active || !list.clientHeight) return;
    const listBounds = list.getBoundingClientRect();
    const itemBounds = active.getBoundingClientRect();
    if (itemBounds.bottom > listBounds.bottom) list.scrollTop += itemBounds.bottom - listBounds.bottom;
    if (itemBounds.top < listBounds.top) list.scrollTop -= listBounds.top - itemBounds.top;
  }, [project?.slug]);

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
          <ul ref={index} className="project-browser-list">
            {visibleProjects.map((item) => (
              <li
                key={item.slug}
                className={animateReveal && hiddenProjectSlugs.has(item.slug) ? "project-browser-reveal" : undefined}
              >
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
            ))}
          </ul>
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
