# Fud Mail

Gmail for Claude Code, Codex, OpenCode and any other MCP client, with several
accounts. Every tool call names the account it uses, so an agent never mixes up
your mailboxes. Sign-ins stay in macOS Keychain, on your Mac.

```bash
npx fud-mail configure primary@example.com work@example.com
npx fud-mail auth primary@example.com
npx fud-mail auth work@example.com
claude mcp add --transport stdio --scope user fud-mail -- npx -y fud-mail
```

Before the first `auth`, save your own Google OAuth **Desktop app** client as
`~/.config/multi-account-gmail-mcp/client_secret.json`. The
[full guide](https://github.com/apoorvdarshan/fud-mail#quick-start) covers that
step, Codex, OpenCode, settings and troubleshooting.

Needs a Mac and Node.js 22 or newer.

## What an agent can do

The server has 25 tools for:

- profiles, search, single and batch reads, and threads;
- temporary attachment downloads;
- system and user labels;
- archive, Inbox, read/unread, star, importance, Trash and restore;
- drafts, replies and forwarding;
- sending a reviewed draft, or sending directly;
- permanent deletion of a message or thread, marked destructive.

It uses Google's full-mailbox permission, `https://mail.google.com/`, with an
OAuth client that you create and control. Read the
[safety model](https://github.com/apoorvdarshan/fud-mail#safety-model) before you
connect it.

## Development

```bash
npm ci
npm run check
npm test
```

The tests use made-up accounts and never connect to Gmail.

MIT license.
