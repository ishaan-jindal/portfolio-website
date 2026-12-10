"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/app/lib/projects";
import ProjectIndexRow from "../utils/ProjectIndexRow";
import ProjectPreviewModal from "../utils/ProjectPreviewModal";
import { Stagger, StaggerItem, Rise, EASE } from "../utils/motion";

type Props = {
  projects: Project[];
};

/** Sticky featured/preview panel — follows row hover and keyboard focus. */
const Preview = ({ project, index }: { project: Project; index: number }) => (
  <div className="ascii-panel sticky top-24 p-6">
    <p className="eyebrow">
      <span className="text-[var(--accent)]">
        {index === 0 ? "Featured" : "Preview"}
      </span>{" "}
      — {String(index + 1).padStart(2, "0")}
    </p>
    <p className="mt-5 font-mono text-4xl font-bold leading-none text-[var(--accent)]">
      {project.asciiLabel}
    </p>
    <h3 className="mt-4 text-xl font-bold uppercase tracking-[-0.02em] text-[var(--foreground)]">
      {project.title}
    </h3>
    <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--muted)]">
      {project.shortTitle} <span aria-hidden="true">·</span>{" "}
      <span className="text-[var(--accent-2)]">{project.discipline}</span>
    </p>
    <p className="mt-4 text-sm leading-6 text-[var(--soft)]">
      {project.description}
    </p>
    <div className="mt-4 flex flex-wrap gap-2">
      {project.stack.map((item) => (
        <span key={item} className="text-chip">
          {item}
        </span>
      ))}
    </div>
    <div className="mt-6 flex flex-wrap gap-3">
      {project.githubLink && (
        <a
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-button"
        >
          Source
        </a>
      )}
      {project.liveLink && (
        <a
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-button"
        >
          Live
        </a>
      )}
      <Link
        href={`/projects/${project.id}`}
        prefetch={false}
        className="text-button"
      >
        Full page <span aria-hidden="true">→</span>
      </Link>
    </div>
  </div>
);

const ProjectsSection = ({ projects }: Props) => {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [preview, setPreview] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div>
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <Rise scroll>
          <div>
            <p className="eyebrow">
              <span className="text-[var(--accent)]">
                {String(2).padStart(2, "0")}
              </span>{" "}
              / 06
            </p>
            <h2 className="section-title mt-4">
              Selected
              <br />
              projects
            </h2>
          </div>
        </Rise>

        <Rise scroll delay={0.1}>
          <div className="lg:max-w-sm lg:text-right">
            <p className="text-sm leading-6 text-[var(--soft)]">
              Things I built because I wanted them to exist.
              <br />
              Some are tools, two are chat apps, one is a CSS crime scene.
            </p>
            <a
              href="https://github.com/ishaan-jindal?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
            >
              View all
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </Rise>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <Stagger className="border-t border-[var(--border)]" gap={0.045}>
          {projects.map((project, index) => (
            <StaggerItem key={project.id} as="div">
              <ProjectIndexRow
                project={project}
                index={index}
                onClick={() => setActiveProject(index)}
                onPreview={() => setPreview(index)}
              />
            </StaggerItem>
          ))}
        </Stagger>

        <div className="hidden lg:block" role="region" aria-label="Project preview">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={projects[preview].id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reduce ? 0 : 0.18, ease: EASE }}
            >
              <Preview project={projects[preview]} index={preview} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {activeProject !== null && (
          <ProjectPreviewModal
            project={projects[activeProject]}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectsSection;
