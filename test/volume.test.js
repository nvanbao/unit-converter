const test = require("node:test");
const assert = require("node:assert");
const { litersToGallons, gallonsToLiters } = require("../src/volume");

test("litersToGallons converts 10 L", () => {
  assert.strictEqual(litersToGallons(10), 2.64);
});

test("gallonsToLiters converts 1 gal", () => {
  assert.strictEqual(gallonsToLiters(1), 3.79);
});
