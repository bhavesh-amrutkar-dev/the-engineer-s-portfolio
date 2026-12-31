import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-[0.72rem] text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
