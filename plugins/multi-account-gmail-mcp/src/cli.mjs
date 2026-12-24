#!/usr/bin/env node
import { readFileSync } from "node:fs";

const HELP = `fud-mail: Gmail for Claude Code, Codex, OpenCode and other MCP clients, with several accounts.

  fud-mail configure you@example.com work@example.com   choose the Gmail accounts it may use
  fud-mail auth you@example.com                         sign in to one of them (opens your browser)
  fud-mail                                              run the MCP server (your client starts this)
  fud-mail --version

Before the first sign-in, save your own Google OAuth desktop client as
~/.config/multi-account-gmail-mcp/client_secret.json. Guide: https://github.com/apoorvdarshan/fud-mail#readme`;

const command = process.argv[2];
const steps = {
  undefined: "./server.mjs",
  configure: "../scripts/configure.mjs",
  auth: "../scripts/auth.mjs",
};

if (["--help", "-h", "help"].includes(command)) {
  console.log(HELP);
} else if (["--version", "-v"].includes(command)) {
  const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  console.log(`fud-mail ${version}`);
} else if (!Object.hasOwn(steps, String(command))) {
  console.error(HELP);
  process.exitCode = 2;
} else if (command === "auth" && process.platform !== "darwin") {
  console.error("Fud Mail keeps sign-ins in the macOS Keychain, so it needs a Mac.");
  process.exitCode = 1;
} else {
  process.argv.splice(2, 1); // the scripts read only their own arguments
  try {
    await import(steps[command]);
  } catch (error) {
    console.error(`[fud-mail] ${error.message}`); // standard output belongs to the MCP client
    process.exit(1);
  }
}
