"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/badge";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.article
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
          >
            <button
              ref={closeButtonRef}
              className="modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={19} />
            </button>
            <div className={`modal-hero accent-${project.accent}`}>
              <div className="modal-orbit" />
              <project.icon size={42} strokeWidth={1.4} />
              <p>SELECTED CASE STUDY</p>
              <h2 id="project-modal-title">{project.title}</h2>
              <div className="modal-tech">
                {project.technologies.map((technology) => (
                  <Badge key={technology}>{technology}</Badge>
                ))}
              </div>
            </div>
            <div className="modal-body">
              <div className="modal-metrics">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
              <div className="case-study-grid">
                <section>
                  <span>01 / Challenge</span>
                  <p>{project.challenge}</p>
                </section>
                <section>
                  <span>02 / Solution</span>
                  <p>{project.solution}</p>
                </section>
                <section>
                  <span>03 / Result</span>
                  <p>{project.result}</p>
                </section>
                <section>
                  <span>Core capabilities</span>
                  <ul>
                    {project.capabilities.map((capability) => (
                      <li key={capability}>
                        <Check size={15} /> {capability}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
              <div className="architecture-card">
                <div>
                  <span>INPUTS</span>
                  <strong>Business data</strong>
                </div>
                <ArrowUpRight />
                <div>
                  <span>LOGIC</span>
                  <strong>Automation + AI</strong>
                </div>
                <ArrowUpRight />
                <div>
                  <span>OUTPUT</span>
                  <strong>Actionable system</strong>
                </div>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
