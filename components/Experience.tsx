import Section from "./Section";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="02 — Log" title="Experience">
      <div className="relative border-l border-line pl-8">
        {experience.map((item, i) => (
          <div key={item.title} className="relative mb-12 last:mb-0">
            <span className="absolute -left-[2.55rem] top-1 h-3 w-3 rounded-full border-2 border-amber bg-ink" />
            <p className="font-mono text-xs text-amber">{item.period}</p>
            <h3 className="mt-1 font-display text-xl font-bold text-paper">
              {item.title}
            </h3>
            <p className="font-mono text-sm text-indigo">{item.org}</p>
            <p className="mt-3 max-w-2xl leading-relaxed text-ash">
              {item.description}
            </p>
            {item.tags && (
              <div className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] text-ash"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
