const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadEngine() {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const m = html.match(/<script id="engine-script">([\s\S]*?)<\/script>/);
  if (!m) throw new Error("engine-script block not found in index.html");
  const context = { console };
  vm.createContext(context);
  vm.runInContext(m[1], context, { filename: "engine-script" });
  if (!context.Engine) throw new Error("Engine global not defined by engine-script");
  return context.Engine;
}
module.exports = { loadEngine };
