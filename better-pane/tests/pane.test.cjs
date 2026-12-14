// The header drawn with Herdr's API stubbed: the copy button and what a click on it does.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "../mods/better-pane");

// An element that records its id, handlers and children, and runs `when` like gpui-kit.
function el(kind, arg) {
  const node = { kind, arg, calls: {}, children: [] };
  const proxy = new Proxy(node, {
    get(target, key) {
      if (key in target) return target[key];
      return (...args) => {
        if (key === "when") args[0] && args[1](proxy);
        else if (key === "child") target.children.push(args[0]);
        else target.calls[key] = args;
        return proxy;
      };
    },
  });
  return proxy;
}

function draw(pane) {
  const notes = [];
  const env = {
    View: class {},
    div: () => el("div"),
    svg: (p) => el("svg", p),
    image: (p) => el("image", p),
    h_flex: () => el("h_flex"),
    panes: () => [pane],
    props: () => ({ pane: pane.pane, terminal: pane.terminal }),
    run: () => {},
    theme: () => ({ background: "#101010", foreground: "#eeeeee", muted: "#aaaaaa", dim: "#888888", hover: "#222222", accent: "#3b82f6" }),
    home: () => "/home/me",
    notify: (n) => notes.push(n),
  };
  const source = fs.readFileSync(path.join(root, "main.js"), "utf8")
    .replace(/^import .*;$/gm, "")
    .replace("export default class", "class") + "\nreturn Pane;";
  const Pane = new Function(...Object.keys(env), source)(...Object.values(env));
  const view = new Pane();
  view.init();
  view.hovered = true;
  return { header: view.render(), notes };
}

const ids = (header) => header.children.map((c) => c?.calls?.id?.[0]).filter(Boolean);

test("a terminal pane's first hover button copies its address as Herdr gives it", () => {
  const { header, notes } = draw({ pane: "p1", terminal: "vps/t51", tab: "a", cwd: "/home/me" });
  assert.deepEqual(ids(header), ["ph-c-p1", "ph-r-p1", "ph-d-p1", "ph-z-p1", "ph-x-p1"]);
  const button = header.children.find((c) => c?.calls?.id?.[0] === "ph-c-p1");
  assert.equal(button.calls.tooltip[0], "Copy terminal address");
  const icon = button.children[0].arg;
  assert.ok(fs.existsSync(path.join(root, icon.replace("mods/better-pane/", ""))), icon);
  const done = [];
  button.calls.on_click[0](null, { stop_propagation: () => done.push("stop"), write_to_clipboard: (text) => done.push(text) });
  assert.deepEqual(done, ["stop", "vps/t51"], "the click stays off the header, which would focus the pane");
  assert.deepEqual(notes, [{ title: "Copied terminal address", body: "vps/t51", timeout: 1600 }]);
});

test("a pane without a terminal gets no copy button", () => {
  const { header } = draw({ pane: "p2", terminal: null, tab: "a", cwd: "/home/me" });
  assert.deepEqual(ids(header), ["ph-r-p2", "ph-d-p2", "ph-z-p2", "ph-x-p2"]);
});
