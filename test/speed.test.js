const test = require("node:test");
const assert = require("node:assert");
const { kmhToMph, mphToKmh } = require("../src/speed");

test("kmhToMph converts 100 km/h", () => {
  assert.strictEqual(kmhToMph(100), 62.14);
});

test("mphToKmh converts 60 mph", () => {
  assert.strictEqual(mphToKmh(60), 96.56);
});
