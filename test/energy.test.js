const test = require("node:test");
const assert = require("node:assert");
const { kcalToKj, kjToKcal } = require("../src/energy");

test("kcalToKj converts 100 kcal", () => {
  assert.strictEqual(kcalToKj(100), 418.4);
});

test("kcalToKj converts 1 kcal", () => {
  assert.strictEqual(kcalToKj(1), 4.18);
});

test("kjToKcal converts 10 kJ", () => {
  assert.strictEqual(kjToKcal(10), 2.39);
});
