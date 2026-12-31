import { ArrowDown } from "lucide-react";

import type { Architecture } from "@/content/architecture";

/** Draws an architecture as stacked layers, top to bottom. */
export function ArchitectureDiagram({ architecture }: { architecture: Architecture }) {
  return (
    <figure
      aria-label={`${architecture.title} diagram`}
      className="rounded-xl border border-border bg-surface p-5 md:p-7"
    >
      <ol className="flex flex-col">
        {architecture.layers.map((layer, i) => (
          <li key={layer.label}>
            <div className="grid gap-3 md:grid-cols-[7.5rem_minmax(0,1fr)] md:items-center">
              <p className="eyebrow text-muted-foreground">{layer.label}</p>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))] gap-3">
                {layer.nodes.map((node) => (
                  <div
                    key={node.name}
                    className="rounded-lg border border-border-strong bg-card px-4 py-3 transition-colors hover:border-primary/60"
                  >
                    <p className="font-mono text-sm text-foreground">{node.name}</p>
                    {node.note ? (
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{node.note}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
            {i < architecture.layers.length - 1 ? (
              <div className="flex items-center gap-3 py-3 md:pl-[8.25rem]">
                <ArrowDown className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {layer.link ? (
                  <span className="font-mono text-xs text-muted-foreground">{layer.link}</span>
                ) : null}
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}
