const test = require("node:test");
const assert = require("node:assert/strict");
const { loadEngine } = require("./load-engine");
const Engine = loadEngine();

test("Nomenlisten sind ausreichend gefüllt und überschneidungsfrei", () => {
  assert.ok(Engine.NOUNS.uncountable.length >= 10);
  assert.ok(Engine.NOUNS.countable.length >= 10);
  const overlap = Engine.NOUNS.uncountable.filter(n => Engine.NOUNS.countable.includes(n));
  assert.deepEqual(overlap, []);
});
test("zählbare Nomen sind Plural (enden auf s)", () => {
  for (const n of Engine.NOUNS.countable) assert.ok(/s$/.test(n), n + " sollte Plural sein");
});
test("normalize trimmt und kleinschreibt", () => {
  assert.equal(Engine.normalize("  Some "), "some");
  assert.equal(Engine.normalize("ANY"), "any");
  assert.equal(Engine.normalize(null), "");
});
test("pick liefert ein Element (rng=0 → erstes)", () => {
  assert.equal(Engine.pick(["a","b","c"], () => 0), "a");
  assert.ok(["a","b","c"].includes(Engine.pick(["a","b","c"])));
});
test("shuffle behält dieselben Elemente", () => {
  assert.deepEqual([...Engine.shuffle(["x","y","z"], () => 0)].sort(), ["x","y","z"]);
});
