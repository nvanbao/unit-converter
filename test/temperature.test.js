const test = require("node:test");
const assert = require("node:assert");
const { celsiusToFahrenheit, fahrenheitToCelsius } = require("../src/temperature");

test("celsiusToFahrenheit converts 100C", () => {
  assert.strictEqual(celsiusToFahrenheit(100), 212);
});

test("celsiusToFahrenheit converts 0C", () => {
  assert.strictEqual(celsiusToFahrenheit(0), 32);
});

test("fahrenheitToCelsius converts 212F", () => {
  assert.strictEqual(fahrenheitToCelsius(212), 100);
});
