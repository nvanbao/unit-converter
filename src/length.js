const round2 = (n) => Math.round(n * 100) / 100;

function kmToMiles(km) {
  return round2(km * 0.621371);
}

function milesToKm(miles) {
  return round2(miles * 1.609344);
}

module.exports = { kmToMiles, milesToKm };
