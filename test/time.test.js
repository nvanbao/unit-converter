const test = require("node:test");
const assert = require("node:assert");
const {
  hoursToMinutes,
  minutesToHours,
  minutesToSeconds,
  secondsToMinutes,
} = require("../src/time");

test("hoursToMinutes converts 2 hours", () => {
  assert.strictEqual(hoursToMinutes(2), 120);
});

test("minutesToHours converts 90 minutes", () => {
  assert.strictEqual(minutesToHours(90), 1.5);
});

test("minutesToSeconds converts 5 minutes", () => {
  assert.strictEqual(minutesToSeconds(5), 300);
});

test("secondsToMinutes converts 90 seconds", () => {
  assert.strictEqual(secondsToMinutes(90), 1.5);
});
