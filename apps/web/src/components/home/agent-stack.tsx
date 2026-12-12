import { cn } from "@/lib/utils";

import { AGENT_MARKS } from "./agent-marks";

/** Overlapping logos of the AI coding tools that can connect over MCP. Each ring matches `ringClassName`, the surface it sits on. */
export function AgentStack({
  size = "sm",
  ringClassName = "ring-chatcn-card",
  className,
}: {
  size?: "sm" | "md";
  ringClassName?: string;
  className?: string;
}) {
  return (
    <ul
      aria-label={AGENT_MARKS.map((m) => m.name).join(", ")}
      className={cn("flex", size === "sm" ? "-space-x-1" : "-space-x-2", className)}
    >
      {AGENT_MARKS.map((mark) => (
        <li
          key={mark.name}
          title={mark.name}
          style={{ background: mark.bg }}
          className={cn(
            "grid place-items-center rounded-full text-white shadow-chatcn-xs ring-2",
            ringClassName,
            size === "sm" ? "size-5" : "size-8",
          )}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={size === "sm" ? "size-2.5" : "size-4"}
            fill="currentColor"
          >
            <path d={mark.path} />
          </svg>
        </li>
      ))}
    </ul>
  );
}
