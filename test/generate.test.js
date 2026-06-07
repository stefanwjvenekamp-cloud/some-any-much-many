const test = require("node:test");
const assert = require("node:assert/strict");
const { loadEngine } = require("./load-engine");
const Engine = loadEngine();

function validateItem(item) {
  assert.ok(item);
  assert.ok(["someany","muchmany"].includes(item.topic));
  assert.ok(["mc","cloze","assign","truefalse"].includes(item.exercise));
  if (item.exercise === "truefalse") {
    assert.equal(typeof item.isCorrect, "boolean");
    assert.ok(!item.sentence.includes("___") && !item.sentence.includes("{N}"));
    if (item.isCorrect) assert.equal(item.sentence, item.correctedSentence);
    else assert.notEqual(item.sentence, item.correctedSentence);
    if (item.topic === "someany" && item.isCorrect === false) assert.notEqual(item.sentenceType, "question");
  } else {
    assert.ok(!item.before.includes("{N}") && !item.after.includes("{N}"));
    assert.ok(!item.before.includes("___") && !item.after.includes("___"));
    assert.deepEqual([...item.options].sort(), [...item.pair].sort());
    assert.ok(item.options.includes(item.answer));
    if (item.topic === "someany") {
      assert.deepEqual([...item.pair], ["some","any"]);
      assert.equal(item.answer, item.sentenceType === "statement" ? "some" : "any");
    } else {
      assert.deepEqual([...item.pair], ["much","many"]);
      assert.equal(item.answer, item.nounKind === "uncountable" ? "much" : "many");
      if (item.answer === "much") assert.notEqual(item.sentenceType, "statement");
    }
  }
}

test("mode filtert das Thema", () => {
  for (let i = 0; i < 200; i++) assert.equal(Engine.generateItem({ mode: "someany" }).topic, "someany");
  for (let i = 0; i < 200; i++) assert.equal(Engine.generateItem({ mode: "muchmany" }).topic, "muchmany");
});
test("types filtert die Übungsart", () => {
  for (let i = 0; i < 200; i++) assert.equal(Engine.generateItem({ types: ["cloze"] }).exercise, "cloze");
});
test("mixed deckt beide Themen und alle Übungsarten ab; alle Items gültig", () => {
  const topics = new Set(), ex = new Set();
  for (let i = 0; i < 1000; i++) { const it = Engine.generateItem({ mode: "mixed" }); validateItem(it); topics.add(it.topic); ex.add(it.exercise); }
  assert.deepEqual([...topics].sort(), ["muchmany","someany"]);
  assert.deepEqual([...ex].sort(), ["assign","cloze","mc","truefalse"]);
});
test("avoidKey liefert weiterhin ein gültiges Item", () => {
  const a = Engine.generateItem({ mode: "someany" });
  validateItem(Engine.generateItem({ mode: "someany", avoidKey: a.key }));
});
