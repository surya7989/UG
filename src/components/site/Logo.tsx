import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function Logo({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <Link to="/" className={`flex items-center select-none ${className}`}>
      <div className="relative flex items-center">
        {/* Yellow Box with Green Arrow */}
        <div className="relative w-[36px] h-[36px] bg-signal rounded-md flex items-end justify-start p-1 shrink-0 z-0">
          <ArrowUpRight className="h-5 w-5 text-grouse stroke-[3.5]" />
        </div>
        {/* Text block */}
        <div className="flex flex-col justify-center leading-none z-10">
          <div className="-ml-3.5">
            <span className={`font-display text-[22px] font-extrabold tracking-tight ${light ? "text-ink-foreground" : "text-ink"}`}>
              URBAN
            </span>
          </div>
          <span className={`font-display text-[9.5px] tracking-[0.24em] font-light mt-1 ml-0.5 ${light ? "text-ink-foreground/80" : "text-ink/60"}`}>
            GROUSE
          </span>
        </div>
      </div>
    </Link>
  );
}
