const round2 = (n) => Math.round(n * 100) / 100;

function celsiusToKelvin(c) {
  return round2(c + 273.15);
}

function kelvinToCelsius(k) {
  return round2(k - 273.15);
}

module.exports = { celsiusToKelvin, kelvinToCelsius };
