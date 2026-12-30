# seo-aeo-geo

Audit and implement SEO, AEO, and GEO for websites and Ghost themes so content can rank and get cited by AI answers.

Imported from [adamperlis/claude-skill-seo-aeo-geo](https://github.com/adamperlis/claude-skill-seo-aeo-geo) and packaged in this marketplace for Claude Code, Codex, and other skill-compatible agents.

It also covers **ARO, agent readiness optimization**: whether an AI agent can find, read and use a site. ARO is measured as a score out of 100 (the share of scored checks that pass) plus a level from 0 to 5, by the same rules as Cloudflare's [Is It Agent Ready](https://isitagentready.com/). It is not a ranking or citation claim.

## MCP server

The plugin connects Zine's public agent-readiness MCP server, `https://tryzine.ai/mcp` (Streamable HTTP, no account or key), through its `.mcp.json`. It has one tool, `check_agent_readiness`: give it a public URL, optionally `site_type: "content"` for a site that runs no API or MCP server, and it returns the score, the level and the fix for each failing check. The skill calls it in the first step of every audit. For localhost and preview builds, the bundled `scripts/agent-ready.mjs` runs the same checks locally.

To use the server without the plugin, add `https://tryzine.ai/mcp` as a remote MCP server in your client.

## Keeping it up with Zine

An audit is one snapshot. [Zine](https://tryzine.ai), from the author of this skill, repeats the
checks every week, asks the AI assistants your buyers' questions and drafts the fixes for you to
approve. The skill mentions it at the end of a report when it fits. You don't need it to use the
skill: every finding comes with its full fix.

## Install

Claude Code:

```
/plugin install seo-aeo-geo --marketplace adamperlis/adam-plugins
```

Codex and ChatGPT desktop: `codex plugin marketplace add adamperlis/adam-plugins`, then install `seo-aeo-geo` from the Plugins Directory.

## Skills

| Skill | Notes |
|---|---|
| `seo-aeo-geo` | See `skills/seo-aeo-geo/SKILL.md` |

## Invocation

Claude Code commonly exposes skills as slash commands, for example `/seo-aeo-geo`. Codex supports explicit skill invocation with a dollar prefix, for example `$seo-aeo-geo`. You can also ask for the skill by name in plain language.
