# Better Sidebar

A spaces sidebar for Herdr Desktop that shows each space's Git branch beside its name, nests worktrees under their main checkout, and shows each space's pull request coloured by its state, from the GitHub CLI. The same mod also draws an agents list with more ways to group them, a one-line footer and a right panel toggle.

![Better Sidebar in Herdr](../docs/gifs/better-sidebar.gif)


## Quick start

1. Install with the prompt below. It takes the place of your spaces list.
2. Each space shows its branch beside its name and its PR at the right of the row. Cmd-click the PR number to open it on GitHub.
3. Click the icon beside **Agents** to group agents by space, main space or name prefix.

## Install

Copy this prompt into your Herdr agent:

> Read ~/.config/herdr-app/AGENTS.md, then add this mod: https://github.com/munza/herdr-mods/tree/main/better-sidebar

Installation follows [RECIPE.md](RECIPE.md). The agent tells you that the mod runs Git and `gh` and reaches GitHub with your local login, then copies only `mods/better-sidebar/` into the app configuration. The manifest uses `"place": "none"`: the installer should **replace the existing spaces block's mod reference**, not add a second sidebar. Herdr's shipped layouts (`main`, `terminals`, `win98`) are read-only and restored on every start, so the mod only shows in a layout you own. If you are on a shipped layout, your agent clones it and edits the clone; if you already have your own layout, it asks whether to add the mod there or create a new layout. Preserve the agents list, other panels, key bindings, and the existing layout's dimensions. Never overwrite an unrelated mod on a name clash.

The spaces block should reference `"mod": "better-sidebar"`, the agents block `{ "mod": "better-sidebar", "props": { "view": "agents" } }`, and the footer block `{ "mod": "better-sidebar", "props": { "view": "footer" } }` with its height set to 37px. Each is optional. Keep its existing ID, size, and other properties. Leave the previous mod installed if other layouts still use it; restoring that reference rolls back the change.

The right panel toggle is its own block, so it needs the layout to hold the tab bar and this block in a row:

```json
{ "id": "tabs-row", "type": "row", "size": { "px": 42 }, "children": [
  { "id": "tabs", "type": "block", "window_drag": true, "content": { "mod": "better-tabs" } },
  { "id": "panel-toggle", "type": "block", "size": { "px": 36 }, "content": { "mod": "better-sidebar", "props": { "view": "panel-toggle" } } }
] }
```

`props.target` names another layout node to toggle; the default is `panel`. The included `keys.json` binds **Cmd+Shift+B** on macOS to `better-sidebar.toggle-panel`; merge it into `~/.config/herdr-app/keys.json`. The command only works while this block is in the layout.

### Requirements and access

