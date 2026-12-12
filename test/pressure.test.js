const test = require("node:test");
const assert = require("node:assert");
const { barToPsi, psiToBar } = require("../src/pressure");

test("barToPsi converts 1 bar", () => {
  assert.strictEqual(barToPsi(1), 14.5);
});

test("barToPsi converts 2 bar", () => {
  assert.strictEqual(barToPsi(2), 29.01);
});

test("psiToBar converts 100 psi", () => {
  assert.strictEqual(psiToBar(100), 6.89);
});
