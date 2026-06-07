const test = require("node:test");
const assert = require("node:assert/strict");
const { loadEngine } = require("./load-engine");
const Engine = loadEngine();
const zero = () => 0;

test("buildSomeAny deterministisch: Aussage (unzählbar) → some", () => {
  const it = Engine.buildSomeAny({ rng: zero });
  assert.equal(it.fullSentence, "There is some water.");
  assert.equal(it.answer, "some");
  assert.equal(it.sentenceType, "statement");
  assert.equal(it.before, "There is ");
  assert.equal(it.after, " water.");
  assert.deepEqual(it.pair, ["some","any"]);
  assert.equal(it.explanation, "Aussagesatz → some.");
});
test("buildSomeAny zählbar Aussage nutzt 'are'", () => {
  const it = Engine.buildSomeAny({ rng: zero, nounKind: "countable", type: "statement" });
  assert.equal(it.fullSentence, "There are some apples.");
});
test("buildSomeAny Verneinung → any", () => {
  const it = Engine.buildSomeAny({ rng: zero, type: "negative" });
  assert.equal(it.answer, "any");
  assert.equal(it.fullSentence, "There isn't any water.");
  assert.equal(it.explanation, "Verneinung → any.");
});
test("buildSomeAny Frage → any", () => {
  const it = Engine.buildSomeAny({ rng: zero, type: "question" });
  assert.equal(it.answer, "any");
  assert.equal(it.fullSentence, "Is there any water?");
  assert.equal(it.explanation, "Frage → any.");
});
test("Invariante: answer passt zum Satztyp; keine Platzhalter übrig", () => {
  for (let i = 0; i < 400; i++) {
    const it = Engine.buildSomeAny({});
    assert.equal(it.answer, it.sentenceType === "statement" ? "some" : "any");
    assert.ok(!it.fullSentence.includes("___") && !it.fullSentence.includes("{N}"));
    assert.ok(!it.before.includes("{N}") && !it.after.includes("{N}"));
    assert.ok(it.fullSentence.includes(it.noun));
    const list = it.nounKind === "uncountable" ? Engine.NOUNS.uncountable : Engine.NOUNS.countable;
    assert.ok(list.includes(it.noun));
  }
});
