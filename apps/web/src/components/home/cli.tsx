import { CopyButton } from "@upkeep/ui/components/chatcn/copy-button";
import { Kbd } from "@upkeep/ui/components/chatcn/kbd";

import { INSTALL_COMMAND } from "./hero";

const steps = [
  {
    title: "Grab the Compose file",
    body: "One box runs the platform: dashboard, API, worker and Postgres. Copy .env.example to .env and fill in the secrets it describes.",
    command: INSTALL_COMMAND,
  },
  {
    title: "Start the platform",
    body: "Runs the migrations, then the api, worker and web. Put your reverse proxy in front of ports 8080 and 3000.",
    command: "docker compose up -d",
  },
  {
    title: "Add a host",
    body: "Agents → Register agent gives you a one-time token and a ready-to-paste install command. The agent runs on the host as a systemd service, is read-only and opens no ports.",
    command: "curl -fsSL https://upkeep.sh/install | sudo sh -s -- --token …",
  },
  {
    title: "Ask Claude what to fix (soon)",
    body: "Connect Claude Code to the read-only MCP server, run /mcp to sign in, then ask for your top vulnerabilities.",
    command: "claude mcp add --transport http upkeep https://upkeep.example.com/api/mcp",
  },
];

export function Cli() {
  return (
    <section id="cli" aria-labelledby="cli-heading" className="scroll-mt-14 bg-chatcn-bg-subtle">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="max-w-2xl">
          <h2
            id="cli-heading"
            className="chatcn-text-40 font-semibold tracking-tight text-chatcn-fg"
          >
            Up and running from the terminal
          </h2>
          <p className="mt-3 chatcn-text-16 text-chatcn-fg-muted">
            Four commands from an empty box to a ranked patch list. The platform ships as signed
            images on GitHub Container Registry; the agent is a single binary. Press <Kbd>⌘</Kbd>{" "}
            <Kbd>K</Kbd> in the dashboard to jump anywhere.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col gap-4 rounded-chatcn-xl border border-chatcn-border bg-chatcn-card p-6 shadow-chatcn-xs"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-chatcn-fill chatcn-text-13 font-medium text-chatcn-fg tabular-nums"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="chatcn-text-16 font-medium text-chatcn-fg">{step.title}</h3>
                  <p className="mt-1 chatcn-text-14 text-chatcn-fg-muted">{step.body}</p>
                </div>
              </div>
              <div className="mt-auto flex items-center gap-2 rounded-chatcn-lg border border-chatcn-border bg-chatcn-surface py-1 ps-3 pe-1">
                <span aria-hidden="true" className="font-mono chatcn-text-13 text-chatcn-fg-subtle">
                  $
                </span>
                <code className="min-w-0 flex-1 truncate font-mono chatcn-text-13 text-chatcn-fg">
                  {step.command}
                </code>
                <CopyButton value={step.command} label={`Copy: ${step.command}`} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
