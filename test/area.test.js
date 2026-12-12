const test = require("node:test");
const assert = require("node:assert");
const { sqmToHectare, hectareToSqm, sqmToAcre, acreToSqm } = require("../src/area");

test("sqmToHectare converts 50000 sqm", () => {
  assert.strictEqual(sqmToHectare(50000), 5);
});

test("hectareToSqm converts 2 ha", () => {
  assert.strictEqual(hectareToSqm(2), 20000);
});

test("sqmToAcre converts 10000 sqm", () => {
  assert.strictEqual(sqmToAcre(10000), 2.47);
});

test("acreToSqm converts 1 acre", () => {
  assert.strictEqual(acreToSqm(1), 4046.86);
});
