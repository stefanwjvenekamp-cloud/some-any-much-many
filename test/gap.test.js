const test = require("node:test");
const assert = require("node:assert/strict");
const { loadEngine } = require("./load-engine");
const Engine = loadEngine();
const zero = () => 0;

test("makeGapItem: options sind Permutation von pair inkl. answer", () => {
  for (let i = 0; i < 200; i++) {
    const base = Engine.buildSomeAny({});
    const it = Engine.makeGapItem(base, "mc");
    assert.deepEqual([...it.options].sort(), [...base.pair].sort());
    assert.ok(it.options.includes(it.answer));
    assert.equal(it.exercise, "mc");
    assert.equal(it.key.indexOf(base.topic), 0);
  }
});
test("makeGapItem übernimmt before/after/answer", () => {
  const base = Engine.buildSomeAny({ rng: zero });
  const it = Engine.makeGapItem(base, "cloze", zero);
  assert.equal(it.before, "There is ");
  assert.equal(it.after, " water.");
  assert.equal(it.answer, "some");
});
