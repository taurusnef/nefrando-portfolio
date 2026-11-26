import type { Project } from "@/data/projects";

/**
 * Designed cover used when a project has no thumbnail yet. Clearly a graphic, never a fake screenshot.
 * Layout zones never overlap: label top-left, motif in the top-right box, big outlined number bottom-left.
 */
export function ProjectCover({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <div className="@container relative h-full w-full overflow-hidden bg-card text-charcoal" role="img" aria-label={`${project.name} cover`}>
      <span className="type-label absolute left-5 top-5 text-[0.68rem] text-charcoal/70 @3xl:left-8 @3xl:top-8 @3xl:text-xs">NEF / {number}</span>
      {/* motif box: right half, top 62% */}
      <div className="absolute right-0 top-0 h-[62%] w-1/2">
        <Motif variant={index % 6} />
      </div>
      <span
        aria-hidden
        className="type-display absolute bottom-3 left-5 text-[min(24cqw,15rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1.5px_var(--color-orange)]"
      >
        {number}
      </span>
      {/* thin rule along the bottom right */}
      <span aria-hidden className="absolute bottom-6 right-5 h-px w-1/3 bg-charcoal/40" />
    </div>
  );
}

function Motif({ variant }: { variant: number }) {
  switch (variant) {
    case 0: // circle bleeding off the corner
      return <div className="absolute -right-[18%] -top-[22%] aspect-square w-[95%] rounded-full bg-orange" />;
    case 1: // concentric rings
      return (
        <div className="absolute -right-[12%] top-[8%] aspect-square w-[90%]">
          <div className="absolute inset-0 rounded-full border-2 border-orange" />
          <div className="absolute inset-[18%] rounded-full border-2 border-charcoal/80" />
          <div className="absolute inset-[36%] rounded-full bg-orange" />
        </div>
      );
    case 2: // half circle with a dot
      return (
        <div className="absolute bottom-[8%] right-[10%] aspect-[2/1] w-[75%]">
          <div className="absolute inset-0 rounded-t-full bg-charcoal" />
          <div className="absolute -top-[22%] right-0 aspect-square w-[16%] rounded-full bg-orange" />
        </div>
      );
    case 3: // bar chart
      return (
        <div className="absolute bottom-[8%] right-[12%] flex h-[70%] items-end gap-[6%]">
          {[45, 70, 58, 100].map((h, i) => (
            <span key={i} className={`block w-4 rounded-t-md ${i === 3 ? "bg-orange" : "bg-charcoal/85"}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      );
    case 4: // quarter circle in the corner
      return <div className="absolute right-0 top-0 aspect-square w-[78%] rounded-bl-full bg-orange" />;
    default: // dot grid
      return (
        <svg className="absolute right-[10%] top-[18%] w-[75%]" viewBox="0 0 144 96" aria-hidden>
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} cx={10 + (i % 6) * 24} cy={10 + Math.floor(i / 6) * 25} r={i === 17 ? 7 : 3.5} fill={i === 17 ? "#FF5A1F" : "#20201F"} />
          ))}
        </svg>
      );
  }
}
