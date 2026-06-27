import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="section-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 font-mono text-xs text-ash sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.fullName}</p>
        <div className="flex gap-6">
          <a href={profile.github} className="hover:text-amber focus-ring">
            GitHub
          </a>
          <a href={profile.linkedin} className="hover:text-amber focus-ring">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-amber focus-ring">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
