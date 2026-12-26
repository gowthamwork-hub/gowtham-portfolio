import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Minus, Plus, X } from "lucide-react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

type Slides = { screens: readonly { title: string; image: string }[]; start: number };

export function ScreenViewer({
  children,
  className,
  ...slides
}: Slides & { children: ReactNode; className?: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className={className ?? "block w-full cursor-zoom-in"}
          aria-label={`Enlarge ${slides.screens[slides.start]?.title}`}
        >
          {children}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/95" />
        <ViewerContent {...slides} />
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const control =
  "grid size-11 place-items-center rounded-full hover:bg-white/15 disabled:opacity-30";

function ViewerContent({ screens, start }: Slides) {
  const [index, setIndex] = useState(start);
  const [zoom, setZoom] = useState(1);
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null);
  const slide = screens[index];
  const move = (delta: number) => {
    setIndex((i) => (i + delta + screens.length) % screens.length);
    setZoom(1);
  };
  const adjust = (delta: number) => setZoom((z) => Math.min(4, Math.max(1, z + delta)));
  function center() {
    const el = viewport.current;
    if (el) {
      el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
      el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
    }
  }
  useLayoutEffect(center, [zoom, index]);
  if (!slide) return null;
  return (
    <Dialog.Content
      aria-describedby={undefined}
      className="fixed inset-0 z-[101] flex h-dvh flex-col text-white outline-none"
      onKeyDown={(e) => {
        switch (e.key) {
          case "ArrowLeft":
            move(-1);
            break;
          case "ArrowRight":
            move(1);
            break;
          case "+":
          case "=":
            adjust(0.5);
            break;
          case "-":
            adjust(-0.5);
            break;
          case "0":
            setZoom(1);
            break;
          default:
            return;
        }
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <div className="flex items-center gap-3 px-3 py-2">
        <Dialog.Title aria-live="polite" className="flex-1 text-sm font-medium">
          {slide.title} · {index + 1} / {screens.length}
        </Dialog.Title>
        <Dialog.Close aria-label="Close viewer" className={control}>
          <X />
        </Dialog.Close>
      </div>
      <div
        ref={viewport}
        className="min-h-0 flex-1 overflow-hidden touch-none select-none"
        style={{ cursor: zoom === 1 ? "zoom-in" : "grab" }}
        onDoubleClick={() => setZoom(zoom === 1 ? 2 : 1)}
        onPointerDown={(e) => {
          if (!e.isPrimary) return;
          const el = e.currentTarget;
          el.setPointerCapture(e.pointerId);
          drag.current = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            left: el.scrollLeft,
            top: el.scrollTop,
          };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || d.id !== e.pointerId || zoom === 1) return;
          e.currentTarget.scrollLeft = d.left + d.x - e.clientX;
          e.currentTarget.scrollTop = d.top + d.y - e.clientY;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          if (!d || d.id !== e.pointerId) return;
          drag.current = null;
          const dx = e.clientX - d.x;
          if (zoom === 1 && Math.abs(dx) > Math.max(40, Math.abs(e.clientY - d.y)))
            move(dx < 0 ? 1 : -1);
        }}
      >
        <div style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
          <img
            draggable={false}
            onLoad={center}
            className="h-full w-full object-contain"
            src={slide.image}
            alt={slide.title}
          />
        </div>
      </div>
      <div className="flex justify-center items-center gap-1 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <button className={control} aria-label="Previous image" onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <button
          className={control}
          aria-label="Zoom out"
          disabled={zoom === 1}
          onClick={() => adjust(-0.5)}
        >
          <Minus />
        </button>
        <button
          className="h-11 w-16 text-sm tabular-nums"
          aria-label="Reset zoom"
          onClick={() => setZoom(1)}
        >
          {zoom * 100}%
        </button>
        <button
          className={control}
          aria-label="Zoom in"
          disabled={zoom === 4}
          onClick={() => adjust(0.5)}
        >
          <Plus />
        </button>
        <button className={control} aria-label="Next image" onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
    </Dialog.Content>
  );
}
