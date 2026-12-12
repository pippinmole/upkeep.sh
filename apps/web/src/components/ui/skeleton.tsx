import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("bg-chatcn-fill animate-pulse rounded-chatcn-md", className)} {...props} />
  );
}

export { Skeleton };
