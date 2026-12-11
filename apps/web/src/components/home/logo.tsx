import { cn } from "@/lib/utils";
import { ShieldCheck } from "lucide-react";

/** The upkeep.sh mark: the dashboard's shield-check in a filled tile. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden="true"
        className="grid size-6 place-items-center rounded-[6px] bg-chatcn-fg text-chatcn-bg"
      >
        <ShieldCheck className="size-4" />
      </span>
      <span className="chatcn-text-18 font-semibold tracking-tight text-chatcn-fg">
        upkeep<span className="text-chatcn-fg-subtle">.sh</span>
      </span>
    </span>
  );
}
