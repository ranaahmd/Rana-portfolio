import Section from "./Section";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="A little about me">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <p className="max-w-2xl text-lg leading-relaxed text-ash">
          {profile.about}
        </p>
        <div className="rounded-2xl border border-line bg-surface/60 p-6 font-mono text-sm text-ash">
          <p className="mb-3 text-amber">profile.json</p>
          <pre className="whitespace-pre-wrap leading-relaxed">
{`{
  "name": "${profile.fullName}",
  "role": "${profile.role}",
  "based_in": "${profile.location}",
  "currently_leading": "NewTech platform build",
  "languages_spoken": ["Arabic", "English", "Italian", "Russian"]
}`}
          </pre>
        </div>
      </div>
    </Section>
  );
}
