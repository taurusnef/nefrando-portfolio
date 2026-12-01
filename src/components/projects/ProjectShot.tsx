import Image from "next/image";
import type { ProjectImage } from "@/data/projects";

/**
 * A real project screenshot presented inside a minimal browser frame on the cream card colour,
 * so app UIs sit inside the portfolio's own look instead of being cropped edge to edge.
 * "card": framed shot fits inside the carousel card. "hero": wider, bleeds off the bottom.
 * "og": oversized crop for the social preview panel, bleeding off the right and bottom.
 */
export function ProjectShot({
  image,
  number,
  variant = "card",
  priority = false,
  sizes,
}: {
  image: ProjectImage;
  number: string;
  variant?: "card" | "hero" | "og";
  priority?: boolean;
  sizes: string;
}) {
  const hero = variant !== "card";
  return (
    <div className="relative h-full w-full overflow-hidden bg-card">
      {/* soft orange disc behind the window */}
      <div
        aria-hidden
        className={`absolute rounded-full bg-orange ${hero ? "-right-[6%] -top-[30%] aspect-square w-[34%]" : "-right-[14%] -top-[22%] aspect-square w-[48%]"}`}
      />
      <span className={`type-label absolute z-10 text-charcoal/70 ${hero ? "left-5 top-5 text-[0.68rem] sm:left-8 sm:top-7 sm:text-xs" : "left-5 top-5 text-[0.68rem]"}`}>
        NEF / {number}
      </span>
      <div
        className={
          variant === "og"
            ? "absolute left-[9%] top-[17%] w-[150%]"
            : hero
              ? "absolute left-1/2 top-[20%] w-[86%] -translate-x-1/2 sm:top-[14%] sm:w-[80%] lg:w-[72%]"
              : "absolute left-[8%] right-[8%] top-[19%]"
        }
      >
        <div className="overflow-hidden rounded-t-[0.6rem] border border-charcoal/15 bg-white shadow-[0_28px_60px_-24px_rgba(32,32,31,0.5)]">
          <div aria-hidden className={`flex items-center gap-1.5 border-b border-charcoal/10 bg-[#f3eee4] ${hero ? "px-3.5 py-2.5" : "px-2.5 py-1.5"}`}>
            <span className={`${hero ? "h-2.5 w-2.5" : "h-1.5 w-1.5"} rounded-full bg-orange`} />
            <span className={`${hero ? "h-2.5 w-2.5" : "h-1.5 w-1.5"} rounded-full bg-charcoal/25`} />
            <span className={`${hero ? "h-2.5 w-2.5" : "h-1.5 w-1.5"} rounded-full bg-charcoal/25`} />
          </div>
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            priority={priority}
            draggable={false}
            sizes={sizes}
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
