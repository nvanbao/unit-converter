const test = require("node:test");
const assert = require("node:assert");
const { convert, listConversions } = require("../src/convert");

test("convert runs a known conversion", () => {
  assert.strictEqual(convert("kmToMiles", 10), 6.21);
});

test("convert throws on unknown conversion", () => {
  assert.throws(() => convert("foo", 1), /Unknown conversion/);
});

test("convert throws on non-number value", () => {
  assert.throws(() => convert("kmToMiles", "abc"), /must be a number/);
});

test("listConversions includes all modules", () => {
  const list = listConversions();
  assert.ok(list.includes("kgToLb"));
  assert.ok(list.includes("celsiusToKelvin"));
  assert.ok(list.includes("litersToGallons"));
});
