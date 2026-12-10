const test = require("node:test");
const assert = require("node:assert");
const { kmToMiles, milesToKm } = require("../src/length");

test("kmToMiles converts 10 km", () => {
  assert.strictEqual(kmToMiles(10), 6.21);
});

test("milesToKm converts 1 mile", () => {
  assert.strictEqual(milesToKm(1), 1.61);
});
