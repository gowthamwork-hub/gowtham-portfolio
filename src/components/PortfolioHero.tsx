import { resumeUrl } from "@/lib/resume";
import { useState } from "react";
import { ArrowDownRight, ArrowLeft, ArrowRight, Download, Maximize2 } from "lucide-react";
import { ScreenViewer } from "@/components/ScreenViewer";
import customer from "@/assets/projects/Mendcrew-home-cus.jpeg";
import kinwise from "@/assets/projects/kinwise-home.jpeg";
import journal from "@/assets/projects/Epilltrack-home.jpeg";

const apps = [
  { name: "MendCrew", image: customer, detail: "Home services" },
  { name: "Kinwise", image: kinwise, detail: "Household knowledge" },
  { name: "EpillTrack", image: journal, detail: "Seizure journal" },
];

function AppShowcase() {
  const [index, setIndex] = useState(0);
  const app = apps[index];
  if (!app) return null;
  const step = (delta: number) =>
    setIndex((current) => (current + delta + apps.length) % apps.length);
  return (
    <div role="group" aria-label="Personal app previews" className="relative isolate">
      <div className="phone-stage">
        {apps.map((item, position) => {
          const offset = (position - index + apps.length) % apps.length;
          return (
            <img
              key={item.name}
              src={item.image}
              alt=""
              width={716}
              height={1600}
              data-offset={offset}
              fetchPriority={offset === 0 ? "high" : "auto"}
            />
          );
        })}
        <ScreenViewer
          screens={apps.map((item) => ({ title: item.name + " home screen", image: item.image }))}
          start={index}
          className="preview-trigger"
        >
          <Maximize2 size={17} />
        </ScreenViewer>
      </div>
      <div className="mx-auto flex max-w-xs items-center justify-between gap-2">
        <button aria-label="Previous app" onClick={() => step(-1)} className="preview-arrow">
          <ArrowLeft size={18} />
        </button>
        <div aria-live="polite" aria-atomic="true" className="text-center">
          <div className="font-display font-bold">{app.name}</div>
          <div className="text-xs text-foreground/65">{app.detail}</div>
        </div>
        <button aria-label="Next app" onClick={() => step(1)} className="preview-arrow">
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}

export function PortfolioHero() {
  return (
    <section
      aria-labelledby="intro"
      className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 md:py-20 lg:grid-cols-[1.1fr_1fr]"
    >
      <div className="mx-auto max-w-2xl lg:mx-0">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
          <span className="h-px w-8 bg-accent" />
          Kanyakumari, India
        </p>
        <h1
          id="intro"
          className="mt-6 font-display text-[clamp(2.7rem,6vw,5rem)] font-bold leading-[1.04] tracking-[-0.05em]"
        >
          Gowtham A<span className="text-accent">.</span>
          <span className="mt-4 block text-[0.64em] leading-[1.13] tracking-[-0.035em] text-accent">
            Senior React Native
            <br />
            Developer
          </span>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-foreground/75 sm:text-lg">
          I build Android and iOS apps with TypeScript, from construction permits to jewellery
          payments. I mentor developers and take releases through both app stores.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
          <a
            href="#work"
            className="inline-flex items-center gap-3 rounded-xl bg-accent px-5 py-4 text-accent-foreground transition hover:bg-white"
          >
            View work <ArrowDownRight size={18} />
          </a>
          <a
            href={resumeUrl}
            download
            className="inline-flex items-center gap-3 rounded-xl border bg-white/5 px-4 py-4 transition hover:border-accent"
          >
            Résumé <Download size={16} />
          </a>
        </div>
        <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t pt-5 text-sm text-foreground/70">
          {["React Native", "TypeScript", "Redux Toolkit", "CI/CD"].map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
      <AppShowcase />
    </section>
  );
}