- Git on every machine whose spaces you use.
- A local installation of [GitHub CLI](https://cli.github.com/), authenticated with `gh auth login`, with access to the repositories you want to show.
- Herdr 0.1.16 or newer, for its mod APIs; no Node.js runtime dependency.

The mod runs read-only Git commands in space directories and calls `gh pr list` / `gh pr view`, which contact GitHub using your local credentials. **Remote Git reads run on the space's machine; GitHub queries run locally.** It never stages, commits, checks out branches, creates PRs, or changes Git configuration. The Git reads only look at refs, so they don't scan the worktree and don't wake the index.

## Use

Cmd-click a PR number to open it on GitHub.

- The current branch sits **beside the space name**, small and dim, except `main`, `master` and a branch that repeats the name, which go without saying. The selected space also shows how far it is ahead of or behind its remote.
- Worktree spaces nest beneath an open space for the same repository. Each worktree keeps its own branch and PR status. Herdr's own order is kept that way too, so the number keys pick the space the row shows.
- The checkout's PR sits at the **right of the same row**, as an icon and number, coloured **green Open**, **gray Draft**, **purple Merged**, **red Closed**, **red Conflicts**, **red Checks failed**, **yellow Changes requested**, or **green Ready to merge** with a ✓ after the number. The tooltip says which. GitHub works out conflicts and mergeability on its first ask, so a new PR can show Open for up to a minute before its real state. Colors follow the current theme.
- **Cmd-click the PR number** to open its GitHub URL (Ctrl-click on Linux/Windows). A normal click still selects the space. Hover a PR for its repository, title, and status. If there are several open PRs, the newest is shown with a `+N` summary; hover that summary for the others.
- Preserves space selection, right-click menus, drag reordering within a machine, the plus that creates a space, colored avatars, ahead/behind counts, machine groups with fold, and the compact rail when the sidebar is narrower than 160px.
- A machine that was rebuilt or replaced shows **rebuilt ·** with **Connect**, which connects to the core that answers there now. A machine waiting for a password shows the `hc machine login` command to run, with a **Copy** button. A machine whose agents stop when you disconnect shows a **⚠** that opens Herdr's Add machine window.
- When you switch spaces from the keyboard, the list scrolls that space and its tabs into view, as little as it can. A click in the list never scrolls it.
- **Sort spaces** from the icon beside the plus: **Manual** is Herdr's own order, the one you drag; **Recent** puts the space where something last changed first; **Name** sorts A to Z. A worktree stays under its main space, which sorts by the latest change in either. Dragging works only in Manual. The choice is remembered.
- The number keys follow Herdr's own order, with the worktrees under their main checkout, as Herdr's sidebar does. They do not follow **Recent** or **Name**, where the list shows another order; use the agent keys, which do follow the list.

A space's branch and PR describe its **first terminal's live directory**, falling back to the space's folder—matching Herdr's space naming and worktree grouping. Switching to a different terminal tab does not change that rule.

### Agents

The agents block is adapted from Herdr's shipped panel and keeps its pins, sub-agents, status and fold behaviour. The icon beside **Agents** chooses how they are gathered:

- **Priority** and **Grouped by space**, as in Herdr.
- **Grouped by main space** puts a worktree's agents with its main checkout's, under the main space's name. A worktree whose main space is not open groups under the repository's folder name. It needs the spaces block of this mod in the same layout; without it each space is its own group.
- **Grouped by prefix** gathers names like `PR-12`, `INS-4` and `PLAT-work`, also after a folder as in `feature/INS-4`. It reads the worktree or space name first, then the tab name. Capitals need only the dash, lower case needs a number after it, so `pr-12` counts and `herdr-mods` does not. Everything else goes under **No prefix**, last.

Click a group's header to fold it. The agent keys (`agent.select`, `agent.next`, `agent.prev`) count only the agents shown: those of a folded group come after all the others.

Pinning an agent asks Herdr to keep the pin with the agent's terminal, so the pin shows in every Herdr window and on the phone, and ends with the agent. A sub-agent that has a pane of its own shows once, under its parent.

### Spaces and agents in one block

A block with `"props": { "view": "lists" }` shows both lists, under two tabs:

- **Spaces:** the spaces list, with each space's tabs beneath it in order, joined by tree lines: each row is its tab's title as Herdr's tab bar shows it, then its program quietly beside it, like `1 Claude Code` or `2 zsh`. Clicking one opens it. Pinned agents sit in a Pinned group above every space. Next-agent keys follow the same order.
- **Agents:** the agents list, with its grouping menu at the right of the tabs. Each row reads its tab's title, then its space quietly beside it, like `1 herdr-mods`; the icon says which agent it is.

The Agents tab shows how many agents there are. For the ones that need you first, sort Agents by priority. The tab you pick is remembered. On the narrow rail, the two lists sit one above the other.

Turn `combined` off in the settings for spaces above agents in the same block, without tabs, as two separate blocks would show them. The `spaces` and `agents` views still work on their own, for a layout that wants them in blocks of their own.

### Footer

Settings and Add machine sit on one line as icons, with their names in tooltips. Settings shows a dot when an update is ready. With [Better Config](../better-config/README.md) installed, a Mod settings icon after Settings opens it.

![The footer keeps Settings at the left and Add machine at the right](footer.png)

The full-window demo above predates this footer alignment.

### Right panel toggle

The panel icon at the far right of the tab bar hides or shows the right panel without changing its selected view. It is dim while the panel is hidden. **Cmd+Shift+B** does the same once you merge `keys.json` (see Install).

### PR discovery and limits

GitHub.com HTTPS and SSH remotes are supported. GitLab, other hosts, and GitHub Enterprise hosts are not currently supported. Detached HEADs, non-Git folders, and branches with no matching PR show none.

The mod checks the current branch against the checkout's GitHub remotes. It ignores same-named branches from unrelated forks, prefers open PRs, and otherwise shows the most recently updated closed/merged PR. Discovery examines at most 100 PRs per repository and branch.

An existing `branch.<branch>.herdr-pr` Git setting such as `owner/repo#42` overrides automatic discovery. The mod only reads that setting; it does not create it.

PR results refresh at most once a minute per checkout, with immediate lookups when Herdr reports a branch change. Successful identical GitHub queries are cached for one minute. Local Git changes also trigger refreshes through Git-directory watches; remote/external changes have a 15-second foreground fallback. An API or authentication failure preserves last-good PRs **only for the same branch**, marks them stale, and exposes the error on hover. Without a previous result, the line reads `PR unavailable`. New branch selections never inherit an old branch's PR.

The PR badge has no merge or review controls. Selecting its row selects the space; Cmd-clicking the number opens the PR in your default browser. Space menus continue to use Herdr's shipped `menu` mod. Worktree grouping is for **open spaces**, not every checkout on disk. A worktree without an open main-checkout space remains a top-level row.

## Settings

[Better Config](../better-config/README.md) shows these with what each one does, and changes, checks and resets them for you. By hand, add a `settings` block to the installed `~/.config/herdr-app/mods/better-sidebar/mod.json` with only what you change, such as `"settings": { "combined": false }`. `mod.schema.json` beside it describes every setting, so an editor that reads `$schema`, such as VS Code or Zed, checks the block as you type. Problems with the block are logged, not shown.

| Key | Default | What it does |
| --- | --- | --- |
| `git.retry_after` | `15s` | How long a failed Git read waits before it's tried again. |
| `combined` | `true` | Show the `lists` view as Spaces and Agents tabs. `false` stacks spaces above agents in the same block. |
| `pull_request_status` | `true` | Colour spaces by their PR's state through the GitHub CLI. Set `false` if you don't have `gh`. |
| `agent_name` | `tab` | What each agent row is called: `tab` for its tab's name, `title` for the terminal's live title, which agents set to what they're doing. Either falls back to the other. A pane you named (Rename in the pane menu) shows that name instead. |
| `font_size` | `13` | Size of the panel's main text in px, 9 to 24. Smaller and larger text keep their proportion to it; code that follows the terminal's font doesn't change. |
| `scale` | `1` | Sizes icons, buttons and row heights, 0.8 to 1.6. A row holding text grows with whichever of the two is larger. |

## Update

To update by hand, copy `mods/better-sidebar/` into `~/.config/herdr-app/mods/`; this replaces `mod.json`, so carry your `settings` block forward, or let [Better Config](../better-config/README.md) restore it. The `sync.sh` script preserves installed settings when it copies the mod.

## For developers

One mod draws five blocks. `props.view` picks which:

| `props.view` | Other props | What it draws |
| --- | --- | --- |
| (none) | None | The spaces list. This is the default. |
| `lists` | None | Spaces and agents in one block, under Spaces and Agents tabs (or stacked with `combined` off). Estro uses this. |
| `agents` | None | The agents list with its grouping choices. |
| `footer` | None | The one-line footer. Give its block a 37px height. |
| `panel-toggle` | `target`: the layout node to toggle, default `panel` | A 36px button that runs `layout.toggle` on the target. |

Command: `better-sidebar.toggle-panel` toggles the target, only while a `panel-toggle` block is in the layout.

The spaces view publishes `better-sidebar.space-parents` in shared state from its Git data; the agents view reads it for Grouped by main space.

### Work on the mod

In `mods/better-sidebar/`:

- `main.js`: picks the part a block draws, from `view` in its props. `settings.js`: shared with the other mods.
- `git/checkouts.js`: reading a space's checkout. `git/pr-status.js`: GitHub discovery, PR appearance, caching, and stale-result handling.
- `views/spaces.js`, `views/agents.js`, `views/footer.js`, `views/panel-toggle.js`: the parts. `views/ui.js`: the design kit, Herdr's sizes and small components, with only what this mod uses.
- `icons/`: this mod's icons.
- `sync.sh`: copies the mod into Herdr, which reloads it. A symlink loads the code but not the icons. It keeps the `settings` block of the installed `mod.json`, so your settings survive a sync.
- `tests/spaces.test.cjs`, `tests/agents.test.cjs` and `tests/lists.test.cjs`: isolated Herdr/GPUI stand-ins for discovery, polling, races, grouping, rendering, and packaging.

```sh
node --test tests/*.test.cjs
herdr-app check "$PWD/mods/better-sidebar"
```

See the repository's [LICENSE](../LICENSE) and [NOTICE](../NOTICE) for upstream attribution.
