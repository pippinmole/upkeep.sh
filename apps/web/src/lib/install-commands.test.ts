/// <reference types="bun" />

import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

import {
  AGENT_INSTALL_EXAMPLE,
  agentInstallCommand,
  PLATFORM_INSTALL_COMMAND,
} from "./install-commands";

const RAW = "https://raw.githubusercontent.com/pippinmole/upkeep.sh/main/install";

describe("install commands", () => {
  test("platform command", () => {
    expect(PLATFORM_INSTALL_COMMAND).toBe(`curl -fsSL ${RAW}/platform.sh | sudo sh`);
  });
  test("agent command", () => {
    expect(agentInstallCommand("https://api.example.com", "-tok_1")).toBe(
      `curl -fsSL ${RAW}/agent.sh | sudo sh -s -- \\\n  --server https://api.example.com \\\n  --token -tok_1`,
    );
  });
  test("agent example ends in the token placeholder", () => {
    expect(AGENT_INSTALL_EXAMPLE).toBe(
      `curl -fsSL ${RAW}/agent.sh | sudo sh -s -- --server URL --token …`,
    );
  });
  test("both scripts exist in the repo", () => {
    for (const f of ["platform.sh", "agent.sh"]) {
      expect(existsSync(join(import.meta.dir, "../../../../install", f))).toBe(true);
    }
  });
});
