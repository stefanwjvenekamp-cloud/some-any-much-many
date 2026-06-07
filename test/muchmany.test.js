const test = require("node:test");
const assert = require("node:assert/strict");
const { loadEngine } = require("./load-engine");
const Engine = loadEngine();
const zero = () => 0;

test("buildMuchMany deterministisch: unzählbar → much (Frage)", () => {
  const it = Engine.buildMuchMany({ rng: zero });
  assert.equal(it.answer, "much");
  assert.equal(it.nounKind, "uncountable");
  assert.equal(it.fullSentence, "How much water is there?");
  assert.equal(it.explanation, '„water" ist unzählbar → much.');
});
test("buildMuchMany zählbar → many", () => {
  const it = Engine.buildMuchMany({ rng: zero, nounKind: "countable", type: "statement" });
  assert.equal(it.answer, "many");
  assert.equal(it.fullSentence, "There are many apples.");
  assert.equal(it.explanation, '„apples" ist zählbar (Plural) → many.');
});
test("Invariante: much nur unzählbar & nie Aussage; many für zählbar", () => {
  for (let i = 0; i < 400; i++) {
    const it = Engine.buildMuchMany({});
    if (it.nounKind === "uncountable") { assert.equal(it.answer, "much"); assert.notEqual(it.sentenceType, "statement"); }
    else { assert.equal(it.answer, "many"); }
    assert.ok(!it.fullSentence.includes("___") && !it.fullSentence.includes("{N}"));
    assert.ok(it.fullSentence.includes(it.noun));
  }
});
