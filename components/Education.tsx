import Section from "./Section";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <Section
      id="education"
      eyebrow="05 — Foundation"
      title="Education & Certifications"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {education.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-line bg-surface/50 p-6"
          >
            <p className="font-mono text-xs text-amber">{item.period}</p>
            <h3 className="mt-1 font-display text-lg font-bold text-paper">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-ash">
              {item.org} · {item.location}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
