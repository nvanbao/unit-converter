const test = require("node:test");
const assert = require("node:assert");
const { celsiusToKelvin, kelvinToCelsius } = require("../src/kelvin");

test("celsiusToKelvin converts 0C", () => {
  assert.strictEqual(celsiusToKelvin(0), 273.15);
});

test("celsiusToKelvin converts 100C", () => {
  assert.strictEqual(celsiusToKelvin(100), 373.15);
});

test("kelvinToCelsius converts 300K", () => {
  assert.strictEqual(kelvinToCelsius(300), 26.85);
});
