const test = require("node:test");
const assert = require("node:assert/strict");
const { loadEngine } = require("./load-engine");
const Engine = loadEngine();

test("cloze/mc-Prüfung ist case-insensitiv und getrimmt", () => {
  const it = { exercise: "cloze", answer: "some" };
  assert.equal(Engine.checkAnswer(it, "some"), true);
  assert.equal(Engine.checkAnswer(it, "  SOME "), true);
  assert.equal(Engine.checkAnswer(it, "any"), false);
});
test("truefalse-Prüfung vergleicht Boolean", () => {
  assert.equal(Engine.checkAnswer({ exercise: "truefalse", isCorrect: true }, true), true);
  assert.equal(Engine.checkAnswer({ exercise: "truefalse", isCorrect: true }, false), false);
  assert.equal(Engine.checkAnswer({ exercise: "truefalse", isCorrect: false }, false), true);
});
