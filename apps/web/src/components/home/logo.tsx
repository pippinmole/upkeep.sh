import { cn } from "@/lib/utils";
import { UpkeepMark } from "@/components/brand";

/** The upkeep.sh mark and wordmark. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <UpkeepMark className="size-6 text-chatcn-fg" />
      <span className="chatcn-text-18 font-semibold tracking-tight text-chatcn-fg">
        upkeep<span className="text-chatcn-fg-subtle">.sh</span>
      </span>
    </span>
  );
}
