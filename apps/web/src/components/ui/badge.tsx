import * as React from "react";
import { Slot as SlotPrimitive } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-hidden focus:ring-2 focus:ring-chatcn-fg-subtle focus:ring-offset-2 [&>svg]:size-3 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-chatcn-primary text-chatcn-primary-fg shadow-sm hover:bg-chatcn-primary/80",
        secondary: "border-transparent bg-chatcn-fill text-chatcn-fg hover:bg-chatcn-fill/80",
        destructive: "border-transparent bg-chatcn-red text-white shadow-sm hover:bg-chatcn-red/80",
        outline: "text-chatcn-fg",
        success: "border-success/40 bg-success/10 text-success-fg",
        warning: "border-warning/40 bg-warning/10 text-warning-fg",
        danger: "border-danger/40 bg-danger/10 text-danger-fg",
        info: "border-info/40 bg-info/10 text-info-fg",
        neutral: "bg-chatcn-fill text-chatcn-fg-muted",
        dashed: "border-dashed text-chatcn-fg-muted",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  asChild?: boolean;
}

function Badge({ className, variant, asChild = false, ...props }: BadgeProps) {
  const Comp = asChild ? SlotPrimitive.Slot : "span";
  return (
    <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
