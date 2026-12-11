const round2 = (n) => Math.round(n * 100) / 100;

function kmhToMph(kmh) {
  return round2(kmh * 0.621371);
}

function mphToKmh(mph) {
  return round2(mph * 1.609344);
}

module.exports = { kmhToMph, mphToKmh };
