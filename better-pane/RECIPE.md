# Better Pane

A pane header, for a person who hands terminals to agents and needs to say which one. Judge any addition by whether it helps them see what needs attention, hand it to an agent, check the result or merge.

## What you see

Herdr's `sheet-pane` header, unchanged: the program's icon and name, the folder and branch, the agent's status, and on hover split right, split down, zoom and close. On hover, a pane with a terminal also gets a copy button first, before split right: 14px icon, 3px padding, radius 4, `dim`, `hover` background on hover, tooltip "Copy terminal address". A click copies the pane's `terminal` (`t9`, `vps/t51`) to the clipboard and posts a toast "Copied terminal address" with the address, for 1.6 seconds. Mod panes (`terminal` null) get no button.

## Built from

`mods/better-pane/`: `main.js` (Herdr's `sheet-pane/main.js` plus the button), `icons/copy.svg` (Lucide, the same file as Better Files'), `mod.json` (`place: none`, title Better Pane, no settings), `mod.schema.json`. Beside it: `tests/pane.test.cjs`, `sync.sh`. It reads its other icons from Herdr's `mods/pane/` and `mods/workspace-chrome/`. It runs no programs and makes no network calls.

## Install

1. Copy `mods/better-pane/` to `~/.config/herdr-app/mods/better-pane/`.
2. Find the layout the person uses. If it's one of Herdr's shipped layouts, never edit it: clone it with `herdr-app do layout.clone '{"name":"<layout>"}'` (the person may pick the name with `as`) and edit the clone.
3. In that layout, set `pane.header.content.mod` to `"better-pane"`. Change nothing else in the header: keep `height`, `position`, `reveal`, `program_background` and any other field as they are. With no `pane.header` yet, add `"header": { "content": { "mod": "better-pane" } }` and ask the person about height.
4. Add no block for it anywhere else. It's drawn only as a pane header.

## Watch out

The folder name is fixed: the icon is read as `mods/better-pane/icons/copy.svg`. If a mod named `better-pane` is already installed and isn't this one, stop and ask.

Copy `terminal` from `panes()` as it is; don't build the address from other fields.

## Done when

- `node --test tests/*.test.cjs` passes, and `herdr-app check` passes for `mods/better-pane`.
- The person's layout, never a shipped one, names `better-pane` as its pane header, with the header's other fields as before.
- Hovering a terminal pane's header shows the copy button first; a click puts the address on the clipboard and shows the toast.
