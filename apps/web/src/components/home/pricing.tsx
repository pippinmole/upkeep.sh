import { buttonVariants } from "@upkeep/ui/components/chatcn/button";
import { cn } from "@/lib/utils";
import { CheckIcon } from "@upkeep/ui/lib/chatcn-icons";

const tiers = [
  {
    name: "Self-hosted",
    price: "$0",
    period: "forever, MIT licensed",
    blurb: "Run the whole platform on your own box. No seat or host limits.",
    features: [
      "Unlimited hosts and members",
      "OSV, CISA KEV and EPSS feeds",
      "Container image scanning",
      "Alerts, reports and the MCP server",
      "Signed images with SBOM and provenance",
    ],
    cta: "Get started",
    href: "#cli",
    featured: true,
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-14 bg-chatcn-bg-subtle"
    >
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="pricing-heading"
            className="chatcn-text-40 font-semibold tracking-tight text-chatcn-fg"
          >
            Free, and yours to run
          </h2>
          <p className="mt-3 chatcn-text-16 text-chatcn-fg-muted">
            upkeep.sh is open source. Your host data stays on infrastructure you control.
          </p>
        </div>
        <ul className="mx-auto mt-12 grid max-w-md gap-4">
          {tiers.map((tier) => (
            <li
              key={tier.name}
              className={cn(
                "flex flex-col rounded-chatcn-xl border bg-chatcn-card p-6",
                tier.featured
                  ? "border-chatcn-border-strong shadow-chatcn-lg"
                  : "border-chatcn-border shadow-chatcn-xs",
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="chatcn-text-18 font-medium text-chatcn-fg">{tier.name}</h3>
                {tier.featured ? (
                  <span className="rounded-full border border-chatcn-blue-border bg-chatcn-blue-bg px-2 py-0.5 chatcn-text-12 font-medium text-chatcn-blue">
                    Open source
                  </span>
                ) : null}
              </div>
              <p className="mt-1 chatcn-text-14 text-chatcn-fg-muted">{tier.blurb}</p>
              <p className="mt-6 flex items-baseline gap-1.5">
                <span className="chatcn-text-40 font-semibold tracking-tight text-chatcn-fg">
                  {tier.price}
                </span>
                <span className="chatcn-text-13 text-chatcn-fg-subtle">{tier.period}</span>
              </p>
              <ul className="mt-6 flex flex-col gap-2.5">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 chatcn-text-14 text-chatcn-fg"
                  >
                    <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-chatcn-green" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={tier.href}
                className={cn(
                  buttonVariants({
                    variant: tier.featured ? "solid" : "outline",
                    size: "lg",
                  }),
                  "mt-8 w-full",
                )}
              >
                {tier.cta}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
