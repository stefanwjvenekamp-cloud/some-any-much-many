const fs = require("node:fs");
const path = require("node:path");

// Reads the <script id="engine-script"> block out of index.html and evaluates it
// in the CURRENT realm (via Function), so arrays/objects the engine returns share
// the test realm's intrinsics (important for assert.deepStrictEqual). `var Engine`
// stays local to the factory function, so nothing leaks into the global scope.
function loadEngine() {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const m = html.match(/<script id="engine-script">([\s\S]*?)<\/script>/);
  if (!m) throw new Error("engine-script block not found in index.html");
  const factory = new Function(m[1] + "\n;return Engine;");
  const Engine = factory();
  if (!Engine) throw new Error("Engine global not defined by engine-script");
  return Engine;
}
module.exports = { loadEngine };
