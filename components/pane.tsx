import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Pane({
  id,
  index,
  title,
  meta,
  children,
  className,
  bodyClassName,
}: {
  id?: string;
  index: string;
  title: string;
  meta?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "border-border bg-card flex min-w-0 scroll-mt-24 flex-col border",
        className
      )}
    >
      <div className="border-border bg-pane flex items-center gap-3 border-b px-3 py-2.5">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="bg-display size-2 rounded-full" />
          <span className="size-2 rounded-full bg-[#E9E3DB]" />
          <span className="size-2 rounded-full bg-[#70706D]" />
        </span>
        <p className="text-muted-foreground font-mono text-[11px] tracking-[0.16em]">
          {index}
        </p>
        <h2 className="truncate text-sm font-semibold tracking-wide uppercase">
          {title}
        </h2>
        {meta ? (
          <p className="text-muted-foreground ml-auto hidden font-mono text-[11px] tracking-[0.14em] sm:block">
            {meta}
          </p>
        ) : null}
      </div>
      <div className={cn("min-w-0 flex-1", bodyClassName)}>{children}</div>
    </section>
  );
}
