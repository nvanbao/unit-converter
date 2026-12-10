const test = require("node:test");
const assert = require("node:assert");
const { kgToLb, lbToKg } = require("../src/weight");

test("kgToLb converts 1 kg", () => {
  assert.strictEqual(kgToLb(1), 2.2);
});

test("lbToKg converts 10 lb", () => {
  assert.strictEqual(lbToKg(10), 4.54);
});
