# Better Pane

Herdr's pane header with one more button: it copies the terminal's address, such as `t9` or `vps/t51`, so you can paste it to an agent and it knows which terminal you mean.

## Quick start

1. Install with the prompt below. The agent makes Better Pane the pane header of a layout of yours.
2. Hover over a terminal pane's header and click the copy button, the first one, before split right.
3. Paste the address to an agent, such as "read the error in t9". It can run `hc read t9`.

## Install

Copy this prompt into your Herdr agent:

> Read ~/.config/herdr-app/AGENTS.md, then add this mod: https://github.com/munza/herdr-mods/tree/main/better-pane

[RECIPE.md](RECIPE.md) guides the install. The agent copies `mods/better-pane/` into Herdr and sets the pane header's mod in a layout of yours:

```json
"pane": { "header": { "content": { "mod": "better-pane" } } }
```

The header's other fields, such as `height` and `program_background`, stay as they are. Herdr's own layouts are read-only, so on one of them the agent clones it first and edits the clone. It runs no programs and reaches no network.

## Use

- **Herdr's header:** it draws what Herdr's `sheet-pane` header draws, the same way: the program's icon and name, the folder and branch, the agent's status, and on hover split right, split down, zoom and close.
- **Copy terminal address:** the first hover button, on panes that hold a terminal. A click copies the address Herdr gives the terminal (`t9`, or `vps/t51` for a pane on another machine) and shows "Copied terminal address" for a moment. Mod panes have no terminal, so they don't get the button.
- **A copy, not a link:** it's a copy of `sheet-pane`, so it won't pick up later changes to Herdr's header.

## Settings

Better Pane has no settings.

## Update

Copy `mods/better-pane/` into Herdr again; Herdr reloads it. Your layout keeps pointing at it.

## For developers

`mods/better-pane/main.js` is Herdr's `sheet-pane/main.js` with the copy button added. Like any header mod it gets `props().pane` and reads the pane from `panes()`; the button copies `terminal` as it is. `icons/copy.svg` is the Lucide copy icon Better Files ships. The other icons are Herdr's own, read from `mods/pane/` and `mods/workspace-chrome/`. The test draws the header with Herdr's API stubbed and clicks the button; look at the running app too.

```sh
node --test tests/*.test.cjs
./sync.sh    # copies mods/better-pane/ into Herdr
herdr-app check "$HOME/.config/herdr-app/mods/better-pane"
```

See [LICENSE](../LICENSE) and [NOTICE](../NOTICE) for attribution.
