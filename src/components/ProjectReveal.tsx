import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const revealKeys = [
  "arrowup", "arrowup", "arrowdown", "arrowdown",
  "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a",
];
const ProjectRevealContext = createContext(false);

export function ProjectRevealProvider({ children }: { children: ReactNode }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (revealed) return;

    const recentKeys: string[] = [];
    const checkSequence = (event: KeyboardEvent) => {
      if (event.repeat || event.key === "Shift" || event.key === "CapsLock") return;
      const target = event.target;
      if (
        event.isComposing || event.ctrlKey || event.altKey || event.metaKey ||
        (target instanceof HTMLElement && (target.isContentEditable || target.matches("input, textarea, select")))
      ) {
        recentKeys.length = 0;
        return;
      }

      recentKeys.push(event.key.toLowerCase());
      if (recentKeys.length > revealKeys.length) recentKeys.shift();
      if (revealKeys.every((key, i) => key === recentKeys[i])) setRevealed(true);
    };

    // Observe keys before the home carousel handles arrow navigation.
    window.addEventListener("keydown", checkSequence, true);
    return () => window.removeEventListener("keydown", checkSequence, true);
  }, [revealed]);

  return <ProjectRevealContext.Provider value={revealed}>{children}</ProjectRevealContext.Provider>;
}

export function useProjectsRevealed() {
  return useContext(ProjectRevealContext);
}
