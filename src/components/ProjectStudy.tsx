import { ScreenViewer } from "@/components/ScreenViewer";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type Study = {
  role: string;
  problem: string;
  approach: string;
  result: string;
  stack: string[];
  steps: { title: string; image: string; text: string }[];
};

type Project = {
  title: string;
  study?: Study;
  link?: string;
  link2?: string;
  apps?: { name: string; play: string; ios: string }[];
  repositories?: { name: string; url: string }[];
};

export function ProjectStudy({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const { study, title, apps, repositories, link, link2 } = project;
  if (!study) return null;
  const step = study.steps[index];
  if (!step) return null;
  const count = study.steps.length;
  const links = repositories ??
    apps?.flatMap((app) => [
      { name: app.name + " · Android", url: app.play },
      { name: app.name + " · iOS", url: app.ios },
    ]) ?? [
      { name: "Google Play", url: link },
      { name: "App Store", url: link2 },
    ];
  function move(delta: number) {
    setIndex((i) => (i + delta + count) % count);
  }
  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) setIndex(0);
      }}
    >
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Read case study for ${title}`}
          className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-accent/40 bg-accent/10 px-4 text-sm font-semibold text-accent hover:bg-accent/20"
        >
          Read case study <span aria-hidden>↗</span>
        </button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100vw-1.5rem)] max-w-5xl overflow-hidden rounded-2xl p-0">
        <div className="max-h-[90dvh] min-w-0 overflow-y-auto p-5 sm:p-9">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">Case study</p>
          <DialogTitle className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </DialogTitle>
          <DialogDescription className="mt-3 leading-relaxed text-foreground/80">
            {study.role}
          </DialogDescription>
          <div className="mt-4 flex flex-wrap gap-2">
            {study.stack.map((item) => (
              <span key={item} className="rounded-full border px-3 py-1 text-xs">
                {item}
              </span>
            ))}
          </div>
          <div className="mt-6 grid gap-6 border-t pt-6 md:grid-cols-[1fr_42%]">
            <div className="space-y-5">
              {[
                ["The problem", study.problem],
                ["How it works", study.approach],
                ["What shipped", study.result],
              ].map(([label, text]) => (
                <div key={label}>
                  <h3 className="font-display text-lg font-bold">{label}</h3>
                  <p className="mt-1 text-sm leading-6 text-foreground/75">{text}</p>
                </div>
              ))}
            </div>
            <div
              className="min-w-0 rounded-2xl border bg-white/5 p-3"
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") move(1);
                if (e.key === "ArrowLeft") move(-1);
              }}
            >
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  className="preview-arrow"
                  aria-label="Previous screen"
                  onClick={() => move(-1)}
                >
                  ←
                </button>
                <span className="font-mono text-xs text-accent">
                  {index + 1} / {study.steps.length}
                </span>
                <button
                  type="button"
                  className="preview-arrow"
                  aria-label="Next screen"
                  onClick={() => move(1)}
                >
                  →
                </button>
              </div>
              <figure aria-live="polite" aria-atomic="true">
                <figcaption className="my-3 text-sm">
                  <strong>{step.title}</strong>
                  <p className="mt-1 text-foreground/75">{step.text}</p>
                </figcaption>
                <ScreenViewer
                  screens={study.steps}
                  start={index}
                  className="block w-full cursor-zoom-in text-center text-xs text-accent"
                >
                  <img
                    className="mb-2 h-[min(45dvh,390px)] w-full object-contain"
                    src={step.image}
                    alt={title + " — " + step.title}
                  />
                  Open full image
                </ScreenViewer>
              </figure>
            </div>
          </div>
          <h3 className="mt-6 border-t pt-5 font-display font-bold">
            {repositories ? "Source on GitHub" : "App downloads"}
          </h3>
          <div className="grid gap-x-5 sm:grid-cols-2">
            {links.map(
              ({ name, url }) =>
                url && (
                  <a
                    className="py-3 text-sm text-accent hover:underline"
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {name} ↗
                  </a>
                ),
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
