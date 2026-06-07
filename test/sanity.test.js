const test = require("node:test");
const assert = require("node:assert/strict");
const { loadEngine } = require("./load-engine");

test("engine-script lädt und liefert ein Engine-Objekt", () => {
  const Engine = loadEngine();
  assert.equal(typeof Engine, "object");
});
