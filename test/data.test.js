const test = require("node:test");
const assert = require("node:assert");
const { mbToGb, gbToMb } = require("../src/data");

test("mbToGb converts 2048 MB", () => {
  assert.strictEqual(mbToGb(2048), 2);
});

test("gbToMb converts 1.5 GB", () => {
  assert.strictEqual(gbToMb(1.5), 1536);
});
