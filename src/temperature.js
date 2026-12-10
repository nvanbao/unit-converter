const round2 = (n) => Math.round(n * 100) / 100;

function celsiusToFahrenheit(c) {
  return round2((c * 9) / 5 + 32);
}

function fahrenheitToCelsius(f) {
  return round2(((f - 32) * 5) / 9);
}

module.exports = { celsiusToFahrenheit, fahrenheitToCelsius };
