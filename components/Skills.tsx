import Section from "./Section";
import { skills } from "@/lib/data";

function Group({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-line bg-surface/50 p-6">
      <p className="font-mono text-xs uppercase tracking-wider text-amber">
        {label}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-md border border-line bg-surface2 px-3 py-1.5 text-sm text-paper"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <Section id="skills" eyebrow="03 — Toolkit" title="Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Group label="Languages" items={skills.languages} />
        <Group label="Frameworks" items={skills.frameworks} />
        <Group label="Databases" items={skills.databases} />
        <Group label="Tools" items={skills.tools} />
        <Group label="Soft Skills" items={skills.soft} />
        <Group label="Spoken Languages" items={skills.spoken} />
      </div>
    </Section>
  );
}
