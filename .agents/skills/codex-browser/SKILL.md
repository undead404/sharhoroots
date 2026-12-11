---
name: codex-browser
description: Use Codex's in-app browser when a task needs to open a tab, interact with a web page, or inspect its rendered UI. Ordinary web search and URL retrieval use their usual tools.
---

# Codex browser

1. Use `mcp__cua_repl.js` with the in-app browser (`iab`). For a new tab, call `cua.createBrowserTab("iab", url, { visible: false })`. Set `visible: true` if the user wants to see the page.
2. For an existing in-app tab, use `cua.getTab` with its tab mention, or select it by URL with `cua.getTab({ url }, { browser: "iab" })`. Follow the tool's instructions for interaction and any required user handoff.
3. If the in-app browser is unavailable or blocked, continue through an authorized non-browser route when one can complete the task. Otherwise, report the specific blocker. Do not launch a system browser through the shell or computer-use tools, or request system permissions to control one.
