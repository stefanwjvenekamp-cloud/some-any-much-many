const test = require("node:test");
const assert = require("node:assert/strict");
const { loadEngine } = require("./load-engine");
const Engine = loadEngine();
const zero = () => 0;

test("some/any FALSCH ist eindeutig (nie Frage; falsches Wort gezeigt)", () => {
  const it = Engine.makeTrueFalseItem({ topic: "someany", isCorrect: false, rng: zero });
  assert.equal(it.isCorrect, false);
  assert.equal(it.sentence, "There is any water.");
  assert.equal(it.correctedSentence, "There is some water.");
  assert.equal(it.sentenceType, "statement");
});
test("some/any RICHTIG zeigt korrekten Satz", () => {
  const it = Engine.makeTrueFalseItem({ topic: "someany", isCorrect: true, rng: zero });
  assert.equal(it.isCorrect, true);
  assert.equal(it.sentence, it.correctedSentence);
  assert.equal(it.sentence, "There is some water.");
});
test("much/many FALSCH vertauscht much/many", () => {
  const it = Engine.makeTrueFalseItem({ topic: "muchmany", isCorrect: false, rng: zero });
  assert.equal(it.sentence, "How many water is there?");
  assert.equal(it.correctedSentence, "How much water is there?");
});
test("Invariante: false some/any nie Frage; corrected unterscheidet sich genau dann, wenn falsch", () => {
  for (let i = 0; i < 400; i++) {
    const topic = i % 2 ? "someany" : "muchmany";
    const it = Engine.makeTrueFalseItem({ topic });
    assert.ok(!it.sentence.includes("___") && !it.sentence.includes("{N}"));
    if (it.isCorrect) assert.equal(it.sentence, it.correctedSentence);
    else assert.notEqual(it.sentence, it.correctedSentence);
    if (topic === "someany" && it.isCorrect === false) assert.notEqual(it.sentenceType, "question");
  }
});
