import Section from "./Section";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="04 — Builds" title="Projects">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group flex flex-col rounded-2xl border border-line bg-surface/50 p-6 transition-colors hover:border-amber/50"
          >
            <div className="flex items-center justify-between font-mono text-xs text-ash">
              <span>{project.period}</span>
              <span className="text-indigo">{project.type}</span>
            </div>
            <h3 className="mt-3 font-display text-xl font-bold text-paper">
              {project.title}
            </h3>
            <p className="mt-2 flex-1 leading-relaxed text-ash">
              {project.description}
            </p>
            <div className="mt-5 flex gap-4 font-mono text-xs">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-amber underline-offset-4 hover:underline focus-ring"
                >
                  {link.label} →
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
