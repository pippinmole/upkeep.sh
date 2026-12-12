// GitHub raw on main until the domain is registered; install/ in the repo
// holds the scripts these commands download.
export const INSTALL_BASE_URL =
  "https://raw.githubusercontent.com/pippinmole/upkeep.sh/main/install";

// What the agent can reach on a host, with and without Docker.
export const AGENT_ACCESS_URL = "https://github.com/pippinmole/upkeep.sh#on-the-host";

const PIPE_AGENT = `curl -fsSL ${INSTALL_BASE_URL}/agent.sh | sudo sh -s --`;

export const PLATFORM_INSTALL_COMMAND = `curl -fsSL ${INSTALL_BASE_URL}/platform.sh | sudo sh`;

export const AGENT_INSTALL_EXAMPLE = `${PIPE_AGENT} --server URL --token …`;

export function agentInstallCommand(serverUrl: string, token: string): string {
  return `${PIPE_AGENT} \\\n  --server ${serverUrl} \\\n  --token ${token}`;
}
